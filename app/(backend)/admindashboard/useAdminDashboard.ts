'use client'

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from "sonner";

import {
  BookingDetail,
  ContactInquiryManagement,
  CarManagement,
  BookingManagement,
  CustomerManagement
} from '@/backend/route-params';

import type {
  DashboardKpis,
  DashboardBookingItem,
  DashboardInquiryItem,
  DashboardBookingStatus
} from '@/backend/actions/AdminDashboard';
import {
  getAdminDashboardKpis,
  getAdminRecentBookings,
  getAdminUnreadInquiries,
  exportAdminDashboardReport
} from '@/backend/actions/AdminDashboard';

// Inner Function: 格式化欧元
function formatEUR(value: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'EUR',
  }).format(value);
}

// Inner Function: 格式化日期
function formatDateSafe(isoString: string) {
  if (!isoString) return '';
  return isoString.replace('T', ' ').substring(0, 16);
}

// 状态枚举映射
const STATUS_LABELS: Record<DashboardBookingStatus, string> = {
  PENDING: 'Pending',
  CONFIRMED: 'Confirmed',
  ACTIVE: 'Active',
  COMPLETED: 'Completed',
  CANCELLED: 'Cancelled',
};

export interface AdminDashboardState {
  /** 是否正在加载初始数据 */
  loading: boolean;
  /** 是否正在导出报告 */
  exporting: boolean;
  /** KPI 数据指标 */
  kpis: DashboardKpis | null;
  /** 最近的预订列表 */
  recentBookings: DashboardBookingItem[];
  /** 未读询盘列表 */
  unreadInquiries: DashboardInquiryItem[];
  /** 未读询盘总数 */
  unreadCount: number;
  /** 当前日期字符串（用于页头显示） */
  currentDateString: string;
  /** 预订状态标签映射 */
  statusLabels: Record<DashboardBookingStatus, string>;
}

export interface AdminDashboardHandlers {
  /** 加载或刷新仪表盘数据 */
  loadDashboardData: () => Promise<void>;
  /** 导出仪表盘 JSON 报告 */
  handleExportReport: () => Promise<void>;
  /** 跳转至已完成订单（收入详情） */
  navToRevenueDetails: () => void;
  /** 跳转至进行中的租赁 */
  navToActiveRentals: () => void;
  /** 跳转至所有预订列表 */
  navToAllBookings: () => void;
  /** 跳转至车队状态管理 */
  navToFleetStatus: () => void;
  /** 跳转至客户管理 */
  navToCustomers: () => void;
  /** 跳转至预订详情页 */
  navToBookingDetail: (id: string) => void;
  /** 跳转至所有未读询盘 */
  navToAllUnreadInquiries: () => void;
  /** 跳转至询盘详情页 */
  navToInquiryDetail: (id: string) => void;
  /** 跳转至待处理预订列表 */
  navToPendingBookings: () => void;
  /** 格式化欧元显示 */
  formatEUR: (value: number) => string;
  /** 安全格式化日期 */
  formatDateSafe: (isoString: string) => string;
}

export const useAdminDashboard = (): { state: AdminDashboardState; handlers: AdminDashboardHandlers } => {
  const router = useRouter();

  // ===== State =====
  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState(false);
  const [kpis, setKpis] = useState<DashboardKpis | null>(null);
  const [recentBookings, setRecentBookings] = useState<DashboardBookingItem[]>([]);
  const [unreadInquiries, setUnreadInquiries] = useState<DashboardInquiryItem[]>([]);
  const [unreadCount, setUnreadCount] = useState<number>(0);
  const [currentDateString, setCurrentDateString] = useState<string>('');

  // ===== Effects =====
  useEffect(() => {
    setCurrentDateString(new Date().toDateString());
  }, []);

  const loadDashboardData = useCallback(async () => {
    setLoading(true);
    try {
      const [kpiData, bookingsData, inquiriesData] = await Promise.all([
        getAdminDashboardKpis(),
        getAdminRecentBookings({ limit: 10 }),
        getAdminUnreadInquiries({ limit: 5 })
      ]);

      setKpis(kpiData.kpis);
      setRecentBookings(bookingsData.list);
      setUnreadInquiries(inquiriesData.list);
      setUnreadCount(inquiriesData.total_unread);
    } catch (error: any) {
      toast.error(error.message || 'Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDashboardData();
  }, [loadDashboardData]);

  // ===== Handlers =====
  const handleExportReport = async () => {
    if (exporting) return;
    setExporting(true);
    toast.info('Generating report...');
    try {
      const reportData = await exportAdminDashboardReport();
      const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `moro-ride-dashboard-report-${reportData.generated_at.split('T')[0]}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      toast.success('Report exported successfully');
    } catch (error: any) {
      toast.error(error.message || 'Failed to export report');
    } finally {
      setExporting(false);
    }
  };

  const state: AdminDashboardState = {
    loading,
    exporting,
    kpis,
    recentBookings,
    unreadInquiries,
    unreadCount,
    currentDateString,
    statusLabels: STATUS_LABELS
  };

  const handlers: AdminDashboardHandlers = {
    loadDashboardData,
    handleExportReport,
    navToRevenueDetails: () => BookingManagement.navigateToByStatus(router, { status: 'COMPLETED' }),
    navToActiveRentals: () => BookingManagement.navigateToByStatus(router, { status: 'ACTIVE' }),
    navToAllBookings: () => BookingManagement.navigateToDefault(router),
    navToFleetStatus: () => CarManagement.navigateToDefault(router),
    navToCustomers: () => CustomerManagement.navigateToDefault(router),
    navToBookingDetail: (id: string) => BookingDetail.navigateToDetail(router, { bookingId: id }),
    navToAllUnreadInquiries: () => ContactInquiryManagement.navigateToByStatus(router, { status: 'UNREAD' }),
    navToInquiryDetail: (id: string) => ContactInquiryManagement.navigateToDetail(router, { inquiryId: id }),
    navToPendingBookings: () => BookingManagement.navigateToByStatus(router, { status: 'PENDING' }),
    formatEUR,
    formatDateSafe
  };

  return { state, handlers };
};
