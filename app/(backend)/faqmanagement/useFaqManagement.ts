'use client'

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { FaqManagement } from '@/backend/route-params';
import {
  getFaqList,
  createFaq,
  updateFaq,
  deleteFaq,
  updateFaqOrders
} from '@/backend/actions/FaqManagement';
import type {
  FaqItem,
  FaqStatus,
  FaqCategory,
  GetFaqListInput
} from '@/backend/actions/FaqManagement';
import { toast } from 'sonner';

// Form Data Type
interface FormData {
  faq_question: string;
  faq_answer: string;
  faq_category: FaqCategory | '';
  faq_displayOrder: number;
  faq_status: FaqStatus;
}

const DEFAULT_FORM_DATA: FormData = {
  faq_question: '',
  faq_answer: '',
  faq_category: '',
  faq_displayOrder: 0,
  faq_status: 'ACTIVE',
};

// ===== 枚举映射 =====
const STATUS_LABELS: Record<FaqStatus, string> = {
  ACTIVE: 'Active',
  INACTIVE: 'Inactive',
};

const CATEGORY_LABELS: Record<FaqCategory, string> = {
  BOOKING: 'Booking',
  DOCUMENTS: 'Documents',
  PAYMENT: 'Payment',
  INSURANCE: 'Insurance',
  AIRPORT_PICKUP: 'Airport Pickup',
};

export interface FaqManagementState {
  /** FAQ 列表数据 */
  list: FaqItem[];
  /** 总条数 */
  total: number;
  /** 加载状态 */
  isLoading: boolean;
  /** 搜索关键词（输入框） */
  keywordFilter: string;
  /** 已应用的关键词 */
  appliedKeyword: string;
  /** 当前页码 */
  page: number;
  /** 每页条数 */
  pageSize: number;
  /** 抽屉是否打开 */
  isDrawerOpen: boolean;
  /** 正在编辑的 ID（null 为新建） */
  editingId: string | null;
  /** 表单数据 */
  formData: FormData;
  /** 提交中状态 */
  isSubmitting: boolean;
  /** 确认删除的 ID */
  deleteConfirmId: string | null;
  /** 删除执行中状态 */
  isDeleting: boolean;
  /** 路由参数 */
  routeParams: ReturnType<typeof FaqManagement.getParams>;
  /** 状态标签映射 */
  STATUS_LABELS: Record<FaqStatus, string>;
  /** 分类标签映射 */
  CATEGORY_LABELS: Record<FaqCategory, string>;
}

export interface FaqManagementHandlers {
  /** 更新搜索关键词 */
  setKeywordFilter: (val: string) => void;
  /** 处理搜索点击 */
  handleSearch: () => void;
  /** 处理分类筛选 */
  handleCategoryFilter: (val: string) => void;
  /** 处理状态筛选 */
  handleStatusFilter: (val: string) => void;
  /** 清除所有筛选 */
  handleClearFilters: () => void;
  /** 分页切换 */
  setPage: (page: number) => void;
  /** 表单字段变更 */
  handleFormChange: <K extends keyof FormData>(field: K, value: FormData[K]) => void;
  /** 打开创建抽屉 */
  openCreateDrawer: () => void;
  /** 打开编辑抽屉 */
  openEditDrawer: (item: FaqItem) => void;
  /** 关闭抽屉 */
  setIsDrawerOpen: (open: boolean) => void;
  /** 保存 FAQ */
  handleSaveFaq: () => Promise<void>;
  /** 确认删除 */
  confirmDelete: () => Promise<void>;
  /** 取消删除/关闭弹窗 */
  setDeleteConfirmId: (id: string | null) => void;
  /** 调整排序 */
  handleMoveOrder: (index: number, direction: 'UP' | 'DOWN') => Promise<void>;
}

