'use client'

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { CarManagement } from '@/backend/route-params';
import { toast } from "sonner";
import { upload_image_file } from '@/tools/tools';

import type {
  CarStatus,
  TransmissionType,
  FuelType,
  CategoryOption,
  CarListItem,
  CarFormInput,
  UpdateCarInput,
  AmenitiesJson,
  CarGalleryItem
} from '@/backend/actions/CarManagement';

import {
  getCarCategoryOptions,
  getCarList,
  getCarDetail,
  createCar,
  updateCar,
  deleteCar
} from '@/backend/actions/CarManagement';

// ===== 枚举映射 =====
export const STATUS_LABELS: Record<CarStatus, string> = {
  AVAILABLE: 'Available',
  UNAVAILABLE: 'Unavailable',
  MAINTENANCE: 'Maintenance'
};

export const TRANSMISSION_LABELS: Record<TransmissionType, string> = {
  MANUAL: 'Manual',
  AUTOMATIC: 'Automatic'
};

export const FUEL_LABELS: Record<FuelType, string> = {
  PETROL: 'Petrol',
  DIESEL: 'Diesel',
  HYBRID: 'Hybrid',
  ELECTRIC: 'Electric'
};

const INITIAL_FORM_STATE: CarFormInput = {
  categoryId: '',
  modelName: '',
  slug: '',
  shortDescription: '',
  description: '',
  primaryImageUrl: '',
  year: null,
  color: '',
  engine: '',
  transmission: 'MANUAL',
  fuelType: 'PETROL',
  seats: 4,
  doors: 4,
  luggage: 2,
  dailyRate: 0,
  weeklyRate: null,
  monthlyRate: null,
  depositAmount: 0,
  minimumAge: 21,
  mileagePolicyText: '',
  fuelPolicyText: '',
  insuranceNote: '',
  driverLicenseRequirement: '',
  amenitiesJson: { items: [] },
  featured: false,
  sortOrder: 0,
  status: 'AVAILABLE',
  gallery: []
};

export interface CarManagementState {
  /** 车辆列表数据 */
  list: CarListItem[];
  /** 总记录数 */
  total: number;
  /** 列表加载状态 */
  loading: boolean;
  /** 当前页码 */
  page: number;
  /** 每页条数 */
  pageSize: number;
  /** 分类选项 */
  categories: CategoryOption[];
  /** 搜索关键词（临时输入） */
  tempKeyword: string;
  /** 应用中的搜索关键词 */
  appliedKeyword: string;
  /** 是否处于创建模式 */
  isCreating: boolean;
  /** 表单详情加载状态 */
  formLoading: boolean;
  /** 保存提交状态 */
  saving: boolean;
  /** 表单数据 */
  formData: CarFormInput;
  /** 新增设施项输入 */
  newAmenity: string;
  /** 路由参数 */
  params: ReturnType<typeof CarManagement.getParams>;
  /** 表单是否处于打开状态 */
  isFormOpen: boolean;
}

export interface CarManagementHandlers {
  /** 触发搜索 */
  handleSearch: () => void;
  /** 重置所有筛选 */
  handleResetFilters: () => void;
  /** 删除车辆 */
  handleDelete: (id: string) => Promise<void>;
  /** 表单字段变更处理 */
  handleFormFieldChange: <K extends keyof CarFormInput>(field: K, value: CarFormInput[K]) => void;
  /** 关闭表单 */
  handleCloseForm: () => void;
  /** 保存表单数据 */
  handleSave: () => Promise<void>;
  /** 上传主图 */
  handlePrimaryImageUpload: (e: React.ChangeEvent<HTMLInputElement>) => Promise<void>;
  /** 上传相册图片 */
  handleGalleryUpload: (e: React.ChangeEvent<HTMLInputElement>) => Promise<void>;
  /** 移除相册图片 */
  removeGalleryImage: (index: number) => void;
  /** 更新相册图片替代文本 */
  updateGalleryAltText: (index: number, text: string) => void;
  /** 添加设施项 */
  addAmenity: () => void;
  /** 移除设施项 */
  removeAmenity: (itemToRemove: string) => void;
  /** 设置页码 */
  setPage: React.Dispatch<React.SetStateAction<number>>;
  /** 设置临时关键词 */
  setTempKeyword: React.Dispatch<React.SetStateAction<string>>;
  /** 设置新增设施输入 */
  setNewAmenity: React.Dispatch<React.SetStateAction<string>>;
  /** 设置创建模式状态 */
  setIsCreating: React.Dispatch<React.SetStateAction<boolean>>;
  /** 路由实例用于导航 */
  router: ReturnType<typeof useRouter>;
}

