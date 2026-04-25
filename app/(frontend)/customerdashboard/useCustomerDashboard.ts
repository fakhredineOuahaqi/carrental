'use client'
import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { Fleet, CustomerBookingDetail } from '@/frontend/route-params';
import type { 
  BookingStatus, 
  RecentBookingItem, 
  GetDashboardStatsOutput 
} from '@/frontend/actions/CustomerDashboard';
import { 
  getDashboardStats, 
  getRecentBookings 
} from '@/frontend/actions/CustomerDashboard';
import { toast } from "sonner";

// ===== 常量定义 =====
const STATUS_LABELS: Record<BookingStatus, string> = {
  PENDING: 'Pending',
  CONFIRMED: 'Confirmed',
  ACTIVE: 'Active',
  COMPLETED: 'Completed',
  CANCELLED: 'Cancelled'
};

const PAGE_SIZE = 10;

export interface CustomerDashboardState {
  /** 仪表盘统计数据 */
  stats: GetDashboardStatsOutput | null;
  /** 统计数据加载状态 */
  statsLoading: boolean;
  /** 最近预订列表 */
  bookings: RecentBookingItem[];
  /** 预订总数 */
  totalBookings: number;
  /** 当前页码 */
  page: number;
  /** 预订列表加载状态 */
  bookingsLoading: boolean;
  /** 每页条数 */
  pageSize: number;
  /** 状态标签映射 */
  statusLabels: Record<BookingStatus, string>;
}

export interface CustomerDashboardHandlers {
  /** 跳转至车队浏览页 */
  handleBrowseFleet: () => void;
  /** 查看预订详情 */
  handleQuickView: (bookingId: string) => void;
  /** 上一页 */
  handlePrevPage: () => void;
  /** 下一页 */
  handleNextPage: () => void;
}

export const useCustomerDashboard = (): {
  state: CustomerDashboardState;
  handlers: CustomerDashboardHandlers;
} => {
  const router = useRouter();

  // ===== State =====
  const [stats, setStats] = useState<GetDashboardStatsOutput | null>(null);
  const [statsLoading, setStatsLoading] = useState<boolean>(true);

  const [bookings, setBookings] = useState<RecentBookingItem[]>([]);
  const [totalBookings, setTotalBookings] = useState<number>(0);
  const [page, setPage] = useState<number>(1);
  const [bookingsLoading, setBookingsLoading] = useState<boolean>(true);

  // ===== Handlers 内部实现 =====
  const loadStats = useCallback(async () => {
    try {
      setStatsLoading(true);
      const data = await getDashboardStats();
      setStats(data);
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message);
      }
    } finally {
      setStatsLoading(false);
    }
  }, []);

  const loadBookings = useCallback(async (currentPage: number) => {
    try {
      setBookingsLoading(true);
      const data = await getRecentBookings({ page: currentPage, page_size: PAGE_SIZE });
      setBookings(data.list);
      setTotalBookings(data.total);
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message);
      }
    } finally {
      setBookingsLoading(false);
    }
  }, []);

  // ===== 对外暴露的 Handlers =====
  const handleBrowseFleet = () => {
    Fleet.navigateToDefault(router);
  };

  const handleQuickView = (bookingId: string) => {
    CustomerBookingDetail.navigateWithBookingId(router, { bookingId });
  };

  const handlePrevPage = () => {
    if (page > 1) {
      setPage(prev => prev - 1);
    }
  };

  const handleNextPage = () => {
    if (page * PAGE_SIZE < totalBookings) {
      setPage(prev => prev + 1);
    }
  };

  // ===== Effects =====
  useEffect(() => {
    loadStats();
  }, [loadStats]);

  useEffect(() => {
    loadBookings(page);
  }, [page, loadBookings]);

  return {
    state: {
      stats,
      statsLoading,
      bookings,
      totalBookings,
      page,
      bookingsLoading,
      pageSize: PAGE_SIZE,
      statusLabels: STATUS_LABELS,
    },
    handlers: {
      handleBrowseFleet,
      handleQuickView,
      handlePrevPage,
      handleNextPage,
    },
  };
};
