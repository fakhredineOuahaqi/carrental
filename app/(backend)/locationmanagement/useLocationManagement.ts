'use client'
import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { LocationManagement } from '@/backend/route-params';
import type { 
  LocationItem, 
  LocationStatus, 
  GetLocationListInput, 
  SaveLocationInput 
} from '@/backend/actions/LocationManagement';
import { 
  getLocationList, 
  getLocationById, 
  saveLocation, 
  deleteLocation 
} from '@/backend/actions/LocationManagement';
import { toast } from "sonner";

// Inner Types
type FormState = {
  location_name: string;
  location_cityName: string;
  location_address: string;
  location_isAirport: boolean;
  location_airportName: string;
  location_airportCode: string;
  location_status: LocationStatus;
  location_imageUrl: string;
  location_description: string;
  location_shortNote: string;
};

const DEFAULT_FORM_STATE: FormState = {
  location_name: '',
  location_cityName: '',
  location_address: '',
  location_isAirport: false,
  location_airportName: '',
  location_airportCode: '',
  location_status: 'ACTIVE',
  location_imageUrl: '',
  location_description: '',
  location_shortNote: '',
};

const STATUS_LABELS: Record<LocationStatus, string> = {
  ACTIVE: 'Active',
  INACTIVE: 'Inactive',
};

export interface LocationManagementState {
  /** 地点列表数据 */
  locations: LocationItem[];
  /** 总条数 */
  totalCount: number;
  /** 列表加载状态 */
  isLoadingList: boolean;
  /** 当前页码 */
  page: number;
  /** 每页条数 */
  pageSize: number;
  /** 本地搜索框输入内容 */
  localSearchInput: string;
  /** 状态过滤参数 */
  statusParam: LocationStatus | '';
  /** 侧边栏是否打开 */
  isDrawerOpen: boolean;
  /** 侧边栏模式：新增或编辑 */
  drawerMode: 'ADD' | 'EDIT';
  /** 表单数据 */
  formData: FormState;
  /** 详情加载状态 */
  isLoadingDetail: boolean;
  /** 保存中状态 */
  isSaving: boolean;
  /** 待删除的对象 */
  deleteTarget: LocationItem | null;
  /** 删除中状态 */
  isDeleting: boolean;
  /** 总页数 */
  totalPages: number;
  /** 状态枚举标签映射 */
  statusLabels: Record<LocationStatus, string>;
}

export interface LocationManagementHandlers {
  /** 处理搜索输入变化 */
  handleSearchInputChange: (val: string) => void;
  /** 处理中文输入法结束 */
  handleCompositionEnd: () => void;
  /** 处理中文输入法开始 */
  handleCompositionStart: () => void;
  /** 处理状态筛选变化 */
  handleStatusFilterChange: (val: string) => void;
  /** 处理页码切换 */
  handlePageChange: (newPage: number) => void;
  /** 点击新增按钮 */
  handleAddClick: () => void;
  /** 点击编辑按钮 */
  handleEditClick: (id: string) => void;
  /** 侧边栏显示隐藏回调 */
  handleDrawerOpenChange: (open: boolean) => void;
  /** 表单字段变更 */
  handleFormChange: <K extends keyof FormState>(field: K, value: FormState[K]) => void;
  /** 提交保存表单 */
  handleSave: () => Promise<void>;
  /** 点击删除按钮 */
  handleDeleteClick: (item: LocationItem) => void;
  /** 确认删除操作 */
  confirmDelete: () => Promise<void>;
  /** 关闭删除弹窗 */
  closeDeleteDialog: () => void;
}

