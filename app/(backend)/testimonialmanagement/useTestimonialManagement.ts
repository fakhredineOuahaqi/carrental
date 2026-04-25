'use client'

import { useState, useEffect, useCallback, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { TestimonialManagement } from '@/backend/route-params';
import {
  getTestimonialList,
  getTestimonialDetail,
  createTestimonial,
  updateTestimonial,
  deleteTestimonial
} from '@/backend/actions/TestimonialManagement';
import type {
  TestimonialStatus,
  TestimonialSortBy,
  TestimonialItem,
  GetTestimonialListInput
} from '@/backend/actions/TestimonialManagement';
import { toast } from 'sonner';
import { upload_image_file } from '@/tools/tools';

// Form Fields Type
export type FormFields = {
  customerName: string;
  photoUrl: string | null;
  travelerType: string;
  rating: number;
  quote: string;
  displayOrder: number;
  status: TestimonialStatus;
};

// Constants
export const STATUS_LABELS: Record<TestimonialStatus, string> = {
  ACTIVE: 'Active',
  INACTIVE: 'Inactive',
};

export const SORT_LABELS: Record<TestimonialSortBy, string> = {
  DATE_ADDED: 'Date Added',
  DISPLAY_ORDER: 'Display Order',
  RATING: 'Rating',
};

const DEFAULT_FORM_FIELDS: FormFields = {
  customerName: '',
  photoUrl: null,
  travelerType: '',
  rating: 5,
  quote: '',
  displayOrder: 0,
  status: 'ACTIVE',
};

export interface TestimonialManagementState {
  /** 评价列表数据 */
  list: TestimonialItem[];
  /** 总条数 */
  total: number;
  /** 列表是否加载中 */
  isLoadingList: boolean;
  /** 表单详情是否加载中 */
  isLoadingForm: boolean;
  /** 当前页码 */
  page: number;
  /** 每页条数 */
  pageSize: number;
  /** 排序字段 */
  sortBy: TestimonialSortBy;
  /** 搜索输入框临时内容 */
  searchInput: string;
  /** 激活的搜索关键词 */
  activeKeyword: string;
  /** 是否正在新增 */
  isAdding: boolean;
  /** 表单数据 */
  formFields: FormFields;
  /** 是否提交中 */
  isSubmitting: boolean;
  /** 路由参数 */
  params: any;
  /** 是否为编辑模式 */
  isEditing: boolean;
  /** 侧边抽屉是否打开 */
  isFormOpen: boolean;
  /** 总页数 */
  totalPages: number;
}

export interface TestimonialManagementHandlers {
  /** 搜索内容改变触发 */
  handleSearchChange: (val: string) => void;
  /** 搜索中文输入开始触发 */
  handleSearchCompositionStart: () => void;
  /** 搜索中文输入结束触发 */
  handleSearchCompositionEnd: () => void;
  /** 状态筛选改变触发 */
  handleStatusFilterChange: (val: string) => void;
  /** 排序方式改变触发 */
  handleSortChange: (val: string) => void;
  /** 关闭侧边表单 */
  handleCloseForm: () => void;
  /** 表单通用字段变更 */
  handleFormFieldChange: <K extends keyof FormFields>(field: K, value: FormFields[K]) => void;
  /** 文本类字段变更处理 */
  handleTextInputChange: (field: keyof FormFields, value: string) => void;
  /** 头像上传处理 */
  handleImageUpload: (e: React.ChangeEvent<HTMLInputElement>) => Promise<void>;
  /** 保存表单数据（新增或修改） */
  handleSave: () => Promise<void>;
  /** 删除评价 */
  handleDelete: () => Promise<void>;
  /** 设置新增状态 */
  setIsAdding: (val: boolean) => void;
  /** 手动修改页码 */
  setPage: (updater: (p: number) => number) => void;
  /** 跳转到编辑 */
  navigateToEdit: (id: string) => void;
}

export function useTestimonialManagement(): {
  state: TestimonialManagementState;
  handlers: TestimonialManagementHandlers;
} {
  const router = useRouter();
  const searchParams = useSearchParams();
  const params = TestimonialManagement.getParams(searchParams);

  // ===== Local State =====
  const [list, setList] = useState<TestimonialItem[]>([]);
  const [total, setTotal] = useState(0);
  const [isLoadingList, setIsLoadingList] = useState(false);
  const [isLoadingForm, setIsLoadingForm] = useState(false);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [sortBy, setSortBy] = useState<TestimonialSortBy>('DATE_ADDED');
  const isSearchComposing = useRef(false);
  const [searchInput, setSearchInput] = useState('');
  const [activeKeyword, setActiveKeyword] = useState('');
  const [isAdding, setIsAdding] = useState(false);
  const [formFields, setFormFields] = useState<FormFields>(DEFAULT_FORM_FIELDS);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Derived state
  const isEditing = Boolean(params.testimonialId);
  const isFormOpen = isAdding || isEditing;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  // ===== Logic Functions =====

  const fetchList = useCallback(async () => {
    setIsLoadingList(true);
    try {
      const input: GetTestimonialListInput = {
        keyword: activeKeyword,
        status: params.status ? (params.status as TestimonialStatus) : undefined,
        sortBy,
        page,
        pageSize
      };
      const result = await getTestimonialList(input);
      setList(result.list);
      setTotal(result.total);
    } catch (error: any) {
      toast.error(error.message || 'Failed to fetch list');
    } finally {
      setIsLoadingList(false);
    }
  }, [activeKeyword, params.status, sortBy, page, pageSize]);

  useEffect(() => {
    fetchList();
  }, [fetchList]);

  useEffect(() => {
    if (params.testimonialId) {
      setIsLoadingForm(true);
      getTestimonialDetail({ id: params.testimonialId })
        .then(result => {
          if (result.testimonial) {
            setFormFields({
              customerName: result.testimonial.customerName,
              photoUrl: result.testimonial.photoUrl,
              travelerType: result.testimonial.travelerType,
              rating: result.testimonial.rating,
              quote: result.testimonial.quote,
              displayOrder: result.testimonial.displayOrder,
              status: result.testimonial.status,
            });
          } else {
            toast.error('Testimonial not found');
            handleCloseForm();
          }
        })
        .catch(error => {
          toast.error(error.message || 'Failed to fetch detail');
          handleCloseForm();
        })
        .finally(() => {
          setIsLoadingForm(false);
        });
    } else {
      if (!isAdding) {
        setFormFields(DEFAULT_FORM_FIELDS);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.testimonialId]);

  // ===== Handlers Implementation =====

  const handleSearchChange = (val: string) => {
    setSearchInput(val);
    if (!isSearchComposing.current) {
      setActiveKeyword(val);
      setPage(1);
    }
  };

  const handleSearchCompositionStart = () => {
    isSearchComposing.current = true;
  };

  const handleSearchCompositionEnd = () => {
    isSearchComposing.current = false;
    setActiveKeyword(searchInput);
    setPage(1);
  };

  const handleStatusFilterChange = (val: string) => {
    setPage(1);
    if (val === 'ALL') {
      TestimonialManagement.navigateToDefault(router);
    } else {
      TestimonialManagement.navigateToByStatus(router, { status: val });
    }
  };

  const handleSortChange = (val: string) => {
    setSortBy(val as TestimonialSortBy);
    setPage(1);
  };

  const handleCloseForm = () => {
    setIsAdding(false);
    setFormFields(DEFAULT_FORM_FIELDS);
    if (isEditing) {
      if (params.status) {
        TestimonialManagement.navigateToByStatus(router, { status: params.status });
      } else {
        TestimonialManagement.navigateToDefault(router);
      }
    }
  };

  const handleFormFieldChange = <K extends keyof FormFields>(field: K, value: FormFields[K]) => {
    setFormFields(prev => ({ ...prev, [field]: value }));
  };

  const handleTextInputChange = (field: keyof FormFields, value: string) => {
    handleFormFieldChange(field, value);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const url = await upload_image_file(file);
      handleFormFieldChange('photoUrl', url);
      toast.success('Image uploaded successfully');
    } catch (error: any) {
      toast.error(error.message || 'Image upload failed');
    }
  };

  const handleSave = async () => {
    if (!formFields.customerName.trim() || !formFields.travelerType.trim() || !formFields.quote.trim()) {
      toast.error('Please fill in all required fields (Name, Type, Quote)');
      return;
    }

    setIsSubmitting(true);
    try {
      if (isEditing) {
        await updateTestimonial({
          id: params.testimonialId,
          ...formFields
        });
        toast.success('Testimonial updated successfully');
      } else {
        await createTestimonial(formFields);
        toast.success('Testimonial created successfully');
      }
      handleCloseForm();
      fetchList();
    } catch (error: any) {
      toast.error(error.message || 'Failed to save testimonial');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!params.testimonialId) return;
    if (!window.confirm('Are you sure you want to delete this testimonial?')) return;
    
    setIsSubmitting(true);
    try {
      await deleteTestimonial({ id: params.testimonialId });
      toast.success('Testimonial deleted successfully');
      handleCloseForm();
      fetchList();
    } catch (error: any) {
      toast.error(error.message || 'Failed to delete testimonial');
    } finally {
      setIsSubmitting(false);
    }
  };

  const navigateToEdit = (id: string) => {
    TestimonialManagement.navigateToEdit(router, { testimonialId: id });
  };

  const state: TestimonialManagementState = {
    list,
    total,
    isLoadingList,
    isLoadingForm,
    page,
    pageSize,
    sortBy,
    searchInput,
    activeKeyword,
    isAdding,
    formFields,
    isSubmitting,
    params,
    isEditing,
    isFormOpen,
    totalPages
  };

  const handlers: TestimonialManagementHandlers = {
    handleSearchChange,
    handleSearchCompositionStart,
    handleSearchCompositionEnd,
    handleStatusFilterChange,
    handleSortChange,
    handleCloseForm,
    handleFormFieldChange,
    handleTextInputChange,
    handleImageUpload,
    handleSave,
    handleDelete,
    setIsAdding,
    setPage,
    navigateToEdit
  };

  return { state, handlers };
}
