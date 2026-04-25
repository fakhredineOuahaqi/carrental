'use client'

import { useState, useEffect, useCallback, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { ContactInquiryManagement } from '@/backend/route-params';
import type {
  InquiryStatus,
  InquiryFilterStatus,
  ContactInquiryItem,
  ContactInquiryDetail,
} from '@/backend/actions/ContactInquiryManagement';
import {
  getInquiryMetrics,
  getInquiryList,
  getInquiryDetail,
  updateInquiryStatus,
  deleteInquiry,
} from '@/backend/actions/ContactInquiryManagement';
import { toast } from "sonner";

// Inner Function
function formatDate(isoString: string) {
  if (!isoString) return '';
  return isoString.split('T')[0];
}

function formatTime(isoString: string) {
  if (!isoString) return '';
  const timePart = isoString.split('T')[1];
  return timePart ? timePart.substring(0, 5) : '';
}

const STATUS_LABELS: Record<InquiryStatus, string> = {
  UNREAD: 'Unread',
  READ: 'Read',
};

const FILTER_LABELS: Record<InquiryFilterStatus, string> = {
  ALL: 'All Inquiries',
  UNREAD: 'Unread',
  READ: 'Read',
};

export interface ContactInquiryManagementState {
  /** 统计数据：总数、未读、已读 */
  metrics: { total: number; unread: number; read: number };
  /** 统计数据加载状态 */
  metricsLoading: boolean;
  /** 询盘列表数据 */
  list: ContactInquiryItem[];
  /** 列表总条数 */
  total: number;
  /** 列表加载状态 */
  listLoading: boolean;
  /** 已选中的行 ID 集合 */
  selectedIds: string[];
  /** 当前页码 */
  page: number;
  /** 每页条数 */
  pageSize: number;
  /** 搜索框输入值 */
  inputValue: string;
  /** 详情数据 */
  detailData: ContactInquiryDetail | null;
  /** 详情加载状态 */
  detailLoading: boolean;
  /** 当前选中的标签状态 */
  activeTab: InquiryFilterStatus;
  /** 详情侧边栏是否打开 */
  isDrawerOpen: boolean;
  /** 状态文本映射 */
  STATUS_LABELS: Record<InquiryStatus, string>;
  /** 过滤器文本映射 */
  FILTER_LABELS: Record<InquiryFilterStatus, string>;
  /** 总页数 */
  totalPages: number;
}

export interface ContactInquiryManagementHandlers {
  /** 搜索输入框变化回调 */
  handleSearchChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  /** 输入法开始录入 */
  handleCompositionStart: () => void;
  /** 输入法结束录入 */
  handleCompositionEnd: (e: React.CompositionEvent<HTMLInputElement>) => void;
  /** 切换标签页 */
  handleTabChange: (value: string) => void;
  /** 手动刷新数据 */
  handleRefresh: () => void;
  /** 导出数据 */
  handleExport: () => void;
  /** 选择/取消选择单行 */
  handleRowSelect: (id: string, checked: boolean) => void;
  /** 全选/取消全选 */
  handleSelectAll: (checked: boolean) => void;
  /** 切换询盘已读/未读状态 */
  handleToggleStatus: (id: string, currentStatus: InquiryStatus) => Promise<void>;
  /** 删除单条询盘 */
  handleDelete: (id: string) => Promise<void>;
  /** 批量删除选中的询盘 */
  handleBulkDelete: () => Promise<void>;
  /** 查看详情 */
  handleViewDetail: (id: string) => void;
  /** 关闭详情侧边栏 */
  handleCloseDrawer: () => void;
  /** 日期格式化辅助函数 */
  formatDate: (isoString: string) => string;
  /** 时间格式化辅助函数 */
  formatTime: (isoString: string) => string;
  /** 上一页 */
  goToPrevPage: () => void;
  /** 下一页 */
  goToNextPage: () => void;
}

export const useContactInquiryManagement = (): {
  state: ContactInquiryManagementState;
  handlers: ContactInquiryManagementHandlers;
} => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { status: paramStatus, inquiryId: paramInquiryId } = ContactInquiryManagement.getParams(searchParams);

  const [metrics, setMetrics] = useState({ total: 0, unread: 0, read: 0 });
  const [metricsLoading, setMetricsLoading] = useState(true);
  const [list, setList] = useState<ContactInquiryItem[]>([]);
  const [total, setTotal] = useState(0);
  const [listLoading, setListLoading] = useState(true);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [page, setPage] = useState(1);
  const pageSize = 10;
  const [inputValue, setInputValue] = useState('');
  const [appliedKeyword, setAppliedKeyword] = useState('');
  const isComposingRef = useRef(false);
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [detailData, setDetailData] = useState<ContactInquiryDetail | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);

  const activeTab: InquiryFilterStatus = (paramStatus as InquiryFilterStatus) || 'ALL';
  const isDrawerOpen = Boolean(paramInquiryId);
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  const handleCompositionStart = () => {
    isComposingRef.current = true;
  };

  const handleCompositionEnd = (e: React.CompositionEvent<HTMLInputElement>) => {
    isComposingRef.current = false;
    setInputValue(e.currentTarget.value);
  };

  const handleTabChange = (value: string) => {
    setPage(1);
    setSelectedIds([]);
    ContactInquiryManagement.navigateToByStatus(router, { status: value });
  };

  const handleRefresh = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  const handleExport = () => {
    toast.success("Export started");
  };

  const handleRowSelect = (id: string, checked: boolean) => {
    setSelectedIds(prev => 
      checked ? [...prev, id] : prev.filter(selectedId => selectedId !== id)
    );
  };

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedIds(list.map(item => item.inquiry_id));
    } else {
      setSelectedIds([]);
    }
  };

  const handleToggleStatus = async (id: string, currentStatus: InquiryStatus) => {
    const newStatus: InquiryStatus = currentStatus === 'UNREAD' ? 'READ' : 'UNREAD';
    try {
      await updateInquiryStatus({ inquiry_id: id, inquiry_status: newStatus });
      toast.success(`Marked as ${STATUS_LABELS[newStatus]}`);
      handleRefresh();
      if (detailData && detailData.inquiry_id === id) {
        setDetailData(prev => prev ? { ...prev, inquiry_status: newStatus } : null);
      }
    } catch (error) {}
  };

  const handleCloseDrawer = useCallback(() => {
    ContactInquiryManagement.navigateToByStatus(router, { status: paramStatus || 'ALL' });
    setDetailData(null);
  }, [router, paramStatus]);

  const handleDelete = async (id: string) => {
    try {
      await deleteInquiry({ inquiry_id: id });
      toast.success("Inquiry deleted successfully");
      if (paramInquiryId === id) {
        handleCloseDrawer();
      }
      setSelectedIds(prev => prev.filter(selectedId => selectedId !== id));
      handleRefresh();
    } catch (error) {}
  };

  const handleBulkDelete = async () => {
    if (selectedIds.length === 0) return;
    try {
      await Promise.all(selectedIds.map(id => deleteInquiry({ inquiry_id: id })));
      toast.success(`${selectedIds.length} inquiries deleted`);
      setSelectedIds([]);
      handleRefresh();
    } catch (error) {}
  };

  const handleViewDetail = (id: string) => {
    ContactInquiryManagement.navigateToDetail(router, { inquiryId: id });
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setAppliedKeyword(inputValue);
      setPage(1);
    }, 500);
    return () => clearTimeout(timer);
  }, [inputValue]);

  const fetchMetrics = useCallback(async () => {
    try {
      setMetricsLoading(true);
      const data = await getInquiryMetrics();
      setMetrics({
        total: data.metrics_totalCount,
        unread: data.metrics_unreadCount,
        read: data.metrics_readCount,
      });
    } catch (error) {
    } finally {
      setMetricsLoading(false);
    }
  }, []);

  const fetchList = useCallback(async () => {
    try {
      setListLoading(true);
      const data = await getInquiryList({
        inquiry_keyword: appliedKeyword,
        inquiry_statusFilter: activeTab,
        page: page,
        page_size: pageSize,
      });
      setList(data.list);
      setTotal(data.total);
    } catch (error) {
    } finally {
      setListLoading(false);
    }
  }, [appliedKeyword, activeTab, page, pageSize]);

  const fetchDetail = useCallback(async (id: string) => {
    try {
      setDetailLoading(true);
      const data = await getInquiryDetail({ inquiry_id: id });
      setDetailData(data.detail);
      fetchMetrics();
      fetchList();
    } catch (error) {
      handleCloseDrawer();
    } finally {
      setDetailLoading(false);
    }
  }, [fetchMetrics, fetchList, handleCloseDrawer]);

  useEffect(() => {
    fetchMetrics();
    fetchList();
  }, [fetchMetrics, fetchList, refreshTrigger]);

  useEffect(() => {
    if (paramInquiryId) {
      fetchDetail(paramInquiryId);
    } else {
      setDetailData(null);
    }
  }, [paramInquiryId, fetchDetail]);

  const state: ContactInquiryManagementState = {
    metrics,
    metricsLoading,
    list,
    total,
    listLoading,
    selectedIds,
    page,
    pageSize,
    inputValue,
    detailData,
    detailLoading,
    activeTab,
    isDrawerOpen,
    STATUS_LABELS,
    FILTER_LABELS,
    totalPages,
  };

  const handlers: ContactInquiryManagementHandlers = {
    handleSearchChange,
    handleCompositionStart,
    handleCompositionEnd,
    handleTabChange,
    handleRefresh,
    handleExport,
    handleRowSelect,
    handleSelectAll,
    handleToggleStatus,
    handleDelete,
    handleBulkDelete,
    handleViewDetail,
    handleCloseDrawer,
    formatDate,
    formatTime,
    goToPrevPage: () => setPage(p => Math.max(1, p - 1)),
    goToNextPage: () => setPage(p => Math.min(totalPages, p + 1)),
  };

  return { state, handlers };
};