export const useCarManagement = (): { state: CarManagementState, handlers: CarManagementHandlers } => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const params = useMemo(() => CarManagement.getParams(searchParams), [searchParams]);

  const [list, setList] = useState<CarListItem[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const pageSize = 20;

  const [categories, setCategories] = useState<CategoryOption[]>([]);
  const [tempKeyword, setTempKeyword] = useState('');
  const [appliedKeyword, setAppliedKeyword] = useState('');

  const [isCreating, setIsCreating] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState<CarFormInput>(INITIAL_FORM_STATE);
  const [newAmenity, setNewAmenity] = useState('');

  const isFormOpen = useMemo(() => !!params.carId || isCreating, [params.carId, isCreating]);

  // Load categories on mount
  useEffect(() => {
    const loadCategories = async () => {
      try {
        const data = await getCarCategoryOptions();
        setCategories(data);
      } catch (error) {
        toast.error(error instanceof Error ? error.message : 'Failed to load categories');
      }
    };
    loadCategories();
  }, []);

  // Load list when filters change
  useEffect(() => {
    if (!isFormOpen) {
      loadList();
    }
  }, [params.categoryId, params.status, page, appliedKeyword, isFormOpen]);

  // Load detail when ID changes
  useEffect(() => {
    if (params.carId) {
      loadDetail(params.carId);
    } else if (isCreating) {
      setFormData(INITIAL_FORM_STATE);
    }
  }, [params.carId, isCreating]);

  const loadList = async () => {
    setLoading(true);
    try {
      const data = await getCarList({
        keyword: appliedKeyword,
        categoryId: params.categoryId || undefined,
        status: (params.status as CarStatus) || undefined,
        page,
        pageSize
      });
      setList(data.list);
      setTotal(data.total);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to load cars');
    } finally {
      setLoading(false);
    }
  };

  const loadDetail = async (id: string) => {
    setFormLoading(true);
    try {
      const data = await getCarDetail(id);
      setFormData({
        categoryId: data.categoryId,
        modelName: data.modelName,
        slug: data.slug,
        shortDescription: data.shortDescription,
        description: data.description,
        primaryImageUrl: data.primaryImageUrl,
        year: data.year,
        color: data.color,
        engine: data.engine,
        transmission: data.transmission,
        fuelType: data.fuelType,
        seats: data.seats,
        doors: data.doors,
        luggage: data.luggage,
        dailyRate: data.dailyRate,
        weeklyRate: data.weeklyRate,
        monthlyRate: data.monthlyRate,
        depositAmount: data.depositAmount,
        minimumAge: data.minimumAge,
        mileagePolicyText: data.mileagePolicyText,
        fuelPolicyText: data.fuelPolicyText,
        insuranceNote: data.insuranceNote,
        driverLicenseRequirement: data.driverLicenseRequirement,
        amenitiesJson: data.amenitiesJson || { items: [] },
        featured: data.featured,
        sortOrder: data.sortOrder,
        status: data.status,
        gallery: data.gallery
      });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to load details');
      handleCloseForm();
    } finally {
      setFormLoading(false);
    }
  };

  const handleSearch = () => {
    setPage(1);
    setAppliedKeyword(tempKeyword);
  };

  const handleResetFilters = () => {
    setTempKeyword('');
    setAppliedKeyword('');
    setPage(1);
    CarManagement.navigateToDefault(router);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this vehicle?')) return;
    try {
      await deleteCar({ id });
      toast.success('Vehicle deleted');
      loadList();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Deletion failed');
    }
  };

  const handleFormFieldChange = <K extends keyof CarFormInput>(field: K, value: CarFormInput[K]) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleCloseForm = () => {
    setIsCreating(false);
    CarManagement.navigateToDefault(router);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      if (params.carId) {
        const payload: UpdateCarInput = { ...formData, id: params.carId };
        await updateCar(payload);
        toast.success('Vehicle updated');
      } else {
        await createCar(formData);
        toast.success('Vehicle created');
      }
      handleCloseForm();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Save failed');
    } finally {
      setSaving(false);
    }
  };

  const handlePrimaryImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const url = await upload_image_file(file);
      handleFormFieldChange('primaryImageUrl', url);
    } catch (error) {
      toast.error('Upload failed');
    }
  };

  const handleGalleryUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const url = await upload_image_file(file);
      const newGallery = [...formData.gallery, { imageUrl: url, altText: '', sortOrder: formData.gallery.length }];
      handleFormFieldChange('gallery', newGallery);
    } catch (error) {
      toast.error('Upload failed');
    }
  };

  const removeGalleryImage = (index: number) => {
    const newGallery = formData.gallery.filter((_, i) => i !== index);
    handleFormFieldChange('gallery', newGallery);
  };

  const updateGalleryAltText = (index: number, text: string) => {
    const newGallery = [...formData.gallery];
    newGallery[index].altText = text;
    handleFormFieldChange('gallery', newGallery);
  };

  const addAmenity = () => {
    if (!newAmenity.trim()) return;
    const currentItems = formData.amenitiesJson?.items || [];
    if (!currentItems.includes(newAmenity.trim())) {
      handleFormFieldChange('amenitiesJson', { items: [...currentItems, newAmenity.trim()] });
    }
    setNewAmenity('');
  };

  const removeAmenity = (itemToRemove: string) => {
    const currentItems = formData.amenitiesJson?.items || [];
    handleFormFieldChange('amenitiesJson', { items: currentItems.filter(i => i !== itemToRemove) });
  };

  const state: CarManagementState = {
    list,
    total,
    loading,
    page,
    pageSize,
    categories,
    tempKeyword,
    appliedKeyword,
    isCreating,
    formLoading,
    saving,
    formData,
    newAmenity,
    params,
    isFormOpen
  };

  const handlers: CarManagementHandlers = {
    handleSearch,
    handleResetFilters,
    handleDelete,
    handleFormFieldChange,
    handleCloseForm,
    handleSave,
    handlePrimaryImageUpload,
    handleGalleryUpload,
    removeGalleryImage,
    updateGalleryAltText,
    addAmenity,
    removeAmenity,
    setPage,
    setTempKeyword,
    setNewAmenity,
    setIsCreating,
    router
  };

  return { state, handlers };
};
