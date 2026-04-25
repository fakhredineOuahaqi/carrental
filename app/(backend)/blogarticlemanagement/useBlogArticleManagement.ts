'use client'

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from "sonner";
import { BlogArticleManagement } from '@/backend/route-params';

import type {
  ArticleStatus,
  ArticleCategory,
  ArticleItem,
  GetArticleStatsOutput,
  ArticleContentBlock,
  ArticleDetail,
} from '@/backend/actions/BlogArticleManagement';

import {
  getArticleStats,
  getArticleList,
  getArticleDetail,
  checkArticleSlugUnique,
  createArticle,
  updateArticle,
  deleteArticle,
} from '@/backend/actions/BlogArticleManagement';

// ===== Types representing Form State =====

export interface ArticleFormFields {
  article_title: string;
  article_slug: string;
  article_featuredImageUrl: string;
  article_category: ArticleCategory | '';
  article_excerpt: string;
  article_contentJson_val: ArticleContentBlock[];
  article_tagsJson_val: string[];
  article_estimatedReadTime: number;
  article_publishDate: string; // Internal state format: YYYY-MM-DDTHH:mm
  article_status: ArticleStatus;
}

const DEFAULT_FORM_FIELDS: ArticleFormFields = {
  article_title: '',
  article_slug: '',
  article_featuredImageUrl: '',
  article_category: '',
  article_excerpt: '',
  article_contentJson_val: [],
  article_tagsJson_val: [],
  article_estimatedReadTime: 5,
  article_publishDate: '',
  article_status: 'DRAFT',
};

// Inner Function
function isoToTimeLocal(isoStr: string | null): string {
  if (!isoStr) return '';
  const date = new Date(isoStr);
  if (isNaN(date.getTime())) return '';
  const yyyy = date.getFullYear();
  const MM = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  const hh = String(date.getHours()).padStart(2, '0');
  const mm = String(date.getMinutes()).padStart(2, '0');
  return `${yyyy}-${MM}-${dd}T${hh}:${mm}`;
}

function timeLocalToIso(localStr: string): string | null {
  if (!localStr) return null;
  const date = new Date(localStr);
  if (isNaN(date.getTime())) return null;
  return date.toISOString();
}

export interface BlogArticleManagementState {
  isComposerMode: boolean; // 是否处于编辑/创建模式
  articleId: string; // 当前操作的文章ID
  // Roster (List) State
  stats: GetArticleStatsOutput | null; // 统计数据
  list: ArticleItem[]; // 文章列表数据
  total: number; // 总条数
  loading: boolean; // 列表加载状态
  page: number; // 当前页码
  pageSize: number; // 每页数量
  searchDraft: string; // 搜索框输入暂存
  deleteTargetId: string | null; // 待删除文章ID
  spStatus: string; // URL中的状态过滤参数
  spCategory: string; // URL中的分类过滤参数
  // Composer (Form) State
  composerLoading: boolean; // 编辑页加载状态
  saving: boolean; // 保存中状态
  formFields: ArticleFormFields; // 表单字段
  tagInput: string; // 标签输入暂存
  slugValidationMsg: string; // Slug校验结果消息
  // Mappings
  STATUS_LABELS: Record<ArticleStatus, string>; // 状态枚举映射
  CATEGORY_LABELS: Record<ArticleCategory, string>; // 分类枚举映射
}

export interface BlogArticleManagementHandlers {
  // Roster Handlers
  setPage: (page: number) => void;
  setSearchDraft: (val: string) => void;
  handleSearchSubmit: () => void;
  clearSearch: () => void;
  handleStatusFilterChange: (val: string) => void;
  handleCategoryFilterChange: (val: string) => void;
  setDeleteTargetId: (id: string | null) => void;
  triggerDelete: () => Promise<void>;
  handleComposeNew: () => void;
  openPreview: (slug: string) => void;
  navigateToEdit: (id: string) => void;
  // Composer Handlers
  setTagInput: (val: string) => void;
  handleFormFieldChange: <K extends keyof ArticleFormFields>(field: K, value: ArticleFormFields[K]) => void;
  handleCheckSlug: () => Promise<void>;
  handleAddBlock: (type: 'heading' | 'paragraph' | 'list') => void;
  handleUpdateBlock: (index: number, changes: Partial<ArticleContentBlock>) => void;
  handleRemoveBlock: (index: number) => void;
  handleTagKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  handleRemoveTag: (index: number) => void;
  pushToServer: (targetStatus?: ArticleStatus) => Promise<void>;
  navigateBack: () => void;
}

