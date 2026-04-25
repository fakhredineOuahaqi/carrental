'use client'

import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { CarCategoryManagement } from '@/backend/route-params';
import type { 
  CarCategoryItem, 
  GetCarCategoryListInput, 
  SaveCarCategoryInput, 
  CarCategorySortField 
} from '@/backend/actions/CarCategoryManagement';
import { 
  getCarCategoryList, 
  saveCarCategory, 
  deleteCarCategory 
} from '@/backend/actions/CarCategoryManagement';
import { toast } from "sonner";

// ===== Enums Mapping =====
const SORT_LABELS: Record<CarCategorySortField, string> = {
  displayOrder: 'Sort by Display Order',
  name: 'Sort by Name',
};

// ===== Initial Form State =====
const INITIAL_FORM_STATE: SaveCarCategoryInput = {
  carcategory_name: '',
  carcategory_slug: '',
  carcategory_description: '',
  carcategory_imageUrl: '',
  carcategory_displayOrder: 0,
};

export interface CarCategoryManagementState {
  /** 分类列表数据 */
  list: CarCategoryItem[];
  /** 总条数 */
  total: number;
  /** 列表加载状态 */
  loading: boolean;
  /** 当前搜索关键字 */
  searchKeyword: string;
  /** 排序字段 */
  sortBy: CarCategorySortField;
  /** 当前页码 */
  page: number;
  /** 每页条数 */
  pageSize: number;
  /** 编辑表单数据 */
  formState: SaveCarCategoryInput | null;
  /** 保存执行状态 */
  isSaving: boolean;
  /** 正在执行删除的ID */
  deletingId: string | null;
  /** 当前URL中的分类ID */
  carcategoryId: string | undefined;
  /** 排序选项标签映射 */
  sortLabels: Record<CarCategorySortField, string>;
  /** 当前正在编辑的原始项数据 */
  currentEditingItem: CarCategoryItem | undefined;
}

export interface CarCategoryManagementHandlers {
  /** 搜索输入处理 */
  handleSearchChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  /** 搜索输入法开始 */
  handleSearchCompositionStart: () => void;
  /** 搜索输入法结束 */
  handleSearchCompositionEnd: () => void;
  /** 切换排序方式 */
  handleSortChange: (val: CarCategorySortField) => void;
  /** 点击上一页 */
  handlePrevPage: () => void;
  /** 点击下一页 */
  handleNextPage: () => void;
  /** 点击新增按钮 */
  handleAddNewClick: () => void;
  /** 点击编辑按钮 */
  handleEditClick: (id: string) => void;
  /** 取消编辑/关闭面板 */
  handleCancelEdit: () => void;
  /** 保存表单提交 */
  handleSave: () => Promise<void>;
  /** 删除分类 */
  handleDelete: (id: string, carCount: number) => Promise<void>;
  /** 表单字段变更处理 */
  handleFormChange: <K extends keyof SaveCarCategoryInput>(field: K, value: SaveCarCategoryInput[K]) => void;
}

