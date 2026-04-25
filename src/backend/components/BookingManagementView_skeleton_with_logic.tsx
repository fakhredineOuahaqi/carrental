'use client';

import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { BookingManagement, BookingDetail } from '@/backend/route-params';
import type { BookingStatus, BookingListItem } from '@/backend/actions/BookingManagement';
import { getBookingList, getBookingExportList } from '@/backend/actions/BookingManagement';
import { toast } from "sonner";

// shadcn (assumed standard components without styling props)
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";

// ===== 枚举映射 =====
const STATUS_LABELS: Record<BookingStatus, string> = {
  PENDING: 'Pending',
  CONFIRMED: 'Confirmed',
  ACTIVE: 'Active',
  COMPLETED: 'Completed',
  CANCELLED: 'Cancelled'
};

// 状态选项数组
const STATUS_OPTIONS: (BookingStatus | 'ALL')[] = ['ALL', 'PENDING', 'CONFIRMED', 'ACTIVE', 'COMPLETED', 'CANCELLED'];
export default function BookingManagementPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // ===== 页面入参 =====
  const params = useMemo(() => BookingManagement.getParams(searchParams), [searchParams]);
  const paramStatus = params.status as BookingStatus | '';
  const paramKeyword = params.keyword;

  // ===== State =====
  const [list, setList] = useState<BookingListItem[]>([]);
  const [total, setTotal] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isExporting, setIsExporting] = useState<boolean>(false);

  // 本地分页状态 (因为路由参数没有定义分页)
  const [page, setPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(10);

  // 本地搜索框状态与 IME 拦截
  const [localKeyword, setLocalKeyword] = useState<string>('');
  const isComposingRef = useRef(false);

  // ===== Effects =====

  // 参数改变时同步关键字到输入框并重置页码
  useEffect(() => {
    setLocalKeyword(paramKeyword);
    setPage(1);
  }, [paramKeyword, paramStatus]);

  // 加载列表数据
  const fetchData = useCallback(async () => {
    setIsLoading(true);
    try {
      const result = await getBookingList({
        keyword: paramKeyword || undefined,
        status: paramStatus || undefined,
        page,
        page_size: pageSize
      });
      setList(result.list);
      setTotal(result.total);
    } catch (error) {
      // API error is handled universally or toast in layout, but we still catch
      toast.error(error instanceof Error ? error.message : "Failed to load bookings");
    } finally {
      setIsLoading(false);
    }
  }, [paramKeyword, paramStatus, page, pageSize]);
  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // ===== Handlers =====

  // 搜索相关 (场景 A：有副作用，使用 IME 拦截)
  const handleKeywordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLocalKeyword(e.target.value);
  };
  const executeSearch = useCallback(() => {
    if (localKeyword.trim()) {
      BookingManagement.navigateToSearch(router, {
        keyword: localKeyword.trim()
      });
    } else {
      BookingManagement.navigateToDefault(router);
    }
  }, [localKeyword, router]);
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !isComposingRef.current) {
      executeSearch();
    }
  };

  // 状态筛选切换
  const handleStatusChange = (value: string) => {
    if (value === 'ALL') {
      BookingManagement.navigateToDefault(router);
    } else {
      BookingManagement.navigateToByStatus(router, {
        status: value
      });
    }
  };

  // 跳转详情页
  const handleViewDetails = (bookingId: string) => {
    BookingDetail.navigateToDetail(router, {
      bookingId
    });
  };

  // 分页处理
  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= Math.ceil(total / pageSize)) {
      setPage(newPage);
    }
  };
  const handlePageSizeChange = (newSize: string) => {
    setPageSize(Number(newSize));
    setPage(1);
  };

  // 导出报表
  const handleExport = async () => {
    setIsExporting(true);
    try {
      const result = await getBookingExportList({
        keyword: paramKeyword || undefined,
        status: paramStatus || undefined
      });

      // 构建简单的 CSV 内容
      const headers = ["Booking ID", "Code", "Customer Name", "Customer Email", "Customer Account", "Car Model", "Pickup Date", "Pickup Location", "Return Date", "Dropoff Location", "Total Price (EUR)", "Status"];
      const rows = result.list.map((item, index) => [item.booking_id, item.booking_code, item.customer_name, item.customer_email, item.customer_account, item.car_model_name, new Date(item.pickup_date).toLocaleString(), item.pickup_location_name, new Date(item.return_date).toLocaleString(), item.dropoff_location_name, item.total_price.toString(), item.booking_status].map((val, index1) => `"${(val || '').replace(/"/g, '""')}"`).join(","));
      const csvContent = [headers.join(","), ...rows].join("\n");
      const blob = new Blob([csvContent], {
        type: 'text/csv;charset=utf-8;'
      });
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

  // ===== Render =====

  const totalPages = Math.ceil(total / pageSize) || 1;
  const currentRangeStart = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const currentRangeEnd = Math.min(page * pageSize, total);
  return <section data-api-unique-id='bookingmanagementview-skeleton-with-logic-r3619f16116a7a3d1-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic'>
      {/* 1. Header Section */}
      <header data-api-unique-id='bookingmanagementview-skeleton-with-logic-r4595b948a71bc748-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic'>
        <div data-api-unique-id='bookingmanagementview-skeleton-with-logic-r42e05cfdee01ad85-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic'>
          <h1 data-api-unique-id='bookingmanagementview-skeleton-with-logic-r96db3803e2ac8450-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic'>Booking Management</h1>
          <p data-api-unique-id='bookingmanagementview-skeleton-with-logic-rc3cd69f8261b7709-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic'>Overall records count: {total} bookings</p>
        </div>
        <div data-api-unique-id='bookingmanagementview-skeleton-with-logic-r649f302b9160f3ea-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic'>
          <Button onClick={handleExport} disabled={isExporting || total === 0} variant="outline" data-api-unique-id='bookingmanagementview-skeleton-with-logic-r67bc6d9e3644c738-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic'>
            {isExporting ? "Exporting..." : "Export CSV / Report"}
          </Button>
        </div>
      </header>

      {/* 2. Control & Command Panel */}
      <nav data-api-unique-id='bookingmanagementview-skeleton-with-logic-r54822e609b500282-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic'>
        <div data-api-unique-id='bookingmanagementview-skeleton-with-logic-rd6f89517565f5780-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic'>
          <Input placeholder="Search by booking code or customer account..." value={localKeyword} onChange={handleKeywordChange} onKeyDown={handleKeyDown} onCompositionStart={() => isComposingRef.current = true} onCompositionEnd={() => {
          isComposingRef.current = false;
        }} data-api-unique-id='bookingmanagementview-skeleton-with-logic-rdc4a1bbb1a6f1df7-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic' />
          <Button onClick={executeSearch} variant="secondary" data-api-unique-id='bookingmanagementview-skeleton-with-logic-rf4aadff0ef58140e-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic'>
            Search
          </Button>
        </div>
        <div data-api-unique-id='bookingmanagementview-skeleton-with-logic-r24cb2b559e7838b5-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic'>
          <Tabs value={paramStatus || 'ALL'} onValueChange={handleStatusChange} data-api-unique-id='bookingmanagementview-skeleton-with-logic-rf40ba5338f138701-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic'>
            <TabsList data-api-unique-id='bookingmanagementview-skeleton-with-logic-r3cad26fe71e40bd2-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic'>
              {STATUS_OPTIONS.map((status, index) => <TabsTrigger key={status} value={status} data-api-unique-id='bookingmanagementview-skeleton-with-logic-rbf41bffe40f732dd-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic' data-api-in-loop='1'>
                  {status === 'ALL' ? 'ALL' : STATUS_LABELS[status as BookingStatus]}
                </TabsTrigger>)}
            </TabsList>
          </Tabs>
        </div>
      </nav>

      {/* 3. Primary Data Table Section */}
      <main data-api-unique-id='bookingmanagementview-skeleton-with-logic-re27167593a0d975e-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic'>
        <Table data-api-unique-id='bookingmanagementview-skeleton-with-logic-r558ed05bdd05b848-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic'>
          <TableHeader data-api-unique-id='bookingmanagementview-skeleton-with-logic-rc551b05785affe59-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic'>
            <TableRow data-api-unique-id='bookingmanagementview-skeleton-with-logic-r9f99d28ddadbeb7c-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic'>
              <TableHead data-api-unique-id='bookingmanagementview-skeleton-with-logic-ra7153a0da9ad4e8a-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic'>Booking ID</TableHead>
              <TableHead data-api-unique-id='bookingmanagementview-skeleton-with-logic-r4748e3d4006f3982-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic'>Customer Info</TableHead>
              <TableHead data-api-unique-id='bookingmanagementview-skeleton-with-logic-r82ad04e9a96eac52-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic'>Vehicle</TableHead>
              <TableHead data-api-unique-id='bookingmanagementview-skeleton-with-logic-r69242c79154d3de9-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic'>Itinerary</TableHead>
              <TableHead data-api-unique-id='bookingmanagementview-skeleton-with-logic-r30dcaf30fa5b17f8-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic'>Total Price</TableHead>
              <TableHead data-api-unique-id='bookingmanagementview-skeleton-with-logic-rb0cc8f12952c2863-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic'>Status</TableHead>
              <TableHead data-api-unique-id='bookingmanagementview-skeleton-with-logic-r085322b7f5a7270e-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic'>Action</TableHead>
            </TableRow>
          </TableHeader>
          
          <TableBody data-api-unique-id='bookingmanagementview-skeleton-with-logic-r143ac44b642ce91b-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic'>
            {isLoading ? <TableRow data-api-unique-id='bookingmanagementview-skeleton-with-logic-r48b06be8ef1de571-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic'>
                <TableCell colSpan={7} data-api-unique-id='bookingmanagementview-skeleton-with-logic-r521199f7812ce324-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic'>
                  <span data-api-unique-id='bookingmanagementview-skeleton-with-logic-r5fdb118154b0c38a-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic'>Loading...</span>
                </TableCell>
              </TableRow> : list.length === 0 ? <TableRow data-api-unique-id='bookingmanagementview-skeleton-with-logic-rcab9c69cc6f4cc2e-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic'>
                <TableCell colSpan={7} data-api-unique-id='bookingmanagementview-skeleton-with-logic-rb8934002a85dcddb-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic'>
                  <div data-api-unique-id='bookingmanagementview-skeleton-with-logic-re26879617b24a928-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic'>
                    <span data-api-unique-id='bookingmanagementview-skeleton-with-logic-r6f8a2de04ab37f98-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic'>📄</span>
                    <p data-api-unique-id='bookingmanagementview-skeleton-with-logic-r33dda98865ae959c-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic'>No booking records found.</p>
                  </div>
                </TableCell>
              </TableRow> : list.map((item, index) => <TableRow key={item.booking_id} data-api-unique-id='bookingmanagementview-skeleton-with-logic-r31302d8828bf5abb-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic' data-api-in-loop='1'>
                  <TableCell data-api-unique-id='bookingmanagementview-skeleton-with-logic-r4c45bd854a5a52a6-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-booking_code`} data-api-map-var-name='item'>
                    {item.booking_code}
                  </TableCell>
                  
                  <TableCell data-api-unique-id='bookingmanagementview-skeleton-with-logic-r141245fd07cd0ea2-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic' data-api-in-loop='1'>
                    <div data-api-unique-id='bookingmanagementview-skeleton-with-logic-r4d448842bb4a7fda-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic' data-api-in-loop='1'>
                      <strong data-api-unique-id='bookingmanagementview-skeleton-with-logic-ra026f80c4244ab28-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-customer_name`} data-api-map-var-name='item'>{item.customer_name}</strong>
                      <br data-api-unique-id='bookingmanagementview-skeleton-with-logic-rf09b4b2da92e3756-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic' data-api-in-loop='1' />
                      <span data-api-unique-id='bookingmanagementview-skeleton-with-logic-r39cc38d6f89437af-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-customer_account`} data-api-map-var-name='item'>{item.customer_account} ({item.customer_email})</span>
                    </div>
                  </TableCell>
                  
                  <TableCell data-api-unique-id='bookingmanagementview-skeleton-with-logic-r92c264c542e5777e-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic' data-api-in-loop='1'>
                    <div data-api-unique-id='bookingmanagementview-skeleton-with-logic-r3fd555f6b35107d2-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic' data-api-in-loop='1'>
                      {item.car_image_url ? <img src={item.car_image_url} alt={item.car_model_name} width={60} height={40} data-api-unique-id='bookingmanagementview-skeleton-with-logic-rb9f469f765dd1ada-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic' data-api-in-loop='1' /> : <span data-api-unique-id='bookingmanagementview-skeleton-with-logic-r4a39d1cdaa5b275b-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic' data-api-in-loop='1'>No Image</span>}
                      <span data-api-unique-id='bookingmanagementview-skeleton-with-logic-r6d64d8c5f65d6b7a-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-car_model_name`} data-api-map-var-name='item'>{item.car_model_name}</span>
                    </div>
                  </TableCell>
                  
                  <TableCell data-api-unique-id='bookingmanagementview-skeleton-with-logic-r50b6b285b03d04b9-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic' data-api-in-loop='1'>
                    <div data-api-unique-id='bookingmanagementview-skeleton-with-logic-r43c118153d7e5641-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic' data-api-in-loop='1'>
                      <div data-api-unique-id='bookingmanagementview-skeleton-with-logic-r5899a05370e4e001-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic' data-api-in-loop='1'>
                        <span data-api-unique-id='bookingmanagementview-skeleton-with-logic-rdf09558e5fd11e4d-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic' data-api-in-loop='1'>{new Date(item.pickup_date).toLocaleDateString()}</span> - <span data-api-unique-id='bookingmanagementview-skeleton-with-logic-r1877fa3e065c59e0-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-pickup_location_name`} data-api-map-var-name='item'>{item.pickup_location_name}</span>
                      </div>
                      <div data-api-unique-id='bookingmanagementview-skeleton-with-logic-r91b9ea2444e72957-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic' data-api-in-loop='1'>↓</div>
                      <div data-api-unique-id='bookingmanagementview-skeleton-with-logic-r0c51e61a4b0a3ca5-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic' data-api-in-loop='1'>
                        <span data-api-unique-id='bookingmanagementview-skeleton-with-logic-rbdfb01c1099ebf88-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic' data-api-in-loop='1'>{new Date(item.return_date).toLocaleDateString()}</span> - <span data-api-unique-id='bookingmanagementview-skeleton-with-logic-r082c905bdd958d65-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-dropoff_location_name`} data-api-map-var-name='item'>{item.dropoff_location_name}</span>
                      </div>
                    </div>
                  </TableCell>
                  
                  <TableCell data-api-unique-id='bookingmanagementview-skeleton-with-logic-rf6e4cc924b7c679a-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic' data-api-in-loop='1'>
                    {item.total_price.toFixed(2)} € / EUR
                  </TableCell>
                  
                  <TableCell data-api-unique-id='bookingmanagementview-skeleton-with-logic-r0abcd74903c67c71-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic' data-api-in-loop='1'>
                    <Badge variant="outline" data-api-unique-id='bookingmanagementview-skeleton-with-logic-r37958f215e09dc1e-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic' data-api-in-loop='1'>
                      {STATUS_LABELS[item.booking_status]}
                    </Badge>
                  </TableCell>
                  
                  <TableCell data-api-unique-id='bookingmanagementview-skeleton-with-logic-rd4fc2578b80f4658-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic' data-api-in-loop='1'>
                    <Button onClick={() => handleViewDetails(item.booking_id)} size="sm" data-api-unique-id='bookingmanagementview-skeleton-with-logic-r00ca374a414a2c8f-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic' data-api-in-loop='1'>
                      View Details
                    </Button>
                  </TableCell>
                </TableRow>)}
          </TableBody>
        </Table>
      </main>

      {/* 4. Pagination Footer */}
      <footer data-api-unique-id='bookingmanagementview-skeleton-with-logic-r8839413890a4bf53-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic'>
        <div data-api-unique-id='bookingmanagementview-skeleton-with-logic-rb11a7505c4db1f7d-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic'>
          <span data-api-unique-id='bookingmanagementview-skeleton-with-logic-rff42c3b473337720-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic'>Showing {currentRangeStart} to {currentRangeEnd} of {total} entries</span>
          <Select value={pageSize.toString()} onValueChange={handlePageSizeChange} disabled={isLoading} data-api-unique-id='bookingmanagementview-skeleton-with-logic-r58bd8770f877fe24-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic'>
            <SelectTrigger data-api-unique-id='bookingmanagementview-skeleton-with-logic-ra1d6b524f949ed44-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic'>
              <SelectValue placeholder="Items per page" data-api-unique-id='bookingmanagementview-skeleton-with-logic-r67e745469d481380-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic' />
            </SelectTrigger>
            <SelectContent data-api-unique-id='bookingmanagementview-skeleton-with-logic-rfe52a042643aa468-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic'>
              <SelectItem value="10" data-api-unique-id='bookingmanagementview-skeleton-with-logic-r714b4a65a6026bd2-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic'>10</SelectItem>
              <SelectItem value="20" data-api-unique-id='bookingmanagementview-skeleton-with-logic-r4438458cf18b6f24-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic'>20</SelectItem>
              <SelectItem value="50" data-api-unique-id='bookingmanagementview-skeleton-with-logic-raf89c9ae54714b0e-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic'>50</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div data-api-unique-id='bookingmanagementview-skeleton-with-logic-r221f3f61ce05f6c7-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic'>
          <Button onClick={() => handlePageChange(page - 1)} disabled={page <= 1 || isLoading} variant="outline" data-api-unique-id='bookingmanagementview-skeleton-with-logic-r281db58e1d421bc0-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic'>
            Previous
          </Button>
          <span data-api-unique-id='bookingmanagementview-skeleton-with-logic-r7b5fb165c5b41d81-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic'>Page {page} of {totalPages}</span>
          <Button onClick={() => handlePageChange(page + 1)} disabled={page >= totalPages || isLoading} variant="outline" data-api-unique-id='bookingmanagementview-skeleton-with-logic-r560c8181603c7d4b-s1412756806' data-api-unique-page-name='src/backend/components/BookingManagementView_skeleton_with_logic'>
            Next
          </Button>
        </div>
      </footer>
    </section>;
}