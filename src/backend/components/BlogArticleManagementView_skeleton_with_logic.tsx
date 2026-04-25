'use client';

import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from "sonner";
import { BlogArticleManagement } from '@/backend/route-params';
import type { ArticleStatus, ArticleCategory, ArticleItem, GetArticleStatsOutput, ArticleContentBlock, ArticleDetail } from '@/backend/actions/BlogArticleManagement';
import { getArticleStats, getArticleList, getArticleDetail, checkArticleSlugUnique, createArticle, updateArticle, deleteArticle } from '@/backend/actions/BlogArticleManagement';

// ===== Shadcn Components (Functional Props Only) =====
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";

// ===== Enums & Mappings =====

const STATUS_LABELS: Record<ArticleStatus, string> = {
  DRAFT: 'Draft',
  PUBLISHED: 'Published'
};
const CATEGORY_LABELS: Record<ArticleCategory, string> = {
  DRIVING_GUIDE: 'Driving Guide',
  AIRPORT_RENTAL: 'Airport Rental',
  ROAD_TRIP: 'Road Trip',
  TRAVEL_TIPS: 'Travel Tips',
  BUSINESS_TRAVEL: 'Business Travel'
};

// ===== Types representing Form State =====

interface ArticleFormFields {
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
  article_status: 'DRAFT'
};

// ===== Utility =====

const isoToTimeLocal = (isoStr: string | null): string => {
  if (!isoStr) return '';
  const date = new Date(isoStr);
  if (isNaN(date.getTime())) return '';
  const yyyy = date.getFullYear();
  const MM = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  const hh = String(date.getHours()).padStart(2, '0');
  const mm = String(date.getMinutes()).padStart(2, '0');
  return `${yyyy}-${MM}-${dd}T${hh}:${mm}`;
};
const timeLocalToIso = (localStr: string): string | null => {
  if (!localStr) return null;
  const date = new Date(localStr);
  if (isNaN(date.getTime())) return null;
  return date.toISOString();
};

// ===== Main Component =====

export default function BlogArticleManagementPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Route Parameters
  const {
    articleId,
    status: spStatus,
    category: spCategory
  } = useMemo(() => BlogArticleManagement.getParams(searchParams), [searchParams]);
  const isComposerMode = articleId !== '';
  return <main data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-rd651410ab5b08166-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>
      {isComposerMode ? <ComposerView articleId={articleId} router={router} data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r086057954c671896-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic' /> : <RosterView router={router} spStatus={spStatus} spCategory={spCategory} data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r7d5312ecb09612ea-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic' />}
    </main>;
}

// ==========================================
// VIEW A: ROSTER (LIST INTERFACE)
// ==========================================

