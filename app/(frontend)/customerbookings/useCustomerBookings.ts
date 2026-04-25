'use client'
import { useState, useEffect, useCallback, useMemo } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { CustomerBookings, CustomerBookingDetail } from '@/frontend/route-params'
import type { CustomerBookingItem, CustomerBookingFilterStatus } from '@/frontend/actions/CustomerBookings'
import { getCustomerBookings } from '@/frontend/actions/CustomerBookings'
import { toast } from 'sonner'

const PAGE_SIZE = 10

const ALL_FILTER_KEYS: CustomerBookingFilterStatus[] = [
  'ALL',
  'PENDING',
  'CONFIRMED',
  'ACTIVE',
  'COMPLETED',
  'CANCELLED'
]

export interface CustomerBookingsState {
  /** 当前选中的状态过滤项 */
  activeStatus: CustomerBookingFilterStatus
  /** 预订列表数据 */
  list: CustomerBookingItem[]
  /** 列表总条数 */
  total: number
  /** 当前页码 */
  page: number
  /** 是否正在加载中 */
  loading: boolean
  /** 总页数 */
  totalPages: number
  /** 可用的过滤状态键名列表 */
  allFilterKeys: CustomerBookingFilterStatus[]
}

export interface CustomerBookingsHandlers {
  /** 切换状态标签页 */
  handleTabChange: (newStatus: string) => void
  /** 查看订单详情 */
  handleViewDetails: (bookingId: string) => void
  /** 上一页 */
  handlePrevPage: () => void
  /** 下一页 */
  handleNextPage: () => void
  /** 格式化显示日期 */
  formatDateForDisplay: (isoString: string) => string
}

export function useCustomerBookings(): {
  state: CustomerBookingsState
  handlers: CustomerBookingsHandlers
} {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { status: urlStatus } = CustomerBookings.getParams(searchParams)

  // ===== State =====
  const [list, setList] = useState<CustomerBookingItem[]>([])
  const [total, setTotal] = useState<number>(0)
  const [page, setPage] = useState<number>(1)
  const [loading, setLoading] = useState<boolean>(true)

  // Determine current active status from URL param
  const activeStatus = useMemo<CustomerBookingFilterStatus>(() => {
    const uppercaseStatus = (urlStatus || '').toUpperCase() as CustomerBookingFilterStatus
    return ALL_FILTER_KEYS.includes(uppercaseStatus) ? uppercaseStatus : 'ALL'
  }, [urlStatus])

  // Derived state
  const totalPages = useMemo(() => Math.max(1, Math.ceil(total / PAGE_SIZE)), [total])

  // ===== Handlers =====
  const loadData = useCallback(async (currentStatus: CustomerBookingFilterStatus, currentPage: number) => {
    setLoading(true)
    try {
      const data = await getCustomerBookings({
        status: currentStatus,
        page: currentPage,
        page_size: PAGE_SIZE
      })
      setList(data.list)
      setTotal(data.total)
    } catch (error: unknown) {
      const err = error as Error
      toast.error(err.message || 'Failed to fetch bookings')
    } finally {
      setLoading(false)
    }
  }, [])

  const handleTabChange = useCallback((newStatus: string) => {
    CustomerBookings.navigateWithStatus(router, { status: newStatus })
  }, [router])

  const handleViewDetails = useCallback((bookingId: string) => {
    CustomerBookingDetail.navigateWithBookingId(router, { bookingId })
  }, [router])

  const handlePrevPage = useCallback(() => {
    setPage(p => Math.max(1, p - 1))
  }, [])

  const handleNextPage = useCallback(() => {
    setPage(p => Math.min(totalPages, p + 1))
  }, [totalPages])

  const formatDateForDisplay = useCallback((isoString: string) => {
    if (!isoString) return ''
    return new Date(isoString).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    })
  }, [])

  // ===== Effects =====
  useEffect(() => {
    loadData(activeStatus, page)
  }, [loadData, activeStatus, page])

  return {
    state: {
      activeStatus,
      list,
      total,
      page,
      loading,
      totalPages,
      allFilterKeys: ALL_FILTER_KEYS
    },
    handlers: {
      handleTabChange,
      handleViewDetails,
      handlePrevPage,
      handleNextPage,
      formatDateForDisplay
    }
  }
}