export const useLocationManagement = (): { state: LocationManagementState, handlers: LocationManagementHandlers } => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const params = LocationManagement.getParams(searchParams);
  
  const locationIdParam = params.locationId;
  const statusParam = (params.status as LocationStatus | '') || '';

  // List State
  const [locations, setLocations] = useState<LocationItem[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [isLoadingList, setIsLoadingList] = useState(false);
  
  // Pagination State
  const [page, setPage] = useState(1);
  const pageSize = 20;

  // Search State
  const isComposingRef = useRef(false);
  const [localSearchInput, setLocalSearchInput] = useState('');
  const [appliedKeyword, setAppliedKeyword] = useState('');

  // Drawer State
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [drawerMode, setDrawerMode] = useState<'ADD' | 'EDIT'>('ADD');
  const [formData, setFormData] = useState<FormState>(DEFAULT_FORM_STATE);
  const [isLoadingDetail, setIsLoadingDetail] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // Delete Dialog State
  const [deleteTarget, setDeleteTarget] = useState<LocationItem | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Data Fetcher
  const fetchLocations = useCallback(async () => {
    setIsLoadingList(true);
    try {
      const payload: GetLocationListInput = {
        page,
        pageSize,
        keyword: appliedKeyword,
      };
      if (statusParam === 'ACTIVE' || statusParam === 'INACTIVE') {
        payload.status = statusParam;
      }
      
      const res = await getLocationList(payload);
      setLocations(res.list);
      setTotalCount(res.total);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to fetch locations');
    } finally {
      setIsLoadingList(false);
    }
  }, [page, pageSize, appliedKeyword, statusParam]);

  useEffect(() => {
    fetchLocations();
  }, [fetchLocations]);

  const loadLocationDetail = async (id: string) => {
    setIsLoadingDetail(true);
    try {
      const data = await getLocationById(id);
      setFormData({
        location_name: data.location_name,
        location_cityName: data.location_cityName,
        location_address: data.location_address || '',
        location_isAirport: data.location_isAirport,
        location_airportName: data.location_airportName || '',
        location_airportCode: data.location_airportCode || '',
        location_status: data.location_status,
        location_imageUrl: data.location_imageUrl || '',
        location_description: data.location_description || '',
        location_shortNote: data.location_shortNote || '',
      });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to load details');
      LocationManagement.navigateToDefault(router);
    } finally {
      setIsLoadingDetail(false);
    }
  };

  useEffect(() => {
    if (locationIdParam) {
      setDrawerMode('EDIT');
      setIsDrawerOpen(true);
      loadLocationDetail(locationIdParam);
    } else if (drawerMode === 'EDIT' && isDrawerOpen) {
      setIsDrawerOpen(false);
      setFormData(DEFAULT_FORM_STATE);
    }
  }, [locationIdParam]);

  // Handlers Implementation
  const handleSearchInputChange = (val: string) => {
    setLocalSearchInput(val);
    if (!isComposingRef.current) {
      setAppliedKeyword(val);
      setPage(1);
    }
  };

  const handleCompositionEnd = () => {
    isComposingRef.current = false;
    setAppliedKeyword(localSearchInput);
    setPage(1);
  };

  const handleCompositionStart = () => {
    isComposingRef.current = true;
  };

  const handleStatusFilterChange = (val: string) => {
    const newStatus = val === 'ALL' ? '' : val;
    LocationManagement.navigateToByStatus(router, { status: newStatus });
    setPage(1);
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  const handleAddClick = () => {
    LocationManagement.navigateToDefault(router);
    setDrawerMode('ADD');
    setFormData(DEFAULT_FORM_STATE);
    setIsDrawerOpen(true);
  };

  const handleEditClick = (id: string) => {
    LocationManagement.navigateToEdit(router, { locationId: id });
  };

  const handleDrawerOpenChange = (open: boolean) => {
    if (!open) {
      setIsDrawerOpen(false);
      if (locationIdParam) {
        LocationManagement.navigateToDefault(router);
      }
    }
  };

  const handleFormChange = <K extends keyof FormState>(field: K, value: FormState[K]) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    if (!formData.location_name.trim() || !formData.location_cityName.trim()) {
      toast.error('Name and City Name are required.');
      return;
    }
    if (formData.location_isAirport && (!formData.location_airportName.trim() || !formData.location_airportCode.trim())) {
      toast.error('Airport Name and Code are required for airport locations.');
      return;
    }

    setIsSaving(true);
    try {
      const payload: SaveLocationInput = {
        location_id: drawerMode === 'EDIT' ? locationIdParam : undefined,
        location_name: formData.location_name,
        location_cityName: formData.location_cityName,
        location_address: formData.location_address || null,
        location_isAirport: formData.location_isAirport,
        location_airportName: formData.location_airportName || null,
        location_airportCode: formData.location_airportCode || null,
        location_status: formData.location_status,
        location_imageUrl: formData.location_imageUrl || null,
        location_description: formData.location_description || null,
        location_shortNote: formData.location_shortNote || null,
      };
      
      await saveLocation(payload);
      toast.success(drawerMode === 'ADD' ? 'Location added successfully' : 'Location updated successfully');
      handleDrawerOpenChange(false);
      fetchLocations();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to save location');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteClick = (item: LocationItem) => {
    setDeleteTarget(item);
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    try {
      await deleteLocation({ location_id: deleteTarget.location_id });
      toast.success('Location deleted successfully');
      setDeleteTarget(null);
      fetchLocations();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to delete location');
    } finally {
      setIsDeleting(false);
    }
  };

  const closeDeleteDialog = () => {
    setDeleteTarget(null);
  };

  const totalPages = useMemo(() => Math.ceil(totalCount / pageSize), [totalCount, pageSize]);

  return {
    state: {
      locations,
      totalCount,
      isLoadingList,
      page,
      pageSize,
      localSearchInput,
      statusParam,
      isDrawerOpen,
      drawerMode,
      formData,
      isLoadingDetail,
      isSaving,
      deleteTarget,
      isDeleting,
      totalPages,
      statusLabels: STATUS_LABELS
    },
    handlers: {
      handleSearchInputChange,
      handleCompositionEnd,
      handleCompositionStart,
      handleStatusFilterChange,
      handlePageChange,
      handleAddClick,
      handleEditClick,
      handleDrawerOpenChange,
      handleFormChange,
      handleSave,
      handleDeleteClick,
      confirmDelete,
      closeDeleteDialog
    }
  };
};
