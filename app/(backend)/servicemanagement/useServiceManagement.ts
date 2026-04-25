'use client'

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { ServiceManagement } from '@/backend/route-params';
import { toast } from "sonner";
import {
  getServiceList,
  getServiceDetail,
  createService,
  updateService,
  deleteService,
  duplicateService,
  generateServiceSlug
} from '@/backend/actions/ServiceManagement';
import type { ServiceStatus, ServiceItem } from '@/backend/actions/ServiceManagement';

// ===== Types & Constants =====
export interface FormFields {
  title: string;
  slug: string;
  description: string;
  iconUrl: string;
  imageUrl: string;
  benefits: string[];
  displayOrder: number;
  status: ServiceStatus;
}

export const INITIAL_FORM: FormFields = {
  title: '',
  slug: '',
  description: '',
  iconUrl: '',
  imageUrl: '',
  benefits: [],
  displayOrder: 0,
  status: 'ACTIVE'
};

export const STATUS_LABELS: Record<ServiceStatus, string> = {
  ACTIVE: 'Active',
  INACTIVE: 'Inactive',
};

export interface ServiceManagementState {
  /** 服务列表数据 */
  services: ServiceItem[];
  /** 总条数 */
  totalItems: number;
  /** 当前页码 */
  page: number;
  /** 每页条数 */
  pageSize: number;
  /** 列表是否加载中 */
  isListLoading: boolean;
  /** 搜索关键字输入框内容 */
  searchKeyword: string;
  /** 表单数据 */
  formValues: FormFields;
  /** 表单详情是否加载中 */
  isFormLoading: boolean;
  /** 表单是否正在保存 */
  isSaving: boolean;
  /** 正在删除的服务ID */
  deletingId: string | null;
  /** 快捷操作（如克隆、删除）是否在处理中 */
  isActionLoading: boolean;
  /** 总页数 */
  totalPages: number;
  /** 是否处于编辑模式 */
  isEditing: boolean;
  /** 当前路由中的状态筛选值 */
  routeStatus: string | undefined;
}

export interface ServiceManagementHandlers {
  /** 设置搜索关键字 */
  setSearchKeyword: (val: string) => void;
  /** 提交搜索 */
  handleSearchSubmit: () => void;
  /** 切换状态筛选 */
  handleFilterChange: (val: string) => void;
  /** 分页切换 */
  handlePageChange: (newPage: number) => void;
  /** 更新表单通用字段 */
  handleFormFieldChange: <K extends keyof FormFields>(field: K, value: FormFields[K]) => void;
  /** 添加利益点 */
  handleBenefitAdd: () => void;
  /** 修改利益点内容 */
  handleBenefitChange: (index: number, value: string) => void;
  /** 移除利益点 */
  handleBenefitRemove: (index: number) => void;
  /** 利益点上移 */
  handleBenefitMoveUp: (index: number) => void;
  /** 利益点下移 */
  handleBenefitMoveDown: (index: number) => void;
  /** 自动生成 Slug */
  handleGenerateSlug: () => Promise<void>;
  /** 保存表单（新建或更新） */
  handleSave: () => Promise<void>;
  /** 撤销修改/重置表单 */
  handleRevert: () => void;
  /** 确认删除操作 */
  confirmDelete: () => Promise<void>;
  /** 取消删除对话框 */
  cancelDelete: () => void;
  /** 触发删除对话框 */
  triggerDelete: (id: string) => void;
  /** 复制服务 */
  handleDuplicate: (id: string) => Promise<void>;
  /** 跳转到新建页面（重置当前选择） */
  navigateToCreate: () => void;
  /** 跳转到编辑页面 */
  navigateToEdit: (id: string) => void;
}

