'use client';

import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { ContactInquiryManagement } from '@/backend/route-params';
import type { InquiryStatus, InquiryFilterStatus, ContactInquiryItem, ContactInquiryDetail } from '@/backend/actions/ContactInquiryManagement';
import { getInquiryMetrics, getInquiryList, getInquiryDetail, updateInquiryStatus, deleteInquiry } from '@/backend/actions/ContactInquiryManagement';
import { toast } from "sonner";

// Assuming standard shadcn ui components are available in the project environment
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetFooter } from "@/components/ui/sheet";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu";

// ===== 枚举映射 =====
const STATUS_LABELS: Record<InquiryStatus, string> = {
  UNREAD: 'Unread',
  READ: 'Read'
};
const FILTER_LABELS: Record<InquiryFilterStatus, string> = {
  ALL: 'All Inquiries',
  UNREAD: 'Unread',
  READ: 'Read'
};
export default function ContactInquiryManagementPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    status: paramStatus,
    inquiryId: paramInquiryId
  } = ContactInquiryManagement.getParams(searchParams);

  // ===== State =====
  const [metrics, setMetrics] = useState({
    total: 0,
    unread: 0,
    read: 0
  });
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
  const activeTab: InquiryFilterStatus = paramStatus as InquiryFilterStatus || 'ALL';
  const isDrawerOpen = Boolean(paramInquiryId);

  // ===== Handlers =====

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
    ContactInquiryManagement.navigateToByStatus(router, {
      status: value
    });
  };
  const handleRefresh = () => {
    setRefreshTrigger(prev => prev + 1);
  };
  const handleExport = () => {
    toast.success("Export started");
  };
  const handleRowSelect = (id: string, checked: boolean) => {
    setSelectedIds(prev => checked ? [...prev, id] : prev.filter(selectedId => selectedId !== id));
  };
  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedIds(list.map((item, index) => item.inquiry_id));
    } else {
      setSelectedIds([]);
    }
  };
  const handleToggleStatus = async (id: string, currentStatus: InquiryStatus) => {
    const newStatus: InquiryStatus = currentStatus === 'UNREAD' ? 'READ' : 'UNREAD';
    try {
      await updateInquiryStatus({
        inquiry_id: id,
        inquiry_status: newStatus
      });
      toast.success(`Marked as ${STATUS_LABELS[newStatus]}`);
      handleRefresh();

      // Update local detail state if it's currently open
      if (detailData && detailData.inquiry_id === id) {
        setDetailData(prev => prev ? {
          ...prev,
          inquiry_status: newStatus
        } : null);
      }
    } catch (error) {
      // Error handled by framework
    }
  };
  const handleDelete = async (id: string) => {
    try {
      await deleteInquiry({
        inquiry_id: id
      });
      toast.success("Inquiry deleted successfully");
      if (paramInquiryId === id) {
        handleCloseDrawer();
      }
      setSelectedIds(prev => prev.filter(selectedId => selectedId !== id));
      handleRefresh();
    } catch (error) {
      // Error handled by framework
    }
  };
  const handleBulkDelete = async () => {
    if (selectedIds.length === 0) return;
    try {
      // Utilizing Promise.all for simple bulk operation fallback
      await Promise.all(selectedIds.map((id, index) => deleteInquiry({
        inquiry_id: id
      })));
      toast.success(`${selectedIds.length} inquiries deleted`);
      setSelectedIds([]);
      handleRefresh();
    } catch (error) {
      // Error handled by framework
    }
  };
  const handleViewDetail = (id: string) => {
    ContactInquiryManagement.navigateToDetail(router, {
      inquiryId: id
    });
  };
  const handleCloseDrawer = () => {
    ContactInquiryManagement.navigateToByStatus(router, {
      status: paramStatus || 'ALL'
    });
    setDetailData(null);
  };

  // ===== Effects =====

  // Search debounce effect
  useEffect(() => {
    const timer = setTimeout(() => {
      setAppliedKeyword(inputValue);
      setPage(1);
    }, 500);
    return () => clearTimeout(timer);
  }, [inputValue]);

  // Load Metrics
  const fetchMetrics = useCallback(async () => {
    try {
      setMetricsLoading(true);
      const data = await getInquiryMetrics();
      setMetrics({
        total: data.metrics_totalCount,
        unread: data.metrics_unreadCount,
        read: data.metrics_readCount
      });
    } catch (error) {
      // Error handled by framework
    } finally {
      setMetricsLoading(false);
    }
  }, []);

  // Load List
  const fetchList = useCallback(async () => {
    try {
      setListLoading(true);
      const data = await getInquiryList({
        inquiry_keyword: appliedKeyword,
        inquiry_statusFilter: activeTab,
        page: page,
        page_size: pageSize
      });
      setList(data.list);
      setTotal(data.total);
    } catch (error) {
      // Error handled by framework
    } finally {
      setListLoading(false);
    }
  }, [appliedKeyword, activeTab, page, pageSize]);

  // Load Detail
  const fetchDetail = useCallback(async (id: string) => {
    try {
      setDetailLoading(true);
      const data = await getInquiryDetail({
        inquiry_id: id
      });
      setDetailData(data.detail);
      // Opening detail marks it as read in backend, so we refresh the surrounding data to sync
      fetchMetrics();
      fetchList();
    } catch (error) {
      handleCloseDrawer();
    } finally {
      setDetailLoading(false);
    }
  }, [fetchMetrics, fetchList]); // fetchMetrics & fetchList are stable via useCallback dependencies

  // Master effect for refresh triggers
  useEffect(() => {
    fetchMetrics();
    fetchList();
  }, [fetchMetrics, fetchList, refreshTrigger]);

  // Effect to handle URL based drawer open
  useEffect(() => {
    if (paramInquiryId) {
      fetchDetail(paramInquiryId);
    } else {
      setDetailData(null);
    }
  }, [paramInquiryId, fetchDetail]);

  // ===== Helpers =====
  const formatDate = (isoString: string) => {
    if (!isoString) return '';
    return isoString.split('T')[0];
  };
  const formatTime = (isoString: string) => {
    if (!isoString) return '';
    const timePart = isoString.split('T')[1];
    return timePart ? timePart.substring(0, 5) : '';
  };
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  // ===== Render =====
  return <div data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-rb4830fad6625ecef-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>
      {/* Page Header Section */}
      <header data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r60e1eb5b1dcd4c44-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>
        <div data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-re941ba319dde7df0-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>
          <h2 data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r2454c98abaa23939-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>Contact Inquiries</h2>
          <p data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r96b7286ecafb81f6-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>Review and manage customer messages and support requests</p>
        </div>

        <div data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-rd9bbbfe68cb1f23b-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>
          <Card data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-rb362f7b5d529fa7c-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>
            <CardHeader data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r1adae50a07949498-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>
              <CardTitle data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r6fc5ef010cb26409-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>Total Inquiries</CardTitle>
            </CardHeader>
            <CardContent data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r321c139baecc03c7-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>
              {metricsLoading ? <span data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r36e74ef9dce0ee91-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>...</span> : <span data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r6044dc1b19cec4c9-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>{metrics.total}</span>}
            </CardContent>
          </Card>
          <Card data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r577f50dad1b0794c-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>
            <CardHeader data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r471a8ae44985bf98-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>
              <CardTitle data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-rdd0cd293436b3ea1-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>Unread Messages</CardTitle>
            </CardHeader>
            <CardContent data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r655ae93ffd82a232-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>
              {metricsLoading ? <span data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r0f1c103fd8b4cc0c-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>...</span> : <span data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r45744fa15b9abedd-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>{metrics.unread}</span>}
            </CardContent>
          </Card>
          <Card data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r8cec88c8db999a3e-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>
            <CardHeader data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r6846a950adc9463e-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>
              <CardTitle data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-rbfbe53f06926be60-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>Read Messages</CardTitle>
            </CardHeader>
            <CardContent data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r049d467e29bf068c-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>
              {metricsLoading ? <span data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r8c5486b4c63a999c-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>...</span> : <span data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r01ca45a1b5a4a590-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>{metrics.read}</span>}
            </CardContent>
          </Card>
        </div>
      </header>

      {/* Control Panel & Toolbar Area */}
      <section data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r0124bcad490fef11-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>
        <div data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-rcb0401513c99cfd2-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>
          <Tabs value={activeTab} onValueChange={handleTabChange} data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r1ab10f40b8229cab-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>
            <TabsList data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-rcffcb7b6958ce324-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>
              <TabsTrigger value="ALL" data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r28dd69c319d3e1f6-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>{FILTER_LABELS['ALL']}</TabsTrigger>
              <TabsTrigger value="UNREAD" data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r8c48cd64fa6f7b23-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>{FILTER_LABELS['UNREAD']}</TabsTrigger>
              <TabsTrigger value="READ" data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-rd60ac1cf670928cd-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>{FILTER_LABELS['READ']}</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        <div data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r50c37a04687e522b-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>
          <Input placeholder="Search by Name, Email, or Subject" value={inputValue} onChange={handleSearchChange} onCompositionStart={handleCompositionStart} onCompositionEnd={handleCompositionEnd} data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r430d355f3e1fec83-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic' />
          <Button onClick={handleRefresh} data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-rdf3c0f4a4045b95e-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>Refresh</Button>
          <Button onClick={handleExport} variant="outline" data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r4134c401afb542e5-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>Export Data</Button>
          <Button onClick={handleBulkDelete} disabled={selectedIds.length === 0} variant="destructive" data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r0539d161507b8eb9-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>
            Delete Selected
          </Button>
        </div>
      </section>

      {/* Data Management Section */}
      <section data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-rabd2bff4452f8acc-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>
        <Table data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r8c4a855d696ea84f-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>
          <TableHeader data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r680ffdfdea1b7283-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>
            <TableRow data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-rbbfa86a6ed1fb53b-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>
              <TableHead data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-ra747e7814440ef96-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>
                <Checkbox checked={list.length > 0 && selectedIds.length === list.length} onCheckedChange={handleSelectAll} data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-re2e282ab828d04af-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic' />
              </TableHead>
              <TableHead data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r06503f68bdc3c5c0-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>Status</TableHead>
              <TableHead data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r661abbeedef6aa58-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>Sender</TableHead>
              <TableHead data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r3e8edfe12a201b6d-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>Subject</TableHead>
              <TableHead data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r2592f15aa3ce926b-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>Date Received</TableHead>
              <TableHead data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r4e53565f1d5f96cb-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-rb44d727a986be762-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>
            {listLoading ? <TableRow data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r8937222d5ebda1e1-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>
                <TableCell data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-rbc37b260f48fc723-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>Loading...</TableCell>
              </TableRow> : list.length === 0 ? <TableRow data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-rce6851190af427c8-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>
                <TableCell data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-rde4ae7373691cc4d-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>No inquiries found.</TableCell>
              </TableRow> : list.map((item, index) => <TableRow key={item.inquiry_id} data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r2a57a8ba1a466c9d-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic' data-api-in-loop='1'>
                  <TableCell data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-rf2474aef6b67163f-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic' data-api-in-loop='1'>
                    <Checkbox checked={selectedIds.includes(item.inquiry_id)} onCheckedChange={checked => handleRowSelect(item.inquiry_id, checked as boolean)} data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r7f66655fbf72444e-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic' data-api-in-loop='1' />
                  </TableCell>
                  <TableCell data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r044623c9e4d642c4-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic' data-api-in-loop='1'>
                    <Badge variant={item.inquiry_status === 'UNREAD' ? 'default' : 'secondary'} data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r305207a0420757d3-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic' data-api-in-loop='1'>
                      {STATUS_LABELS[item.inquiry_status]}
                    </Badge>
                  </TableCell>
                  <TableCell data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r1cd336e7cadb9c38-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic' data-api-in-loop='1'>
                    <div data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r0932085310dd9fcb-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic' data-api-in-loop='1'>
                      <span data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-rd37af4da2d2e93d0-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-inquiry_name`} data-api-map-var-name='item'>{item.inquiry_name}</span>
                      <span data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r3a15ef67fd76893a-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-inquiry_email`} data-api-map-var-name='item'>{item.inquiry_email}</span>
                    </div>
                  </TableCell>
                  <TableCell data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r70cc1bde152ea956-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic' data-api-in-loop='1'>
                    <span data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-rb7213169009ccc0e-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-inquiry_subject`} data-api-map-var-name='item'>{item.inquiry_subject}</span>
                  </TableCell>
                  <TableCell data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r255f260cdd30c675-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic' data-api-in-loop='1'>
                    <div data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r1a1ddd256c968d74-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic' data-api-in-loop='1'>
                      <span data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r30b1885d396afc63-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic' data-api-in-loop='1'>{formatDate(item.inquiry_createdAt)}</span>
                      <span data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r03583672ebf9a3e3-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic' data-api-in-loop='1'>{formatTime(item.inquiry_createdAt)}</span>
                    </div>
                  </TableCell>
                  <TableCell data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-re10beee719b8b8fe-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic' data-api-in-loop='1'>
                    <Button onClick={() => handleViewDetail(item.inquiry_id)} variant="ghost" size="sm" data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-rad726b64bc6501c8-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic' data-api-in-loop='1'>
                      View
                    </Button>
                    <DropdownMenu data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r78a4c2ee1a53c052-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic' data-api-in-loop='1'>
                      <DropdownMenuTrigger asChild data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r40199b43e29d91fa-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic' data-api-in-loop='1'>
                        <Button variant="ghost" size="sm" data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-rd84d17946051dc81-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic' data-api-in-loop='1'>More</Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r74d2becf31f50bbc-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic' data-api-in-loop='1'>
                        <DropdownMenuItem onClick={() => handleToggleStatus(item.inquiry_id, item.inquiry_status)} data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r1ed1a50c6ecd8031-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic' data-api-in-loop='1'>
                          Mark as {item.inquiry_status === 'UNREAD' ? 'Read' : 'Unread'}
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleDelete(item.inquiry_id)} data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r73484ba2efa1af59-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic' data-api-in-loop='1'>
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>)}
          </TableBody>
        </Table>

        {/* Pagination Footer */}
        <footer data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r7e1f91c8d6ac56b1-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>
          <div data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-ra044b5ba91577b8c-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>
            <span data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-rbe7c25f826a7eb71-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>Showing {(page - 1) * pageSize + 1} - {Math.min(page * pageSize, total)} of {total}</span>
          </div>
          <div data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r30f171d01f4c85d7-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>
            <Button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page <= 1 || listLoading} data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-ra4d327802c12b3aa-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>
              Previous
            </Button>
            <Button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page >= totalPages || listLoading} data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r59dca99d7ff57e5c-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>
              Next
            </Button>
          </div>
        </footer>
      </section>

      {/* Detail View Section (Slide-over Drawer) */}
      <Sheet open={isDrawerOpen} onOpenChange={open => !open && handleCloseDrawer()} data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-re792a2cfb6d5ef9e-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>
        <SheetContent data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r706cc7d60c84a51c-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>
          <SheetHeader data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r63dd945f4edfacad-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>
            <SheetTitle data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r51733b04a6216f7f-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>Inquiry Reference</SheetTitle>
            <div data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-rc9fbece5b8cd944f-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>
              <span data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-red799b5b65e17cfc-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>ID: {detailData?.inquiry_id}</span>
              {detailData && <Button variant="outline" size="sm" onClick={() => handleToggleStatus(detailData.inquiry_id, detailData.inquiry_status)} data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r0395c18e61f3274f-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>
                  Status: {STATUS_LABELS[detailData.inquiry_status]}
                </Button>}
            </div>
          </SheetHeader>

          {detailLoading || !detailData ? <div data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r7c1b96739b615fad-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>Loading details...</div> : <div data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r56feec7a4c393bc2-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>
              {/* Sender Profile Block */}
              <section data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-rcbaf750331a95bc3-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>
                <div data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-ra85d487afc5b3fbb-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>
                  <label data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r6eb7cb1f17848a1a-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>Full Name</label>
                  <span data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r47288156f85da340-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>{detailData.inquiry_name}</span>
                </div>
                <div data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r67d7a7dfce20089b-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>
                  <label data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r1ee80515552fe1db-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>Email Address</label>
                  <span data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r0a921b4f1853ae34-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>{detailData.inquiry_email}</span>
                  <Button variant="ghost" size="sm" onClick={() => {
                navigator.clipboard.writeText(detailData.inquiry_email);
                toast.success('Email copied');
              }} data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r8ddb434efacdbbf4-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>Copy</Button>
                </div>
                <div data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r16d577fb1d7c7970-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>
                  <label data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r5d297039c3cb3f22-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>Phone Number</label>
                  <span data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r63f6ba612c3e1c63-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>{detailData.inquiry_phone || 'N/A'}</span>
                  {detailData.inquiry_phone && <Button variant="ghost" size="sm" onClick={() => {
                navigator.clipboard.writeText(detailData.inquiry_phone!);
                toast.success('Phone copied');
              }} data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-rf62e66c1041b3670-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>Copy</Button>}
                </div>
                <div data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r682ab7e97b1c7f88-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>
                  <label data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r95941c04f9bcef3e-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>Received Timestamp</label>
                  <span data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-rfcd7e81c60617a34-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>{formatDate(detailData.inquiry_createdAt)} {formatTime(detailData.inquiry_createdAt)}</span>
                </div>
              </section>

              {/* Message Content Block */}
              <section data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r3240499fdeb5de2c-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>
                <h4 data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r1f5a40a10a792c27-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>{detailData.inquiry_subject}</h4>
                <pre data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r91ec9b67e1644a5c-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>{detailData.inquiry_message}</pre>
              </section>

              {/* Communication Action Block */}
              <section data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r9fc460e506dc205f-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>
                <Button onClick={() => window.location.href = `mailto:${detailData.inquiry_email}?subject=RE: ${detailData.inquiry_subject}`} data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r9e8141d3eff6c21f-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>
                  Reply via Email
                </Button>
              </section>
            </div>}

          <SheetFooter data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-rb041faec45f5c47c-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>
            {detailData && <>
                <Button variant="destructive" onClick={() => handleDelete(detailData.inquiry_id)} data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-r9f651489e6175185-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>
                  Delete Inquiry
                </Button>
                <Button variant="default" onClick={() => handleToggleStatus(detailData.inquiry_id, detailData.inquiry_status)} data-api-unique-id='contactinquirymanagementview-skeleton-with-logic-rc23b309fa2b6c4dd-s1019493334' data-api-unique-page-name='src/backend/components/ContactInquiryManagementView_skeleton_with_logic'>
                  Mark as {detailData.inquiry_status === 'UNREAD' ? 'Read' : 'Unread'}
                </Button>
              </>}
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </div>;
}