'use client'

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Fleet, FleetDetail } from '@/frontend/route-params';
import type { 
  TransmissionType, 
  FuelType, 
  FleetFilterOptions, 
  FleetCarItem 
} from '@/frontend/actions/Fleet';
import { 
  getFleetPageFilters, 
  getFleetCars 
} from '@/frontend/actions/Fleet';
import { toast } from "sonner";

// ===== 常量与内部类型 =====
const PAGE_SIZE = 9;

type FormFields = {
  categoryId: string;
  pickupLocationId: string;
  dropoffLocationId: string;
  pickupDate: string;
  returnDate: string;
  transmission: string;
  fuelType: string;
  seats: string;
  minPrice: string;
  maxPrice: string;
};

const TRANSMISSION_LABELS: Record<TransmissionType, string> = {
  MANUAL: 'Manual',
  AUTOMATIC: 'Automatic'
};

const FUEL_LABELS: Record<FuelType, string> = {
  PETROL: 'Petrol',
  DIESEL: 'Diesel',
  HYBRID: 'Hybrid',
  ELECTRIC: 'Electric'
};

export interface FleetState {
  /** 筛选选项数据 */
  filterOptions: FleetFilterOptions | null;
  /** 筛选选项加载状态 */
  loadingFilters: boolean;
  /** 车辆列表数据 */
  carsList: FleetCarItem[];
  /** 车辆总数 */
  totalCars: number;
  /** 车辆列表加载状态 */
  loadingCars: boolean;
  /** 当前页码 */
  page: number;
  /** 本地表单状态 */
  localForm: FormFields;
  /** 已激活的过滤条件数量 */
  activeFiltersCount: number;
  /** 总页数 */
  totalPages: number;
  /** 变速箱类型枚举映射 */
  TRANSMISSION_LABELS: Record<TransmissionType, string>;
  /** 燃油类型枚举映射 */
  FUEL_LABELS: Record<FuelType, string>;
}

export interface FleetHandlers {
  /** 处理表单字段变更 */
  handleFormFieldChange: <K extends keyof FormFields>(field: K, value: FormFields[K]) => void;
  /** 执行搜索更新 */
  handleUpdateSearch: () => void;
  /** 处理分类页签切换 */
  handleCategoryTabChange: (newCategoryId: string) => void;
  /** 清除所有筛选条件 */
  handleClearFilters: () => void;
  /** 处理页码切换 */
  handlePageChange: (newPage: number) => void;
  /** 处理立即预订跳转 */
  handleBookNow: (carSlug: string) => void;
  /** 处理查看详情跳转 */
  handleViewDetails: (carSlug: string) => void;
}