export const useServiceManagement = (): { 
  state: ServiceManagementState, 
  handlers: ServiceManagementHandlers 
} => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const routeParams = useMemo(() => ServiceManagement.getParams(searchParams), [searchParams]);

  // ===== State: List Context =====
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [totalItems, setTotalItems] = useState(0);
  const [page, setPage] = useState(1);
  const [pageSize] = useState(20);
  const [isListLoading, setIsListLoading] = useState(false);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [appliedSearchQuery, setAppliedSearchQuery] = useState('');

  // ===== State: Form Context =====
  const [formValues, setFormValues] = useState<FormFields>(INITIAL_FORM);
  const [isFormLoading, setIsFormLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // ===== State: Dialog / UI Context =====
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [isActionLoading, setIsActionLoading] = useState(false);

  // ===== Derived State =====
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const isEditing = Boolean(routeParams.serviceId);

  // ===== Data Fetching: List =====
  const fetchList = useCallback(async () => {
    setIsListLoading(true);
    try {
      const data = await getServiceList({
        page,
        pageSize,
        keyword: appliedSearchQuery,
        status: routeParams.status ? (routeParams.status as ServiceStatus) : undefined
      });
      setServices(data.list);
      setTotalItems(data.total);
    } catch (error) {
      setServices([]);
      setTotalItems(0);
    } finally {
      setIsListLoading(false);
    }
  }, [page, pageSize, appliedSearchQuery, routeParams.status]);

  useEffect(() => {
    fetchList();
  }, [fetchList]);

  // ===== Data Fetching: Detail =====
  const fetchDetail = useCallback(async (id: string) => {
    setIsFormLoading(true);
    try {
      const data = await getServiceDetail({ service_id: id });
      const item = data.service;
      setFormValues({
        title: item.service_title,
        slug: item.service_slug,
        description: item.service_description,
        iconUrl: item.service_iconUrl || '',
        imageUrl: item.service_imageUrl || '',
        benefits: item.service_benefitsJson?.items || [],
        displayOrder: item.service_displayOrder,
        status: item.service_status
      });
    } catch (error) {
      toast.error('Failed to load service details');
      ServiceManagement.navigateToDefault(router);
    } finally {
      setIsFormLoading(false);
    }
  }, [router]);

  useEffect(() => {
    if (routeParams.serviceId) {
      fetchDetail(routeParams.serviceId);
    } else {
      setFormValues(INITIAL_FORM);
    }
  }, [routeParams.serviceId, fetchDetail]);

  // ===== Handlers =====
  const handleSearchSubmit = () => {
    setPage(1);
    setAppliedSearchQuery(searchKeyword);
  };

  const handleFilterChange = (val: string) => {
    setPage(1);
    if (val === 'ALL') {
      ServiceManagement.navigateToDefault(router);
    } else {
      ServiceManagement.navigateToByStatus(router, { status: val });
    }
  };

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setPage(newPage);
    }
  };

  const handleFormFieldChange = useCallback(<K extends keyof FormFields>(field: K, value: FormFields[K]) => {
    setFormValues(prev => ({ ...prev, [field]: value }));
  }, []);

  const handleBenefitAdd = () => {
    setFormValues(prev => ({ ...prev, benefits: [...prev.benefits, ''] }));
  };

  const handleBenefitChange = (index: number, value: string) => {
    setFormValues(prev => {
      const newBenefits = [...prev.benefits];
      newBenefits[index] = value;
      return { ...prev, benefits: newBenefits };
    });
  };

  const handleBenefitRemove = (index: number) => {
    setFormValues(prev => ({
      ...prev,
      benefits: prev.benefits.filter((_, i) => i !== index)
    }));
  };

  const handleBenefitMoveUp = (index: number) => {
    if (index === 0) return;
    setFormValues(prev => {
      const list = [...prev.benefits];
      [list[index - 1], list[index]] = [list[index], list[index - 1]];
      return { ...prev, benefits: list };
    });
  };

  const handleBenefitMoveDown = (index: number) => {
    if (index === formValues.benefits.length - 1) return;
    setFormValues(prev => {
      const list = [...prev.benefits];
      [list[index], list[index + 1]] = [list[index + 1], list[index]];
      return { ...prev, benefits: list };
    });
  };

  const handleGenerateSlug = async () => {
    if (!formValues.title) return;
    try {
      const data = await generateServiceSlug({ service_title: formValues.title });
      handleFormFieldChange('slug', data.service_slug);
    } catch (e) {}
  };

  const handleSave = async () => {
    if (!formValues.title || !formValues.slug) {
      toast.error('Title and Slug are required');
      return;
    }
    
    setIsSaving(true);
    try {
      const payload = {
        service_title: formValues.title,
        service_slug: formValues.slug,
        service_description: formValues.description,
        service_iconUrl: formValues.iconUrl || null,
        service_imageUrl: formValues.imageUrl || null,
        service_benefitsJson: formValues.benefits.length ? { items: formValues.benefits } : null,
        service_displayOrder: formValues.displayOrder,
        service_status: formValues.status,
      };

      if (isEditing) {
        await updateService({ ...payload, service_id: routeParams.serviceId });
        toast.success('Service updated successfully');
        fetchList();
      } else {
        await createService(payload);
        toast.success('Service created successfully');
        fetchList();
        ServiceManagement.navigateToDefault(router);
        setFormValues(INITIAL_FORM);
      }
    } catch (error) {
    } finally {
      setIsSaving(false);
    }
  };

  const handleRevert = () => {
    if (isEditing) {
      fetchDetail(routeParams.serviceId);
    } else {
      setFormValues(INITIAL_FORM);
    }
  };

  const confirmDelete = async () => {
    if (!deletingId) return;
    setIsActionLoading(true);
    try {
      await deleteService({ service_id: deletingId });
      toast.success('Service deleted successfully');
      if (deletingId === routeParams.serviceId) {
        ServiceManagement.navigateToDefault(router);
      }
      fetchList();
    } catch (error) {
    } finally {
      setIsActionLoading(false);
      setDeletingId(null);
    }
  };

  const handleDuplicate = async (id: string) => {
    setIsActionLoading(true);
    try {
      await duplicateService({ service_id: id });
      toast.success('Service duplicated successfully');
      fetchList();
    } catch (error) {
    } finally {
      setIsActionLoading(false);
    }
  };

  return {
    state: {
      services,
      totalItems,
      page,
      pageSize,
      isListLoading,
      searchKeyword,
      formValues,
      isFormLoading,
      isSaving,
      deletingId,
      isActionLoading,
      totalPages,
      isEditing,
      routeStatus: routeParams.status
    },
    handlers: {
      setSearchKeyword,
      handleSearchSubmit,
      handleFilterChange,
      handlePageChange,
      handleFormFieldChange,
      handleBenefitAdd,
      handleBenefitChange,
      handleBenefitRemove,
      handleBenefitMoveUp,
      handleBenefitMoveDown,
      handleGenerateSlug,
      handleSave,
      handleRevert,
      confirmDelete,
      cancelDelete: () => setDeletingId(null),
      triggerDelete: (id: string) => setDeletingId(id),
      handleDuplicate,
      navigateToCreate: () => ServiceManagement.navigateToDefault(router),
      navigateToEdit: (id: string) => ServiceManagement.navigateToEdit(router, { serviceId: id })
    }
  };
};
