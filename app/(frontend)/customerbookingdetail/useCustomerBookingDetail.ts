'use client'

import { useState, useEffect, useCallback, useMemo } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { toast } from 'sonner'

// Route Params Function Note
import { CustomerBookingDetail } from '@/frontend/route-params'

// Actions & Types
import {
  getCustomerBookingDetail,
  cancelCustomerBooking
} from '@/frontend/actions/CustomerBookingDetail'
import type {
  CustomerBookingDetailData,
  BookingStatus,
  BookingRateType,
  TransmissionType,
  FuelType
} from '@/frontend/actions/CustomerBookingDetail'

// ===== Enums Mapping (Internal) =====
const STATUS_LABELS: Record<BookingStatus, string> = {
  PENDING: 'Pending',
  CONFIRMED: 'Confirmed',
  ACTIVE: 'Active',
  COMPLETED: 'Completed',
  CANCELLED: 'Cancelled'
}

const RATE_TYPE_LABELS: Record<BookingRateType, string> = {
  DAILY: 'Daily',
  WEEKLY: 'Weekly',
  MONTHLY: 'Monthly'
}

const TRANSMISSION_LABELS: Record<TransmissionType, string> = {
  MANUAL: 'Manual',
  AUTOMATIC: 'Automatic'
}

const FUEL_TYPE_LABELS: Record<FuelType, string> = {
  PETROL: 'Petrol',
  DIESEL: 'Diesel',
  HYBRID: 'Hybrid',
  ELECTRIC: 'Electric'
}

export interface CustomerBookingDetailState {
  /** 加载状态 */
  loading: boolean
  /** 预订详情数据 */
  data: CustomerBookingDetailData | null
  /** 取消确认弹窗开关 */
  isCancelDialogOpen: boolean
  /** 取消操作处理中状态 */
  isCancelling: boolean
  /** 格式化后的日期和标签 */
  formattedDates: {
    pickupDate: string
    dropoffDate: string
    rateTypeLabel: string
    statusLabel: string
  } | null
  /** 是否允许取消 */
  canCancel: boolean
  /** 变速箱类型枚举映射 */
  TRANSMISSION_LABELS: Record<TransmissionType, string>
  /** 燃料类型枚举映射 */
  FUEL_TYPE_LABELS: Record<FuelType, string>
}

export interface CustomerBookingDetailHandlers {
  /** 确认取消预订 */
  handleConfirmCancel: () => Promise<void>
  /** 设置取消弹窗显示状态 */
  setIsCancelDialogOpen: (open: boolean) => void
}

export function useCustomerBookingDetail(): {
  state: CustomerBookingDetailState
  handlers: CustomerBookingDetailHandlers
} {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { bookingId } = CustomerBookingDetail.getParams(searchParams)

  // ===== State =====
  const [loading, setLoading] = useState(true)
  const [data, setData] = useState<CustomerBookingDetailData | null>(null)
  
  // Cancellation States
  const [isCancelDialogOpen, setIsCancelDialogOpen] = useState(false)
  const [isCancelling, setIsCancelling] = useState(false)

  // ===== Handlers & Data Fetching =====
  const fetchBookingDetail = useCallback(async () => {
    if (!bookingId) {
      setLoading(false)
      return
    }
    
    try {
      setLoading(true)
      const result = await getCustomerBookingDetail({ booking_id: bookingId })
      setData(result.detail)
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to load booking details')
    } finally {
      setLoading(false)
    }
  }, [bookingId])

  useEffect(() => {
    fetchBookingDetail()
  }, [fetchBookingDetail])

  const handleConfirmCancel = async () => {
    if (!bookingId) return

    try {
      setIsCancelling(true)
      await cancelCustomerBooking({ booking_id: bookingId })
      toast.success('Booking has been successfully cancelled')
      setIsCancelDialogOpen(false)
      // Refetch data to reflect updated status
      await fetchBookingDetail()
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to cancel booking')
    } finally {
      setIsCancelling(false)
    }
  }

  // ===== Derived Memos =====
  const formattedDates = useMemo(() => {
    if (!data) return null;
    return {
      pickupDate: new Date(data.pickup_date).toLocaleString('en-US', {
        year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit'
      }),
      dropoffDate: new Date(data.dropoff_date).toLocaleString('en-US', {
        year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit'
      }),
      rateTypeLabel: RATE_TYPE_LABELS[data.booking_rate_type],
      statusLabel: STATUS_LABELS[data.booking_status]
    }
  }, [
    data?.pickup_date, 
    data?.dropoff_date, 
    data?.booking_rate_type, 
    data?.booking_status
  ])

  const canCancel = useMemo(() => {
    if (!data) return false
    return data.booking_status === 'PENDING' || data.booking_status === 'CONFIRMED'
  }, [data?.booking_status])

  return {
    state: {
      loading,
      data,
      isCancelDialogOpen,
      isCancelling,
      formattedDates,
      canCancel,
      TRANSMISSION_LABELS,
      FUEL_TYPE_LABELS
    },
    handlers: {
      handleConfirmCancel,
      setIsCancelDialogOpen
    }
  }
}