export const useFleet = (): { state: FleetState, handlers: FleetHandlers } => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlParams = Fleet.getParams(searchParams);

  const {
    categoryId,
    pickupLocationId,
    dropoffLocationId,
    pickupDate,
    returnDate,
    transmission,
    fuelType,
    seats,
    minPrice,
    maxPrice
  } = urlParams;

  // ===== State =====
  const [filterOptions, setFilterOptions] = useState<FleetFilterOptions | null>(null);
  const [loadingFilters, setLoadingFilters] = useState<boolean>(true);
  
  const [carsList, setCarsList] = useState<FleetCarItem[]>([]);
  const [totalCars, setTotalCars] = useState<number>(0);
  const [loadingCars, setLoadingCars] = useState<boolean>(true);
  
  const [page, setPage] = useState<number>(1);

  const [localForm, setLocalForm] = useState<FormFields>({
    categoryId: '',
    pickupLocationId: '',
    dropoffLocationId: '',
    pickupDate: '',
    returnDate: '',
    transmission: '',
    fuelType: '',
    seats: '',
    minPrice: '',
    maxPrice: ''
  });

  // ===== Handlers =====
  const handleFormFieldChange = useCallback(<K extends keyof FormFields>(field: K, value: FormFields[K]) => {
    setLocalForm(prev => ({ ...prev, [field]: value }));
  }, []);

  const handleUpdateSearch = useCallback(() => {
    Fleet.navigateWithFilters(router, localForm);
  }, [router, localForm]);

  const handleCategoryTabChange = useCallback((newCategoryId: string) => {
    const nextForm = { ...localForm, categoryId: newCategoryId === 'all' ? '' : newCategoryId };
    setLocalForm(nextForm);
    Fleet.navigateWithFilters(router, nextForm);
  }, [router, localForm]);

  const handleClearFilters = useCallback(() => {
    setPage(1);
    Fleet.navigateToDefault(router);
  }, [router]);

  const handlePageChange = useCallback((newPage: number) => {
    setPage(newPage);
  }, []);

  const handleBookNow = useCallback((carSlug: string) => {
    FleetDetail.navigateWithBookingContext(router, {
      carSlug,
      pickupLocationId: localForm.pickupLocationId,
      dropoffLocationId: localForm.dropoffLocationId,
      pickupDate: localForm.pickupDate,
      returnDate: localForm.returnDate
    });
  }, [router, localForm]);

  const handleViewDetails = useCallback((carSlug: string) => {
    FleetDetail.navigateWithCarSlug(router, { carSlug });
  }, [router]);

  // ===== Effects =====
  useEffect(() => {
    let mounted = true;
    getFleetPageFilters()
      .then(data => {
        if (mounted) {
          setFilterOptions(data.filters);
          setLoadingFilters(false);
        }
      })
      .catch(err => {
        if (mounted) {
          toast.error(err.message);
          setLoadingFilters(false);
        }
      });
    return () => { mounted = false; };
  }, []);

  useEffect(() => {
    setLocalForm({
      categoryId,
      pickupLocationId,
      dropoffLocationId,
      pickupDate,
      returnDate,
      transmission,
      fuelType,
      seats,
      minPrice,
      maxPrice
    });
    setPage(1);
  }, [categoryId, pickupLocationId, dropoffLocationId, pickupDate, returnDate, transmission, fuelType, seats, minPrice, maxPrice]);

  useEffect(() => {
    let mounted = true;
    setLoadingCars(true);
    getFleetCars({
      categoryId: categoryId || undefined,
      pickupDate: pickupDate || undefined,
      returnDate: returnDate || undefined,
      transmission: (transmission || undefined) as TransmissionType | undefined,
      fuelType: (fuelType || undefined) as FuelType | undefined,
      seats: seats ? parseInt(seats, 10) : undefined,
      minPrice: minPrice ? parseFloat(minPrice) : undefined,
      maxPrice: maxPrice ? parseFloat(maxPrice) : undefined,
      page,
      page_size: PAGE_SIZE
    })
      .then(data => {
        if (mounted) {
          setCarsList(data.list);
          setTotalCars(data.total);
          setLoadingCars(false);
        }
      })
      .catch(err => {
        if (mounted) {
          toast.error(err.message);
          setLoadingCars(false);
        }
      });
    return () => { mounted = false; };
  }, [categoryId, pickupDate, returnDate, transmission, fuelType, seats, minPrice, maxPrice, page]);

  // ===== Derived Data =====
  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (transmission) count++;
    if (fuelType) count++;
    if (seats) count++;
    if (minPrice) count++;
    if (maxPrice) count++;
    return count;
  }, [transmission, fuelType, seats, minPrice, maxPrice]);

  const totalPages = Math.ceil(totalCars / PAGE_SIZE) || 1;

  const state: FleetState = {
    filterOptions,
    loadingFilters,
    carsList,
    totalCars,
    loadingCars,
    page,
    localForm,
    activeFiltersCount,
    totalPages,
    TRANSMISSION_LABELS,
    FUEL_LABELS
  };

  const handlers: FleetHandlers = {
    handleFormFieldChange,
    handleUpdateSearch,
    handleCategoryTabChange,
    handleClearFilters,
    handlePageChange,
    handleBookNow,
    handleViewDetails
  };

  return { state, handlers };
};
