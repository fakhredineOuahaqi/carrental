'use client'

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { CustomerManagement, BookingDetail } from '@/backend/route-params';
import type {
  MemberStatus,
  CustomerListItem,
  CustomerDetail,
  GetCustomerListInput
} from '@/backend/actions/CustomerManagement';
import {
  getCustomerList,
  getCustomerDetail,
  deleteCustomer
} from '@/backend/actions/CustomerManagement';
import { toast } from "sonner";

export interface CustomerManagementState {
  /** 搜索框输入值 */
  searchInputValue: string;
  /** 状态筛选值 */
  statusFilter: MemberStatus | 'ALL';
  /** 当前页码 */
  page: number;
  /** 列表数据 */
  listData: CustomerListItem[];
  /** 总条数 */
  totalCount: number;
  /** 列表加载状态 */
  isListLoading: boolean;
  /** 详情数据 */
  detailData: CustomerDetail | null;
  /** 详情加载状态 */
  isDetailLoading: boolean;
  /** 是否正在执行删除操作 */
  isDeleting: boolean;
  /** 路由解析参数 */
  params: {
    searchKeyword?: string;
    memberId?: string;
  };
  /** 总页数 */
  totalPages: number;
  /** 详情中是否存在进行中的订单 */
  hasActiveBookingsInDetail: boolean;
}

export interface CustomerManagementHandlers {
  /** 设置搜索输入值 */
  setSearchInputValue: (val: string) => void;
  /** 执行搜索 */
  handleSearch: () => void;
  /** 切换状态筛选 */
  handleStatusFilterChange: (val: string) => void;
  /** 查看用户档案 */
  handleViewProfile: (memberId: string) => void;
  /** 关闭详情侧边栏 */
  handleCloseDrawer: () => void;
  /** 删除客户 */
  handleDeleteCustomer: (memberId: string) => void;
  /** 查看订单详情 */
  handleViewBooking: (bookingId: string) => void;
  /** 切换页码 */
  setPage: React.Dispatch<React.SetStateAction<number>>;
}

export const useCustomerManagement = (): {
  state: CustomerManagementState;
  handlers: CustomerManagementHandlers;
} => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const params = CustomerManagement.getParams(searchParams);

  const [searchInputValue, setSearchInputValue] = useState(params.searchKeyword || '');
  const [statusFilter, setStatusFilter] = useState<MemberStatus | 'ALL'>('ALL');
  const [page, setPage] = useState(1);
  const pageSize = 10;

  const [listData, setListData] = useState<CustomerListItem[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [isListLoading, setIsListLoading] = useState(true);

  const [detailData, setDetailData] = useState<CustomerDetail | null>(null);
  const [isDetailLoading, setIsDetailLoading] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const fetchList = useCallback(async () => {
    setIsListLoading(true);
    try {
      const input: GetCustomerListInput = {
        page,
        pageSize,
      };
      if (params.searchKeyword) {
        input.keyword = params.searchKeyword;
      }
      if (statusFilter !== 'ALL') {
        input.status = statusFilter;
      }
      const data = await getCustomerList(input);
      setListData(data.list);
      setTotalCount(data.total);
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message || 'Failed to fetch customer list');
      }
    } finally {
      setIsListLoading(false);
    }
  }, [page, pageSize, params.searchKeyword, statusFilter]);

  const fetchDetail = useCallback(async (memberId: string) => {
    setIsDetailLoading(true);
    try {
      const data = await getCustomerDetail({ member_id: memberId });
      setDetailData(data.customer);
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message || 'Failed to fetch customer details');
      }
      CustomerManagement.navigateToDefault(router);
    } finally {
      setIsDetailLoading(false);
    }
  }, [router]);

  useEffect(() => {
    fetchList();
  }, [fetchList]);

  useEffect(() => {
    if (params.memberId) {
      fetchDetail(params.memberId);
    } else {
      setDetailData(null);
    }
  }, [params.memberId, fetchDetail]);

  const handleSearch = () => {
    setPage(1);
    if (searchInputValue.trim()) {
      CustomerManagement.navigateToSearch(router, { searchKeyword: searchInputValue.trim() });
    } else {
      CustomerManagement.navigateToDefault(router);
    }
  };

  const handleStatusFilterChange = (val: string) => {
    setStatusFilter(val as MemberStatus | 'ALL');
    setPage(1);
  };

  const handleViewProfile = (memberId: string) => {
    CustomerManagement.navigateToDetail(router, { memberId });
  };

  const handleCloseDrawer = () => {
    if (params.searchKeyword) {
      CustomerManagement.navigateToSearch(router, { searchKeyword: params.searchKeyword });
    } else {
      CustomerManagement.navigateToDefault(router);
    }
  };

  const handleDeleteCustomer = async (memberId: string) => {
    setIsDeleting(true);
    try {
      await deleteCustomer({ member_id: memberId });
      toast.success('Customer deleted successfully');
      if (params.memberId === memberId) {
        handleCloseDrawer();
      }
      fetchList();
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message || 'Failed to delete customer');
      }
    } finally {
      setIsDeleting(false);
    }
  };

  const handleViewBooking = (bookingId: string) => {
    BookingDetail.navigateToDetail(router, { bookingId });
  };

  const hasActiveBookingsInDetail = useMemo(() => {
    if (!detailData) return false;
    return detailData.bookings.some(b => b.booking_status === 'ACTIVE');
  }, [detailData]);

  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));

  const state: CustomerManagementState = {
    searchInputValue,
    statusFilter,
    page,
    listData,
    totalCount,
    isListLoading,
    detailData,
    isDetailLoading,
    isDeleting,
    params,
    totalPages,
    hasActiveBookingsInDetail,
  };

  const handlers: CustomerManagementHandlers = {
    setSearchInputValue,
    handleSearch,
    handleStatusFilterChange,
    handleViewProfile,
    handleCloseDrawer,
    handleDeleteCustomer,
    handleViewBooking,
    setPage,
  };

  return { state, handlers };
};