export const useCarCategoryManagement = (): { 
  state: CarCategoryManagementState; 
  handlers: CarCategoryManagementHandlers 
} => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { carcategoryId } = CarCategoryManagement.getParams(searchParams);

  // ===== List State =====
  const [list, setList] = useState<CarCategoryItem[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  // ===== Filter & Pagination State =====
  const [searchKeyword, setSearchKeyword] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [sortBy, setSortBy] = useState<CarCategorySortField>('displayOrder');
  const [page, setPage] = useState(1);
  const [pageSize] = useState(20);

  // ===== Editor Form State =====
  const [formState, setFormState] = useState<SaveCarCategoryInput | null>(null);
  const [initializedId, setInitializedId] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // ===== Refs for IME & Timers =====
  const isComposingSearch = useRef(false);
  const searchTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // ===== Load Data =====
  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const payload: GetCarCategoryListInput = {
        searchKeyword: debouncedSearch,
        sortBy,
        page,
        pageSize,
      };
      const data = await getCarCategoryList(payload);
      setList(data.list);
      setTotal(data.total);
    } catch (error: any) {
      toast.error(error.message || 'Failed to load car categories');
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch, sortBy, page, pageSize]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // ===== Form Initialization (Sync with URL) =====
  useEffect(() => {
    if (!carcategoryId) {
      setFormState(null);
      setInitializedId(null);
      return;
    }

    if (carcategoryId === 'new' && initializedId !== 'new') {
      setFormState({ ...INITIAL_FORM_STATE });
      setInitializedId('new');
    } else if (carcategoryId !== 'new' && initializedId !== carcategoryId) {
      const item = list.find((c) => c.carcategory_id === carcategoryId);
      if (item) {
        setFormState({
          carcategory_id: item.carcategory_id,
          carcategory_name: item.carcategory_name,
          carcategory_slug: item.carcategory_slug,
          carcategory_description: item.carcategory_description || '',
          carcategory_imageUrl: item.carcategory_imageUrl || '',
          carcategory_displayOrder: item.carcategory_displayOrder,
        });
        setInitializedId(carcategoryId);
      } else if (!loading) {
        toast.error('Category not found');
        CarCategoryManagement.navigateToDefault(router);
      }
    }
  }, [carcategoryId, list, initializedId, loading, router]);

  // ===== Search Input Handlers =====
  const triggerDebouncedSearch = useCallback((value: string) => {
    if (searchTimeoutRef.current) clearTimeout(searchTimeoutRef.current);
    searchTimeoutRef.current = setTimeout(() => {
      setDebouncedSearch(value);
      setPage(1);
    }, 500);
  }, []);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setSearchKeyword(val);
    if (!isComposingSearch.current) {
      triggerDebouncedSearch(val);
    }
  };

  const handleSearchCompositionStart = () => {
    isComposingSearch.current = true;
  };

  const handleSearchCompositionEnd = () => {
    isComposingSearch.current = false;
    triggerDebouncedSearch(searchKeyword);
  };

  // ===== Action Handlers =====
  const handleSortChange = (val: CarCategorySortField) => {
    setSortBy(val);
    setPage(1);
  };

  const handlePrevPage = () => {
    setPage(p => Math.max(1, p - 1));
  };

  const handleNextPage = () => {
    setPage(p => p + 1);
  };

  const handleFormChange = <K extends keyof SaveCarCategoryInput>(
    field: K,
    value: SaveCarCategoryInput[K]
  ) => {
    setFormState((prev) => {
      if (!prev) return prev;
      return { ...prev, [field]: value };
    });
  };

  const handleAddNewClick = () => {
    CarCategoryManagement.navigateToEdit(router, { carcategoryId: 'new' });
  };

  const handleEditClick = (id: string) => {
    CarCategoryManagement.navigateToEdit(router, { carcategoryId: id });
  };

  const handleCancelEdit = () => {
    CarCategoryManagement.navigateToDefault(router);
  };

  const handleSave = async () => {
    if (!formState) return;
    setIsSaving(true);
    try {
      await saveCarCategory(formState);
      toast.success('Category saved successfully');
      loadData();
      CarCategoryManagement.navigateToDefault(router);
    } catch (error: any) {
      toast.error(error.message || 'Failed to save category');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (id: string, carCount: number) => {
    if (carCount > 0) {
      toast.error(`Cannot delete: ${carCount} cars currently assigned to this category.`);
      return;
    }
    setDeletingId(id);
    try {
      await deleteCarCategory({ carcategory_id: id });
      toast.success('Category deleted successfully');
      if (carcategoryId === id) {
        CarCategoryManagement.navigateToDefault(router);
      }
      loadData();
    } catch (error: any) {
      toast.error(error.message || 'Failed to delete category');
    } finally {
      setDeletingId(null);
    }
  };

  const currentEditingItem = useMemo(() => {
    if (carcategoryId === 'new') return undefined;
    return list.find((c) => c.carcategory_id === carcategoryId);
  }, [carcategoryId, list]);

  const state: CarCategoryManagementState = {
    list,
    total,
    loading,
    searchKeyword,
    sortBy,
    page,
    pageSize,
    formState,
    isSaving,
    deletingId,
    carcategoryId,
    sortLabels: SORT_LABELS,
    currentEditingItem,
  };

  const handlers: CarCategoryManagementHandlers = {
    handleSearchChange,
    handleSearchCompositionStart,
    handleSearchCompositionEnd,
    handleSortChange,
    handlePrevPage,
    handleNextPage,
    handleAddNewClick,
    handleEditClick,
    handleCancelEdit,
    handleSave,
    handleDelete,
    handleFormChange,
  };

  return { state, handlers };
};
