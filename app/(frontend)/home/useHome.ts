'use client'

import { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { Fleet, FleetDetail, BlogDetail } from '@/frontend/route-params';
import { toast } from "sonner";
import { format } from "date-fns";

import type {
  TrustMetrics,
  LocationItem,
  ServiceItem,
  CarCategoryItem,
  FeaturedCarItem,
  TestimonialItem,
  BlogArticleItem
} from '@/frontend/actions/Home';
import {
  getTrustMetrics,
  getLocations,
  getServices,
  getCarCategories,
  getFeaturedCars,
  getTestimonials,
  getBlogArticles
} from '@/frontend/actions/Home';

// Export States
export interface HomeState {
  /** 是否正在加载页面数据 */
  loading: boolean;
  /** 信任指标数据（客户端数、车辆数等） */
  metrics: TrustMetrics | null;
  /** 服务地点列表 */
  locations: LocationItem[];
  /** 提供的服务项目列表 */
  services: ServiceItem[];
  /** 车辆分类列表 */
  categories: CarCategoryItem[];
  /** 推荐车辆原始列表 */
  cars: FeaturedCarItem[];
  /** 客户评价列表 */
  testimonials: TestimonialItem[];
  /** 博客文章列表 */
  articles: BlogArticleItem[];
  /** 是否为单程租赁 */
  isOneWay: boolean;
  /** 取车地点 ID */
  pickupLocationId: string;
  /** 还车地点 ID */
  dropoffLocationId: string;
  /** 取车日期 */
  pickupDate: Date | undefined;
  /** 还车日期 */
  returnDate: Date | undefined;
  /** 当前选中的车辆分类 ID */
  selectedCategoryId: string;
  /** 根据分类过滤后的车辆列表 */
  filteredCars: FeaturedCarItem[];
}

// Export Handlers
export interface HomeHandlers {
  /** 切换单程/往返租赁状态 */
  setIsOneWay: (value: boolean) => void;
  /** 设置取车地点 */
  setPickupLocationId: (value: string) => void;
  /** 设置还车地点 */
  setDropoffLocationId: (value: string) => void;
  /** 设置取车日期 */
  setPickupDate: (date: Date | undefined) => void;
  /** 设置还车日期 */
  setReturnDate: (date: Date | undefined) => void;
  /** 提交搜索表单 */
  handleSearchSubmit: () => void;
  /** 切换车辆分类过滤 */
  setSelectedCategoryId: (id: string) => void;
  /** 跳转至车队浏览页 */
  handleExploreFleet: () => void;
  /** 跳转至车辆详情页 */
  navigateToCarDetail: (slug: string) => void;
  /** 跳转至博客详情页 */
  navigateToBlogDetail: (slug: string) => void;
}

export function useHome(): {
  state: HomeState;
  handlers: HomeHandlers;
} {
  const router = useRouter();

  // ===== State - Data =====
  const [loading, setLoading] = useState(true);
  const [metrics, setMetrics] = useState<TrustMetrics | null>(null);
  const [locations, setLocations] = useState<LocationItem[]>([]);
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [categories, setCategories] = useState<CarCategoryItem[]>([]);
  const [cars, setCars] = useState<FeaturedCarItem[]>([]);
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>([]);
  const [articles, setArticles] = useState<BlogArticleItem[]>([]);

  // ===== State - Booking Form =====
  const [isOneWay, setIsOneWay] = useState(false);
  const [pickupLocationId, setPickupLocationId] = useState<string>('');
  const [dropoffLocationId, setDropoffLocationId] = useState<string>('');
  const [pickupDate, setPickupDate] = useState<Date | undefined>(undefined);
  const [returnDate, setReturnDate] = useState<Date | undefined>(undefined);

  // ===== State - Fleet Filters =====
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('all');

  // ===== Effects =====
  useEffect(() => {
    const fetchAllData = async () => {
      try {
        const [
          metricsRes,
          locationsRes,
          servicesRes,
          categoriesRes,
          carsRes,
          testimonialsRes,
          articlesRes
        ] = await Promise.all([
          getTrustMetrics(),
          getLocations(),
          getServices(),
          getCarCategories(),
          getFeaturedCars(),
          getTestimonials(),
          getBlogArticles()
        ]);

        setMetrics(metricsRes.metrics);
        setLocations(locationsRes.locations);
        setServices(servicesRes.services);
        setCategories(categoriesRes.categories);
        setCars(carsRes.cars);
        setTestimonials(testimonialsRes.testimonials);
        setArticles(articlesRes.articles);
      } catch (error) {
        toast.error("Failed to load page data. Please refresh.");
      } finally {
        setLoading(false);
      }
    };
    fetchAllData();
  }, []);

  useEffect(() => {
    if (!isOneWay) {
      setDropoffLocationId(pickupLocationId);
    }
  }, [isOneWay, pickupLocationId]);

  // ===== Computed =====
  const filteredCars = useMemo(() => {
    if (selectedCategoryId === 'all') return cars;
    return cars.filter(car => car.car_categoryId === selectedCategoryId);
  }, [cars, selectedCategoryId]);

  // ===== Handlers =====
  const handleSearchSubmit = () => {
    if (!pickupLocationId) {
      toast.error("Please select a pickup location.");
      return;
    }
    if (isOneWay && !dropoffLocationId) {
      toast.error("Please select a dropoff location.");
      return;
    }
    if (!pickupDate) {
      toast.error("Please select a pickup date.");
      return;
    }
    if (!returnDate) {
      toast.error("Please select a return date.");
      return;
    }
    if (returnDate <= pickupDate) {
      toast.error("Return date must be after the pickup date.");
      return;
    }

    const finalDropoffId = isOneWay ? dropoffLocationId : pickupLocationId;
    
    const formattedPickup = format(pickupDate, 'yyyy-MM-dd');
    const formattedReturn = format(returnDate, 'yyyy-MM-dd');

    Fleet.navigateWithFilters(router, {
      categoryId: '',
      pickupLocationId: pickupLocationId,
      dropoffLocationId: finalDropoffId,
      pickupDate: formattedPickup,
      returnDate: formattedReturn,
      transmission: '',
      fuelType: '',
      seats: '',
      minPrice: '',
      maxPrice: ''
    });
  };

  const handleExploreFleet = () => {
    Fleet.navigateToDefault(router);
  };

  const navigateToCarDetail = (slug: string) => {
    FleetDetail.navigateWithCarSlug(router, { carSlug: slug });
  };

  const navigateToBlogDetail = (slug: string) => {
    BlogDetail.navigateWithSlug(router, { slug: slug });
  };

  const state: HomeState = {
    loading,
    metrics,
    locations,
    services,
    categories,
    cars,
    testimonials,
    articles,
    isOneWay,
    pickupLocationId,
    dropoffLocationId,
    pickupDate,
    returnDate,
    selectedCategoryId,
    filteredCars
  };

  const handlers: HomeHandlers = {
    setIsOneWay,
    setPickupLocationId,
    setDropoffLocationId,
    setPickupDate,
    setReturnDate,
    handleSearchSubmit,
    setSelectedCategoryId,
    handleExploreFleet,
    navigateToCarDetail,
    navigateToBlogDetail
  };

  return { state, handlers };
}
