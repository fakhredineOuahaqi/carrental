'use client'

import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { BookingManagement, BookingDetail } from '@/backend/route-params';
import type { BookingStatus, BookingListItem } from '@/backend/actions/BookingManagement';
import { getBookingList, getBookingExportList } from '@/backend/actions/BookingManagement';
import { toast } from "sonner";

// ===== 枚举映射 =====
const STATUS_LABELS: Record<BookingStatus, string> = {
  PENDING: 'Pending',
  CONFIRMED: 'Confirmed',
  ACTIVE: 'Active',
  COMPLETED: 'Completed',
  CANCELLED: 'Cancelled',
};

const STATUS_OPTIONS: (BookingStatus | 'ALL')[] = [
  'ALL',
  'PENDING',
  'CONFIRMED',
  'ACTIVE',
  'COMPLETED',
  'CANCELLED'
];

export interface BookingManagementState {
  /** 预约列表数据 */
  list: BookingListItem[];
  /** 总条数 */
  total: number;
  /** 是否正在加载列表 */
  isLoading: boolean;
  /** 是否正在导出报表 */
  isExporting: boolean;
  /** 当前页码 */
  page: number;
  /** 每页条数 */
  pageSize: number;
  /** 搜索框本地输入的关键字 */
  localKeyword: string;
  /** 路由参数中的状态过滤值 */
  paramStatus: BookingStatus | 'ALL';
  /** 总页数 */
  totalPages: number;
  /** 当前页起始条目序号 */
  currentRangeStart: number;
  /** 当前页结束条目序号 */
  currentRangeEnd: number;
  /** 状态文本映射表 */
  STATUS_LABELS: Record<BookingStatus, string>;
  /** 状态筛选选项列表 */
  STATUS_OPTIONS: (BookingStatus | 'ALL')[];
}

export interface BookingManagementHandlers {
  /** 处理关键字输入变化 */
  handleKeywordChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  /** 执行搜索跳转 */
  executeSearch: () => void;
  /** 处理搜索框按键事件（Enter搜索） */
  handleKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  /** 输入法开始录入 */
  onCompositionStart: () => void;
  /** 输入法结束录入 */
  onCompositionEnd: () => void;
  /** 处理状态标签页切换 */
  handleStatusChange: (value: string) => void;
  /** 跳转至预约详情页 */
  handleViewDetails: (bookingId: string) => void;
  /** 处理页码切换 */
  handlePageChange: (newPage: number) => void;
  /** 处理每页条数变化 */
  handlePageSizeChange: (newSize: string) => void;
  /** 导出 CSV 报表 */
  handleExport: () => void;
}

export const useBookingManagement = (): { state: BookingManagementState, handlers: BookingManagementHandlers } => {
  const router = useRouter();
  const searchParams = useSearchParams();

  // ===== 页面入参 =====
  const params = useMemo(() => BookingManagement.getParams(searchParams), [searchParams]);
  const paramStatus = (params.status as BookingStatus | '') || 'ALL';
  const paramKeyword = params.keyword;

  // ===== State =====
  const [list, setList] = useState<BookingListItem[]>([]);
  const [total, setTotal] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [page, setPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(10);
  const [localKeyword, setLocalKeyword] = useState<string>('');
  
  const isComposingRef = useRef(false);

  // ===== Effects =====
  useEffect(() => {
    setLocalKeyword(paramKeyword);
    setPage(1);
  }, [paramKeyword, paramStatus]);

  const fetchData = useCallback(async () => {
    setIsLoading(true);
    try {
      const result = await getBookingList({
        keyword: paramKeyword || undefined,
        status: paramStatus === 'ALL' ? undefined : (paramStatus as BookingStatus),
        page,
        page_size: pageSize
      });
      setList(result.list);
      setTotal(result.total);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to load bookings");
    } finally {
      setIsLoading(false);
    }
  }, [paramKeyword, paramStatus, page, pageSize]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // ===== Handlers =====
  const handleKeywordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLocalKeyword(e.target.value);
  };

  const executeSearch = useCallback(() => {
    if (localKeyword.trim()) {
      BookingManagement.navigateToSearch(router, { keyword: localKeyword.trim() });
    } else {
      BookingManagement.navigateToDefault(router);
    }
  }, [localKeyword, router]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !isComposingRef.current) {
      executeSearch();
    }
  };

  const onCompositionStart = () => {
    isComposingRef.current = true;
  };

  const onCompositionEnd = () => {
    isComposingRef.current = false;
  };

  const handleStatusChange = (value: string) => {
    if (value === 'ALL') {
      BookingManagement.navigateToDefault(router);
    } else {
      BookingManagement.navigateToByStatus(router, { status: value });
    }
  };

  const handleViewDetails = (bookingId: string) => {
    BookingDetail.navigateToDetail(router, { bookingId });
  };

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= Math.ceil(total / pageSize)) {
      setPage(newPage);
    }
  };

  const handlePageSizeChange = (newSize: string) => {
    setPageSize(Number(newSize));
    setPage(1);
  };

  const handleExport = async () => {
    setIsExporting(true);
    try {
      const result = await getBookingExportList({
        keyword: paramKeyword || undefined,
        status: paramStatus === 'ALL' ? undefined : (paramStatus as BookingStatus),
      });

      const headers = [
        "Booking ID", "Code", "Customer Name", "Customer Email", "Customer Account",
        "Car Model", "Pickup Date", "Pickup Location", "Return Date", "Dropoff Location",
        "Total Price (EUR)", "Status"
      ];

      const rows = result.list.map(item => [
        item.booking_id,
        item.booking_code,
        item.customer_name,
        item.customer_email,
        item.customer_account,
        item.car_model_name,
        new Date(item.pickup_date).toLocaleString(),
        item.pickup_location_name,
        new Date(item.return_date).toLocaleString(),
        item.dropoff_location_name,
        item.total_price.toString(),
        item.booking_status
      ].map(val => `"${(val || '').replace(/"/g, '""')}"`).join(","));

      const csvContent = [headers.join(","), ...rows].join("\n");
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.setAttribute("href", url);
      link.setAttribute("download", `bookings_export_${new Date().getTime()}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      toast.success("Export successful");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to export");
    } finally {
      setIsExporting(false);
    }
  };

  const totalPages = Math.ceil(total / pageSize) || 1;
  const currentRangeStart = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const currentRangeEnd = Math.min(page * pageSize, total);

  return {
    state: {
      list,
      total,
      isLoading,
      isExporting,
      page,
      pageSize,
      localKeyword,
      paramStatus: paramStatus as BookingStatus | 'ALL',
      totalPages,
      currentRangeStart,
      currentRangeEnd,
      STATUS_LABELS,
      STATUS_OPTIONS,
    },
    handlers: {
      handleKeywordChange,
      executeSearch,
      handleKeyDown,
      onCompositionStart,
      onCompositionEnd,
      handleStatusChange,
      handleViewDetails,
      handlePageChange,
      handlePageSizeChange,
      handleExport,
    }
  };
};