export const useFaqManagement = (): {
  state: FaqManagementState;
  handlers: FaqManagementHandlers;
} => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const routeParams = useMemo(() => FaqManagement.getParams(searchParams), [searchParams]);

  const [list, setList] = useState<FaqItem[]>([]);
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  const [keywordFilter, setKeywordFilter] = useState('');
  const [appliedKeyword, setAppliedKeyword] = useState('');
  const [page, setPage] = useState(1);
  const pageSize = 20;

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<FormData>(DEFAULT_FORM_DATA);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const fetchList = useCallback(async () => {
    setIsLoading(true);
    try {
      const input: GetFaqListInput = {
        keyword: appliedKeyword || undefined,
        category: routeParams.category || undefined,
        status: routeParams.status || undefined,
        page,
        page_size: pageSize,
      };
      const result = await getFaqList(input);
      setList(result.list);
      setTotal(result.total);
    } catch (error) {
      // Error handled by framework
    } finally {
      setIsLoading(false);
    }
  }, [appliedKeyword, routeParams.category, routeParams.status, page, pageSize]);

  useEffect(() => {
    fetchList();
  }, [fetchList]);

  const handleSearch = () => {
    setAppliedKeyword(keywordFilter);
    setPage(1);
  };

  const handleCategoryFilter = (val: string) => {
    setPage(1);
    if (val === 'ALL') {
      FaqManagement.navigateToDefault(router);
    } else {
      FaqManagement.navigateToByCategory(router, { category: val });
    }
  };

  const handleStatusFilter = (val: string) => {
    setPage(1);
    if (val === 'ALL') {
      FaqManagement.navigateToDefault(router);
    } else {
      FaqManagement.navigateToByStatus(router, { status: val });
    }
  };

  const handleClearFilters = () => {
    setKeywordFilter('');
    setAppliedKeyword('');
    setPage(1);
    FaqManagement.navigateToDefault(router);
  };

  const handleFormChange = <K extends keyof FormData>(field: K, value: FormData[K]) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const openCreateDrawer = () => {
    setEditingId(null);
    setFormData(DEFAULT_FORM_DATA);
    setIsDrawerOpen(true);
  };

  const openEditDrawer = (item: FaqItem) => {
    setEditingId(item.faq_id);
    setFormData({
      faq_question: item.faq_question,
      faq_answer: item.faq_answer,
      faq_category: item.faq_category,
      faq_displayOrder: item.faq_displayOrder,
      faq_status: item.faq_status,
    });
    setIsDrawerOpen(true);
  };

  const handleSaveFaq = async () => {
    if (!formData.faq_question || !formData.faq_answer || !formData.faq_category) {
      toast.error('Please fill in all required fields');
      return;
    }

    setIsSubmitting(true);
    try {
      if (editingId) {
        await updateFaq({
          faq_id: editingId,
          faq_question: formData.faq_question,
          faq_answer: formData.faq_answer,
          faq_category: formData.faq_category,
          faq_displayOrder: formData.faq_displayOrder,
          faq_status: formData.faq_status,
        });
        toast.success('FAQ updated successfully');
      } else {
        await createFaq({
          faq_question: formData.faq_question,
          faq_answer: formData.faq_answer,
          faq_category: formData.faq_category,
          faq_displayOrder: formData.faq_displayOrder,
          faq_status: formData.faq_status,
        });
        toast.success('FAQ created successfully');
      }
      setIsDrawerOpen(false);
      fetchList();
    } catch (error) {
      // Framework handles toast
    } finally {
      setIsSubmitting(false);
    }
  };

  const confirmDelete = async () => {
    if (!deleteConfirmId) return;
    setIsDeleting(true);
    try {
      await deleteFaq({ faq_id: deleteConfirmId });
      toast.success('FAQ deleted successfully');
      setDeleteConfirmId(null);
      fetchList();
    } catch (error) {
      // Framework handles toast
    } finally {
      setIsDeleting(false);
    }
  };

  const handleMoveOrder = async (index: number, direction: 'UP' | 'DOWN') => {
    if (direction === 'UP' && index === 0) return;
    if (direction === 'DOWN' && index === list.length - 1) return;

    const targetIndex = direction === 'UP' ? index - 1 : index + 1;
    const currentItem = list[index];
    const targetItem = list[targetIndex];

    try {
      await updateFaqOrders({
        items: [
          { faq_id: currentItem.faq_id, faq_displayOrder: targetItem.faq_displayOrder },
          { faq_id: targetItem.faq_id, faq_displayOrder: currentItem.faq_displayOrder },
        ]
      });
      fetchList();
    } catch (error) {
      // Framework handles toast
    }
  };

  return {
    state: {
      list,
      total,
      isLoading,
      keywordFilter,
      appliedKeyword,
      page,
      pageSize,
      isDrawerOpen,
      editingId,
      formData,
      isSubmitting,
      deleteConfirmId,
      isDeleting,
      routeParams,
      STATUS_LABELS,
      CATEGORY_LABELS,
    },
    handlers: {
      setKeywordFilter,
      handleSearch,
      handleCategoryFilter,
      handleStatusFilter,
      handleClearFilters,
      setPage,
      handleFormChange,
      openCreateDrawer,
      openEditDrawer,
      setIsDrawerOpen,
      handleSaveFaq,
      confirmDelete,
      setDeleteConfirmId,
      handleMoveOrder,
    },
  };
};