function RosterView({
  router,
  spStatus,
  spCategory
}: {
  router: any;
  spStatus: string;
  spCategory: string;
}) {
  const [stats, setStats] = useState<GetArticleStatsOutput | null>(null);
  const [list, setList] = useState<ArticleItem[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // Local state for free text search
  const [searchDraft, setSearchDraft] = useState('');
  const [searchApplied, setSearchApplied] = useState('');

  // Delete Dialog State
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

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
        filter_status: spStatus ? spStatus as ArticleStatus : undefined,
        filter_category: spCategory ? spCategory as ArticleCategory : undefined,
        page_current: page,
        page_size: pageSize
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
    fetchStats();
  }, [fetchStats]);
  useEffect(() => {
    fetchList();
  }, [fetchList]);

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
      BlogArticleManagement.navigateToByStatus(router, {
        status: val
      });
    }
  };
  const handleCategoryFilterChange = (val: string) => {
    setPage(1);
    if (val === 'ALL') {
      BlogArticleManagement.navigateToDefault(router);
    } else {
      BlogArticleManagement.navigateToByCategory(router, {
        category: val
      });
    }
  };
  const triggerDelete = async () => {
    if (!deleteTargetId) return;
    try {
      await deleteArticle({
        article_id: deleteTargetId
      });
      toast.success('Article deleted successfully.');
      setDeleteTargetId(null);
      fetchStats();
      fetchList();
    } catch (e: any) {
      toast.error(e.message || 'Failed to delete piece.');
    }
  };
  const handleComposeNew = () => {
    BlogArticleManagement.navigateToEdit(router, {
      articleId: 'new'
    });
  };
  const openPreview = (slug: string) => {
    toast(`Opening quick preview for /blog/${slug}`);
  };
  return <article data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-raedd7ffd31cd4946-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>
      {/* 1. Global Page Header */}
      <header data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r4e269675c4399ae3-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>
        <div data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r08a757001120b464-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>
          <span data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r7ea852739177eb78-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>Article Management</span>
          <Button onClick={handleComposeNew} data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-rb4d9d0fcdb452bb0-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>Compose New Article</Button>
        </div>
        {stats && <section data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-rafea530021e491f8-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>
            <div data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-rbc2fda4cab432983-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>Total Articles: {stats.stats_total}</div>
            <div data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-re2d101ea6892dbbd-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>Published: {stats.stats_published}</div>
            <div data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r14759698d9e9c7df-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>Drafts: {stats.stats_drafts}</div>
          </section>}
      </header>

      <hr data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r1835910dffc65e6c-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic' />

      {/* 2. View Mode A: Article Roster (List Interface) */}
      <section data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r06bc64a57b5ccd30-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>
        {/* Command & Filter Toolbar */}
        <nav data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r05374943bfc4d7af-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>
          <Input placeholder="Search Title or Slug..." value={searchDraft} onChange={e => setSearchDraft(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleSearchSubmit()} data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r3340fd8f2f64bc48-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic' />
          <Button onClick={handleSearchSubmit} data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r5ca551ef083026e6-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>Search</Button>
          <Button variant="ghost" onClick={clearSearch} data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-rc5e382fd72098b6a-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>Reset</Button>

          <Select value={spCategory || 'ALL'} onValueChange={handleCategoryFilterChange} data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-ra8ff253b6df9958f-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>
            <SelectTrigger data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r236a2fdbc9959b89-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>
              <SelectValue placeholder="All Categories" data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-rfdc39c8ab394944f-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic' />
            </SelectTrigger>
            <SelectContent data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-rb52e9e367cd29fbf-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>
              <SelectItem value="ALL" data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r3e6e91b912ddf90c-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>All Categories</SelectItem>
              {Object.entries(CATEGORY_LABELS).map(([key, label], index) => <SelectItem key={key} value={key} data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r51f6d396eea105ca-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic' data-api-in-loop='1'>{label}</SelectItem>)}
            </SelectContent>
          </Select>

          <Select value={spStatus || 'ALL'} onValueChange={handleStatusFilterChange} data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r13113086a4114777-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>
            <SelectTrigger data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-rb1cfd1089e28f266-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>
              <SelectValue placeholder="All Status" data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-rffe14c8af1ee93ec-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic' />
            </SelectTrigger>
            <SelectContent data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r5847eee0f1d23397-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>
              <SelectItem value="ALL" data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r9a5b9134871defc2-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>All Status</SelectItem>
              {Object.entries(STATUS_LABELS).map(([key, label], index) => <SelectItem key={key} value={key} data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r221c38801582f27b-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic' data-api-in-loop='1'>{label}</SelectItem>)}
            </SelectContent>
          </Select>
        </nav>

        {/* Data Grid */}
        <Table data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r06c082e41eb5d869-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>
          <TableHeader data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-rd862b70a0da6e1ba-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>
            <TableRow data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r5b076e39836ec52a-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>
              <TableHead data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-radee722a20230990-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>Media</TableHead>
              <TableHead data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r4d3c2a56d3ea933b-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>Article</TableHead>
              <TableHead data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r2bf3604c66653380-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>Category</TableHead>
              <TableHead data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-rb9e3a937f53596cc-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>Read Time</TableHead>
              <TableHead data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r570605df96c10710-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>Status</TableHead>
              <TableHead data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r332175a71b46026c-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>Date</TableHead>
              <TableHead data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r979a5bc86a0fd4f7-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r0dc1064f47b690ef-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>
            {loading ? <TableRow data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r485cd8a71fdec233-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>
                <TableCell colSpan={7} data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r6b4a3270db5276a9-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>Loading...</TableCell>
              </TableRow> : list.length === 0 ? <TableRow data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r76bfe4e6f23fe640-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>
                <TableCell colSpan={7} data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-rd55844605da9aa1c-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>No articles found.</TableCell>
              </TableRow> : list.map((item, index) => <TableRow key={item.article_id} data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r7fe387043514c9d1-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic' data-api-in-loop='1'>
                  <TableCell data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-raf6bc6114d55a7fd-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic' data-api-in-loop='1'>
                    {item.article_featuredImageUrl ? 'Image Available' : 'No Cover'}
                  </TableCell>
                  <TableCell data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r1fd7502a8acf0dd4-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic' data-api-in-loop='1'>
                    <div data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r10a9f7865955cf51-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic' data-api-in-loop='1'>
                      <strong data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r64457e3015cf1493-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-article_title`} data-api-map-var-name='item'>{item.article_title}</strong>
                      <br data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r6a20fe7db3331647-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic' data-api-in-loop='1' />
                      <small data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-rf9e4b6b8911711b5-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-article_slug`} data-api-map-var-name='item'>{item.article_slug}</small>
                    </div>
                  </TableCell>
                  <TableCell data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-rd64d35330849d862-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic' data-api-in-loop='1'>{CATEGORY_LABELS[item.article_category]}</TableCell>
                  <TableCell data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-rb19fec0ec5db409b-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-article_estimatedReadTime`} data-api-map-var-name='item'>{item.article_estimatedReadTime} min</TableCell>
                  <TableCell data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-rf4826567ffe08b4e-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic' data-api-in-loop='1'>{STATUS_LABELS[item.article_status]}</TableCell>
                  <TableCell data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-rd40a97c57652a5d2-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic' data-api-in-loop='1'>
                    {item.article_publishDate ? new Date(item.article_publishDate).toLocaleDateString() : 'Not scheduled'}
                  </TableCell>
                  <TableCell data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r598bfde9dcba7751-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic' data-api-in-loop='1'>
                    <Button variant="ghost" size="sm" onClick={() => BlogArticleManagement.navigateToEdit(router, {
                articleId: item.article_id
              })} data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-ra840569eb9fd5ac9-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic' data-api-in-loop='1'>Edit</Button>
                    <Button variant="ghost" size="sm" onClick={() => openPreview(item.article_slug)} data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r4090477467b0a872-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic' data-api-in-loop='1'>Preview</Button>
                    <Button variant="ghost" size="sm" onClick={() => setDeleteTargetId(item.article_id)} data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-rfe009b93e8219fa5-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic' data-api-in-loop='1'>Delete</Button>
                  </TableCell>
                </TableRow>)}
          </TableBody>
        </Table>

        {/* Footer Control - Pagination */}
        {total > 0 && <footer data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r6e546358a2d34030-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>
            <Button disabled={page <= 1} onClick={() => setPage(p => p - 1)} data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r0b06bfaa228d377a-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>Previous</Button>
            <span data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-rb5057af2a116ad32-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'> Page {page} </span>
            <Button disabled={page * pageSize >= total} onClick={() => setPage(p => p + 1)} data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-rf91692cf0c2be051-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>Next</Button>
          </footer>}
      </section>

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteTargetId !== null} onOpenChange={open => !open && setDeleteTargetId(null)} data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r298fa347675c0efd-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>
        <DialogContent data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-re87b9955bcad0f31-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>
          <DialogHeader data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r59cdf6594789e1ba-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>
            <DialogTitle data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r5a1c57d9d3f1de60-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>Confirm Deletion</DialogTitle>
            <DialogDescription data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-rb4538608c007b399-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>
              Are you sure you want to permanently delete this article? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r067caae0c64b5352-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>
            <Button variant="ghost" onClick={() => setDeleteTargetId(null)} data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r4484fb65748c97cf-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>Cancel</Button>
            <Button variant="destructive" onClick={triggerDelete} data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r790d34cdfe3b6121-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>Confirm Delete</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </article>;
}

// ==========================================
// VIEW B: COMPOSER (ADD / EDIT INTERFACE)
// ==========================================

function ComposerView({
  articleId,
  router
}: {
  articleId: string;
  router: any;
}) {
  const isNew = articleId === 'new';
  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const [formFields, setFormFields] = useState<ArticleFormFields>(DEFAULT_FORM_FIELDS);

  // Custom states that track input processes before persisting to form state
  const [tagInput, setTagInput] = useState('');
  const [slugValidationMsg, setSlugValidationMsg] = useState('');

  // 1. Initial Load Fetching
  const loadArticleDetail = useCallback(async () => {
    if (isNew) return;
    try {
      const {
        article
      } = await getArticleDetail({
        article_id: articleId
      });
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
        article_status: article.article_status
      });
    } catch (e: any) {
      toast.error(e.message || 'Failed to load article detail.');
      BlogArticleManagement.navigateToDefault(router);
    } finally {
      setLoading(false);
    }
  }, [articleId, isNew, router]);
  useEffect(() => {
    loadArticleDetail();
  }, [loadArticleDetail]);

  // 2. Generic Field Handlers
  const handleFormFieldChange = useCallback(<K extends keyof ArticleFormFields,>(field: K, value: ArticleFormFields[K]) => {
    setFormFields(prev => ({
      ...prev,
      [field]: value
    }));
  }, []);

  // 3. Specialized Validation Actions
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

  // 4. Content JSON Block manipulation interactions
  const handleAddBlock = (type: 'heading' | 'paragraph' | 'list') => {
    const newBlock: ArticleContentBlock = {
      type,
      text: ''
    };
    if (type === 'heading') newBlock.level = 2;
    if (type === 'list') {
      newBlock.style = 'bullet';
      newBlock.items = [];
    }
    handleFormFieldChange('article_contentJson_val', [...formFields.article_contentJson_val, newBlock]);
  };
  const handleUpdateBlock = (index: number, changes: Partial<ArticleContentBlock>) => {
    const newBlocks = [...formFields.article_contentJson_val];
    newBlocks[index] = {
      ...newBlocks[index],
      ...changes
    };
    handleFormFieldChange('article_contentJson_val', newBlocks);
  };
  const handleRemoveBlock = (index: number) => {
    const newBlocks = formFields.article_contentJson_val.filter((_, i) => i !== index);
    handleFormFieldChange('article_contentJson_val', newBlocks);
  };

  // 5. Tag Management Interactions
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

  // 6. Primary Submissions
  const pushToServer = async (targetStatus?: ArticleStatus) => {
    const activeStatus = targetStatus || formFields.article_status;

    // Core Field Validations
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
        article_contentJson: {
          blocks: formFields.article_contentJson_val
        },
        article_tagsJson: formFields.article_tagsJson_val.length > 0 ? {
          items: formFields.article_tagsJson_val
        } : null,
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
          article_id: articleId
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

  // Lifecycle & Render handling
  if (loading) return <div data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r433519e02a595cf9-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>Booting Composer...</div>;
  return <article data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r11fa550ed9ae3a25-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>
      {/* 1. Composer Sticky Header */}
      <header data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-rf9eb9c5cc714504e-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>
        <div data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r318493de9642f20d-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>
          <Button variant="ghost" onClick={() => BlogArticleManagement.navigateToDefault(router)} data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-re0e771ad997318c9-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>
            &larr; Back to Roster
          </Button>
          <span data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r26e18a17e6430711-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>
            {isNew ? 'New Draft' : 'Editing Article'}
          </span>
        </div>
        <div data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r10985405e3a1e28c-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>
          <Button variant="ghost" onClick={() => toast("Live Preview Mock Invoked")} data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-ra43cee72e2319cdf-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>Preview</Button>
          <Button variant="outline" onClick={() => pushToServer('DRAFT')} disabled={saving} data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r7cfdb4ceff3ffe6e-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>
            Save as Draft
          </Button>
          <Button onClick={() => pushToServer('PUBLISHED')} disabled={saving} data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-rc5b2499c72de8d5e-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>
            Publish Article
          </Button>
        </div>
      </header>

      {/* 2. Composer Workspace Area */}
      <main data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r47db61b9d0e3de91-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>
        {/* Main Column - Content Canvas */}
        <section data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r0327b98c739ff1b1-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>
          <div data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r789d515aa9d61f18-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>
            <label data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r23531d886ab16db9-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>Article Title</label>
            <Input placeholder="Enter comprehensive article title..." value={formFields.article_title} onChange={e => handleFormFieldChange('article_title', e.target.value)} data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-rc32e8e5e433249c5-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic' />
          </div>

          <div data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r9da48689703bf094-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>
             <label data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r8d3f88b13eadedf2-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>Featured Image URL (Text input per requirements)</label>
             <Input placeholder="https://example.com/cover.jpg" value={formFields.article_featuredImageUrl} onChange={e => handleFormFieldChange('article_featuredImageUrl', e.target.value)} data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r528f6f9505122918-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic' />
             {formFields.article_featuredImageUrl && <div data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r587432a3c8ade1d3-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>
                  <p data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r50431b9ea610e428-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>Live Image Preview Area Triggered</p>
               </div>}
          </div>

          <div data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-re3bb5fd6de413b66-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>
             <label data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r02c0e3ddb8508272-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>Article Summary/Excerpt</label>
             <Textarea placeholder="Write a brief teaser for the blog listings..." value={formFields.article_excerpt} onChange={e => handleFormFieldChange('article_excerpt', e.target.value)} data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r584d06580ed7c82b-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic' />
          </div>

          <div data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r939b66aaa197f95f-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>
            <label data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-raddb2a57588406a6-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>Content Building Canvas (Block Based JSON Editor Component)</label>
            <div data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r85c1303714e6786a-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>
              <Button size="sm" variant="outline" onClick={() => handleAddBlock('heading')} data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-rf92e8ada15cd7d0a-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>[+] Heading Block</Button>
              <Button size="sm" variant="outline" onClick={() => handleAddBlock('paragraph')} data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-rf48f6fbec5cbd0b4-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>[+] Paragraph Block</Button>
              <Button size="sm" variant="outline" onClick={() => handleAddBlock('list')} data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r3f7dc9503abfe62c-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>[+] List Block</Button>
            </div>
            
            <div data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r38f01b108d704b0c-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>
              {formFields.article_contentJson_val.map((block, index) => <div key={index} data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r8d325a095c2878b9-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic' data-api-in-loop='1'>
                   <div data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-rd9e5a699ee460e20-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic' data-api-in-loop='1'>
                     <strong data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r6b578fa8dc7bb300-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`formFields.article_contentJson_val-${index}-type`} data-api-map-var-name='block'>Block {index + 1}: {block.type}</strong>
                     <Button size="sm" variant="ghost" onClick={() => handleRemoveBlock(index)} data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-rd8c0b641ff1dd0db-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic' data-api-in-loop='1'>Remove Block</Button>
                   </div>
                   
                   {block.type === 'heading' && <Input placeholder="Heading text..." value={block.text || ''} onChange={e => handleUpdateBlock(index, {
                text: e.target.value
              })} data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r59913c18d7a13811-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic' data-api-in-loop='1' />}
                   {block.type === 'paragraph' && <Textarea placeholder="Paragraph content..." value={block.text || ''} onChange={e => handleUpdateBlock(index, {
                text: e.target.value
              })} data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r1f5546781df7f543-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic' data-api-in-loop='1' />}
                   {block.type === 'list' && <Textarea placeholder="Enter list items, separated by commas for demo purposes..." value={block.items?.join(',') || ''} onChange={e => handleUpdateBlock(index, {
                items: e.target.value.split(',').map((i, index1) => i.trim()).filter(Boolean)
              })} data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-ra8ddb031d6f76a57-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic' data-api-in-loop='1' />}
                </div>)}
              {formFields.article_contentJson_val.length === 0 && <p data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r6a388e2a9129cc0e-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>No drafting content blocks assembled yet.</p>}
            </div>
          </div>
        </section>

        {/* Sidebar Column - Metadata Settings */}
        <aside data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-rf882983e5abf406f-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>
          {/* Card 1: Publishing & Routing */}
          <fieldset data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r6fffdb09cf25e6b8-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>
            <legend data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r800b739c07419002-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>Publishing & Routing</legend>
            
            <div data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r227932aa1e5045ad-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>
              <label data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-ra2843311bc45779d-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>Current Status Config:</label>
              <Select value={formFields.article_status} onValueChange={v => handleFormFieldChange('article_status', v as ArticleStatus)} data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-rc35da580b38b54c6-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>
                <SelectTrigger data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-rdb1949a548421010-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>
                  <SelectValue data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r7449533366b7f920-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic' />
                </SelectTrigger>
                <SelectContent data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-rbf3f91f48a4fb59f-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>
                  {Object.entries(STATUS_LABELS).map(([k, label], index) => <SelectItem key={k} value={k} data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r7b13a6274a1d6e93-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic' data-api-in-loop='1'>{label}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            <div data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r9e5d6536b4e30178-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>
              <label data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r4a57035dce2b0226-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>Publish Date Schedule</label>
              <Input type="datetime-local" value={formFields.article_publishDate} onChange={e => handleFormFieldChange('article_publishDate', e.target.value)} data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-rc2802dbd0f3b10c4-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic' />
            </div>

            <div data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-rc6f3eb217dbe992d-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>
              <label data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-rdcbd518badcc755e-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>URL Slug Path</label>
              <Input placeholder="e.g. unique-route-title" value={formFields.article_slug} onChange={e => handleFormFieldChange('article_slug', e.target.value)} onBlur={handleCheckSlug} data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r8a9632ff08dfda21-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic' />
              <small data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r62147e6c7f27a102-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>{slugValidationMsg}</small>
            </div>
          </fieldset>

          {/* Card 2: Taxonomy & Discovery */}
          <fieldset data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r5fdcab2983ce7dac-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>
            <legend data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r58a5c2286c9b1272-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>Taxonomy & Discovery Elements</legend>

            <div data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r6b6f3db8e486fb11-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>
              <label data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-re85dfa7d91103608-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>Core Category System</label>
              <Select value={formFields.article_category || ''} onValueChange={v => handleFormFieldChange('article_category', v as ArticleCategory)} data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-rb5ab6f64b8289ed4-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>
                <SelectTrigger data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r19fbcd72afe31113-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>
                  <SelectValue placeholder="Assign Category..." data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r68516938d79ca39c-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic' />
                </SelectTrigger>
                <SelectContent data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r74aaa517dd57a04b-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>
                  {Object.entries(CATEGORY_LABELS).map(([k, label], index) => <SelectItem key={k} value={k} data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-re807e1b673f536db-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic' data-api-in-loop='1'>{label}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            <div data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r356f4aeb8fd5b280-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>
              <label data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r3d552b12f5c836ea-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>Tags Discovery Injection</label>
              <div data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-rbe8995c570f1eab0-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>
                {formFields.article_tagsJson_val.map((t, index) => <span key={index} data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-ra7dbd8d8e3d2a410-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`formFields.article_tagsJson_val-${index}-$item`} data-api-map-var-name='t'>
                     {t} <button type="button" onClick={() => handleRemoveTag(index)} data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-rb32bc280f58fe724-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic' data-api-in-loop='1'>(x)</button>
                   </span>)}
              </div>
              <Input placeholder="Type tag name and hit Enter..." value={tagInput} onChange={e => setTagInput(e.target.value)} onKeyDown={handleTagKeyDown} data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r6252bf1785ec4629-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic' />
            </div>
          </fieldset>

          {/* Card 3: Meta Data */}
          <fieldset data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r96c6b04e4d2dd5cd-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>
            <legend data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r8f9b90429b1d43d4-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>Article Engagement Metrics Reference</legend>
            <div data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r83197206501beef5-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>
              <label data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-r6d0e599be5f1d1a8-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic'>Estimated Read Time Setup (minutes factor)</label>
              <Input type="number" min={1} value={formFields.article_estimatedReadTime} onChange={e => handleFormFieldChange('article_estimatedReadTime', Number(e.target.value) || 1)} data-api-unique-id='blogarticlemanagementview-skeleton-with-logic-rb2cea0ab3ec1e71c-s1439507282' data-api-unique-page-name='src/backend/components/BlogArticleManagementView_skeleton_with_logic' />
            </div>
          </fieldset>
        </aside>
      </main>
    </article>;
}