export const useBlogArticleManagement = (): { state: BlogArticleManagementState, handlers: BlogArticleManagementHandlers } => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const STATUS_LABELS: Record<ArticleStatus, string> = {
    DRAFT: 'Draft',
    PUBLISHED: 'Published',
  };

  const CATEGORY_LABELS: Record<ArticleCategory, string> = {
    DRIVING_GUIDE: 'Driving Guide',
    AIRPORT_RENTAL: 'Airport Rental',
    ROAD_TRIP: 'Road Trip',
    TRAVEL_TIPS: 'Travel Tips',
    BUSINESS_TRAVEL: 'Business Travel',
  };

  // Route Parameters
  const { articleId, status: spStatus, category: spCategory } = useMemo(
    () => BlogArticleManagement.getParams(searchParams),
    [searchParams]
  );

  const isComposerMode = articleId !== '';

  // Roster State
  const [stats, setStats] = useState<GetArticleStatsOutput | null>(null);
  const [list, setList] = useState<ArticleItem[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pageSize] = useState(10);
  const [searchDraft, setSearchDraft] = useState('');
  const [searchApplied, setSearchApplied] = useState('');
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

  // Composer State
  const isNew = articleId === 'new';
  const [composerLoading, setComposerLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const [formFields, setFormFields] = useState<ArticleFormFields>(DEFAULT_FORM_FIELDS);
  const [tagInput, setTagInput] = useState('');
  const [slugValidationMsg, setSlugValidationMsg] = useState('');

  // Stats Fetch
  const fetchStats = useCallback(async () => {
    try {
      const result = await getArticleStats();
      setStats(result);
    } catch (e: any) {
      toast.error(e.message || 'Failed to fetch overall statistics.');
    }
  }, []);

  // List Fetch
  const fetchList = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getArticleList({
        filter_keyword: searchApplied || undefined,
        filter_status: spStatus ? (spStatus as ArticleStatus) : undefined,
        filter_category: spCategory ? (spCategory as ArticleCategory) : undefined,
        page_current: page,
        page_size: pageSize,
      });
      setList(data.list);
      setTotal(data.pagination_total);
    } catch (e: any) {
      toast.error(e.message || 'Failed to load article list.');
    } finally {
      setLoading(false);
    }
  }, [searchApplied, spStatus, spCategory, page, pageSize]);

  useEffect(() => {
    if (!isComposerMode) {
      fetchStats();
      fetchList();
    }
  }, [fetchStats, fetchList, isComposerMode]);

  // Composer Detail Fetch
  const loadArticleDetail = useCallback(async () => {
    if (!isComposerMode || isNew) return;
    try {
      const { article } = await getArticleDetail({ article_id: articleId });
      setFormFields({
        article_title: article.article_title,
        article_slug: article.article_slug,
        article_featuredImageUrl: article.article_featuredImageUrl,
        article_category: article.article_category,
        article_excerpt: article.article_excerpt,
        article_contentJson_val: article.article_contentJson?.blocks || [],
        article_tagsJson_val: article.article_tagsJson?.items || [],
        article_estimatedReadTime: article.article_estimatedReadTime,
        article_publishDate: isoToTimeLocal(article.article_publishDate),
        article_status: article.article_status,
      });
    } catch (e: any) {
      toast.error(e.message || 'Failed to load article detail.');
      BlogArticleManagement.navigateToDefault(router);
    } finally {
      setComposerLoading(false);
    }
  }, [articleId, isNew, isComposerMode, router]);

  useEffect(() => {
    loadArticleDetail();
  }, [loadArticleDetail]);

  // Handlers
  const handleSearchSubmit = () => {
    setPage(1);
    setSearchApplied(searchDraft);
  };

  const clearSearch = () => {
    setSearchDraft('');
    setSearchApplied('');
    setPage(1);
  };

  const handleStatusFilterChange = (val: string) => {
    setPage(1);
    if (val === 'ALL') {
      BlogArticleManagement.navigateToDefault(router);
    } else {
      BlogArticleManagement.navigateToByStatus(router, { status: val });
    }
  };

  const handleCategoryFilterChange = (val: string) => {
    setPage(1);
    if (val === 'ALL') {
      BlogArticleManagement.navigateToDefault(router);
    } else {
      BlogArticleManagement.navigateToByCategory(router, { category: val });
    }
  };

  const triggerDelete = async () => {
    if (!deleteTargetId) return;
    try {
      await deleteArticle({ article_id: deleteTargetId });
      toast.success('Article deleted successfully.');
      setDeleteTargetId(null);
      fetchStats();
      fetchList();
    } catch (e: any) {
      toast.error(e.message || 'Failed to delete piece.');
    }
  };

  const handleComposeNew = () => {
    BlogArticleManagement.navigateToEdit(router, { articleId: 'new' });
  };

  const openPreview = (slug: string) => {
    toast(`Opening quick preview for /blog/${slug}`);
  };

  const navigateToEdit = (id: string) => {
    BlogArticleManagement.navigateToEdit(router, { articleId: id });
  };

  const navigateBack = () => {
    BlogArticleManagement.navigateToDefault(router);
  };

  const handleFormFieldChange = useCallback(<K extends keyof ArticleFormFields>(field: K, value: ArticleFormFields[K]) => {
    setFormFields(prev => ({ ...prev, [field]: value }));
  }, []);

  const handleCheckSlug = async () => {
    if (!formFields.article_slug) return;
    try {
      const res = await checkArticleSlugUnique({
        article_slug: formFields.article_slug,
        article_excludeId: isNew ? undefined : articleId
      });
      if (res.isUnique) {
        setSlugValidationMsg("Slug is unique and available.");
      } else {
        setSlugValidationMsg("Warning: Slug already in use by another article.");
      }
    } catch (e: any) {
      toast.error(e.message || 'Validation error');
    }
  };

  const handleAddBlock = (type: 'heading' | 'paragraph' | 'list') => {
    const newBlock: ArticleContentBlock = { type, text: '' };
    if (type === 'heading') newBlock.level = 2;
    if (type === 'list') { newBlock.style = 'bullet'; newBlock.items = []; }
    handleFormFieldChange('article_contentJson_val', [...formFields.article_contentJson_val, newBlock]);
  };
  
  const handleUpdateBlock = (index: number, changes: Partial<ArticleContentBlock>) => {
    const newBlocks = [...formFields.article_contentJson_val];
    newBlocks[index] = { ...newBlocks[index], ...changes };
    handleFormFieldChange('article_contentJson_val', newBlocks);
  };

  const handleRemoveBlock = (index: number) => {
    const newBlocks = formFields.article_contentJson_val.filter((_, i) => i !== index);
    handleFormFieldChange('article_contentJson_val', newBlocks);
  };

  const handleTagKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const val = tagInput.trim();
      if (val && !formFields.article_tagsJson_val.includes(val)) {
        handleFormFieldChange('article_tagsJson_val', [...formFields.article_tagsJson_val, val]);
        setTagInput('');
      }
    }
  };

  const handleRemoveTag = (index: number) => {
    const filtered = formFields.article_tagsJson_val.filter((_, i) => i !== index);
    handleFormFieldChange('article_tagsJson_val', filtered);
  };

  const pushToServer = async (targetStatus?: ArticleStatus) => {
    const activeStatus = targetStatus || formFields.article_status;
    
    if (!formFields.article_title || !formFields.article_slug || !formFields.article_category) {
      toast.error("Title, Slug, and Category are required.");
      return;
    }

    setSaving(true);
    try {
      const payloadBase = {
        article_title: formFields.article_title,
        article_slug: formFields.article_slug,
        article_featuredImageUrl: formFields.article_featuredImageUrl,
        article_category: formFields.article_category as ArticleCategory,
        article_excerpt: formFields.article_excerpt,
        article_contentJson: { blocks: formFields.article_contentJson_val },
        article_tagsJson: formFields.article_tagsJson_val.length > 0 ? { items: formFields.article_tagsJson_val } : null,
        article_estimatedReadTime: formFields.article_estimatedReadTime,
        article_publishDate: timeLocalToIso(formFields.article_publishDate),
        article_status: activeStatus
      };

      if (isNew) {
        await createArticle(payloadBase);
        toast.success("New article drafted successfully.");
      } else {
        await updateArticle({
          ...payloadBase,
          article_id: articleId,
        });
        toast.success("Article updated successfully.");
      }

      BlogArticleManagement.navigateToDefault(router);

    } catch (e: any) {
      toast.error(e.message || "Failed to persist article changes.");
    } finally {
      setSaving(false);
    }
  };

  return {
    state: {
      isComposerMode,
      articleId,
      stats,
      list,
      total,
      loading,
      page,
      pageSize,
      searchDraft,
      deleteTargetId,
      spStatus,
      spCategory,
      composerLoading,
      saving,
      formFields,
      tagInput,
      slugValidationMsg,
      STATUS_LABELS,
      CATEGORY_LABELS
    },
    handlers: {
      setPage,
      setSearchDraft,
      handleSearchSubmit,
      clearSearch,
      handleStatusFilterChange,
      handleCategoryFilterChange,
      setDeleteTargetId,
      triggerDelete,
      handleComposeNew,
      openPreview,
      navigateToEdit,
      setTagInput,
      handleFormFieldChange,
      handleCheckSlug,
      handleAddBlock,
      handleUpdateBlock,
      handleRemoveBlock,
      handleTagKeyDown,
      handleRemoveTag,
      pushToServer,
      navigateBack
    }
  };
};
