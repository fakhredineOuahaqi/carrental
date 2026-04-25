'use client'
import { useState, useEffect, useCallback, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import { BookingDetail } from '@/backend/route-params';
import type { BookingDetailData, BookingStatus, RateType, TransmissionType, FuelType } from '@/backend/actions/BookingDetail';
import { getBookingDetail, updateBookingStatus, updateAdminNotes } from '@/backend/actions/BookingDetail';
import { toast } from "sonner";

// ===== 枚举映射 (内部常量) =====
const STATUS_LABELS: Record<BookingStatus, string> = {
  PENDING: 'Pending',
  CONFIRMED: 'Confirmed',
  ACTIVE: 'Active',
  COMPLETED: 'Completed',
  CANCELLED: 'Cancelled',
};

const RATE_LABELS: Record<RateType, string> = {
  DAILY: 'Daily Rate',
  WEEKLY: 'Weekly Rate',
  MONTHLY: 'Monthly Rate',
};

const TRANSMISSION_LABELS: Record<TransmissionType, string> = {
  MANUAL: 'Manual',
  AUTOMATIC: 'Automatic',
};

const FUEL_LABELS: Record<FuelType, string> = {
  PETROL: 'Petrol',
  DIESEL: 'Diesel',
  HYBRID: 'Hybrid',
  ELECTRIC: 'Electric',
};

export interface BookingDetailState {
  /** 是否正在加载初始数据 */
  loading: boolean;
  /** 是否正在执行更新操作 */
  updating: boolean;
  /** 预订详情数据 */
  detail: BookingDetailData | null;
  /** 管理员内部备注文本 */
  adminNotes: string;
  /** 当前状态下允许流转的下一个状态列表 */
  availableTransitions: BookingStatus[];
  /** 订单是否已锁定（完成或取消） */
  isLocked: boolean;
  /** 格式化后的取车时间字符串 */
  formattedPickupDate: string;
  /** 格式化后的还车时间字符串 */
  formattedReturnDate: string;
  /** 枚举文本映射表 */
  labels: {
    STATUS_LABELS: typeof STATUS_LABELS;
    RATE_LABELS: typeof RATE_LABELS;
    TRANSMISSION_LABELS: typeof TRANSMISSION_LABELS;
    FUEL_LABELS: typeof FUEL_LABELS;
  };
}

export interface BookingDetailHandlers {
  /** 处理订单状态变更 */
  handleStatusChange: (newStatus: BookingStatus) => Promise<void>;
  /** 保存管理员备注 */
  handleNotesSave: () => Promise<void>;
  /** 备注输入框变更回调 */
  handleNotesChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
}

export const useBookingDetail = (): { state: BookingDetailState, handlers: BookingDetailHandlers } => {
  const searchParams = useSearchParams();
  const { bookingId } = BookingDetail.getParams(searchParams);

  // ===== State =====
  const [loading, setLoading] = useState<boolean>(true);
  const [updating, setUpdating] = useState<boolean>(false);
  const [detail, setDetail] = useState<BookingDetailData | null>(null);
  const [adminNotes, setAdminNotes] = useState<string>('');

  // ===== Derived State =====
  const availableTransitions = useMemo(() => {
    if (!detail) return [];
    const status = detail.booking_status;
    if (status === 'PENDING') return ['CONFIRMED', 'CANCELLED'] as BookingStatus[];
    if (status === 'CONFIRMED') return ['ACTIVE', 'CANCELLED'] as BookingStatus[];
    if (status === 'ACTIVE') return ['COMPLETED', 'CANCELLED'] as BookingStatus[];
    return [];
  }, [detail?.booking_status]);

  const isLocked = useMemo(() => {
    if (!detail) return false;
    return detail.booking_status === 'COMPLETED' || detail.booking_status === 'CANCELLED';
  }, [detail?.booking_status]);

  const formattedPickupDate = useMemo(() => {
    if (!detail?.pickup_date) return '';
    return new Date(detail.pickup_date).toLocaleString('en-US', {
      year: 'numeric', month: 'short', day: 'numeric',
      hour: '2-digit', minute: '2-digit'
    });
  }, [detail?.pickup_date]);

  const formattedReturnDate = useMemo(() => {
    if (!detail?.return_date) return '';
    return new Date(detail.return_date).toLocaleString('en-US', {
      year: 'numeric', month: 'short', day: 'numeric',
      hour: '2-digit', minute: '2-digit'
    });
  }, [detail?.return_date]);

  // ===== Actions =====
  const loadData = useCallback(async () => {
    if (!bookingId) return;
    try {
      setLoading(true);
      const data = await getBookingDetail({ booking_id: bookingId });
      setDetail(data.detail);
      setAdminNotes(data.detail.admin_notes || '');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to load booking details');
    } finally {
      setLoading(false);
    }
  }, [bookingId]);

  const handleStatusChange = async (newStatus: BookingStatus) => {
    try {
      setUpdating(true);
      await updateBookingStatus({ booking_id: bookingId, booking_status: newStatus });
      toast.success('Status updated successfully');
      await loadData();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to update status');
    } finally {
      setUpdating(false);
    }
  };

  const handleNotesSave = async () => {
    try {
      setUpdating(true);
      await updateAdminNotes({ booking_id: bookingId, admin_notes: adminNotes });
      toast.success('Notes saved successfully');
      await loadData();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to save notes');
    } finally {
      setUpdating(false);
    }
  };

  const handleNotesChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setAdminNotes(e.target.value);
  };

  // ===== Effects =====
  useEffect(() => {
    loadData();
  }, [loadData]);

  const state: BookingDetailState = {
    loading,
    updating,
    detail,
    adminNotes,
    availableTransitions,
    isLocked,
    formattedPickupDate,
    formattedReturnDate,
    labels: {
      STATUS_LABELS,
      RATE_LABELS,
      TRANSMISSION_LABELS,
      FUEL_LABELS,
    }
  };

  const handlers: BookingDetailHandlers = {
    handleStatusChange,
    handleNotesSave,
    handleNotesChange,
  };

  return { state, handlers };
};
