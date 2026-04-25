'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { CustomerManagement, BookingDetail } from '@/backend/route-params';
import type { MemberStatus, BookingStatus, CustomerListItem, CustomerDetail, GetCustomerListInput } from '@/backend/actions/CustomerManagement';
import { getCustomerList, getCustomerDetail, deleteCustomer } from '@/backend/actions/CustomerManagement';
import { toast } from "sonner";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow, Button, Input, Select, SelectContent, SelectItem, SelectTrigger, SelectValue, Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, Card, CardContent, CardHeader, CardTitle, Badge, Avatar, AvatarImage, AvatarFallback } from '@/backend/components/ui';

// ===== 枚举映射 =====
const STATUS_LABELS: Record<MemberStatus, string> = {
  ACTIVE: 'Active',
  DISABLED: 'Disabled'
};
const BOOKING_STATUS_LABELS: Record<BookingStatus, string> = {
  PENDING: 'Pending',
  CONFIRMED: 'Confirmed',
  ACTIVE: 'Active',
  COMPLETED: 'Completed',
  CANCELLED: 'Cancelled'
};
export default function CustomerManagementPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const params = CustomerManagement.getParams(searchParams);

  // ===== State =====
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

  // ===== Effects & API Calls =====
  const fetchList = useCallback(async () => {
    setIsListLoading(true);
    try {
      const input: GetCustomerListInput = {
        page,
        pageSize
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
      const data = await getCustomerDetail({
        member_id: memberId
      });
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

  // ===== Handlers =====
  const handleSearch = () => {
    setPage(1);
    if (searchInputValue.trim()) {
      CustomerManagement.navigateToSearch(router, {
        searchKeyword: searchInputValue.trim()
      });
    } else {
      CustomerManagement.navigateToDefault(router);
    }
  };
  const handleStatusFilterChange = (val: string) => {
    setStatusFilter(val as MemberStatus | 'ALL');
    setPage(1);
  };
  const handleViewProfile = (memberId: string) => {
    CustomerManagement.navigateToDetail(router, {
      memberId
    });
  };
  const handleCloseDrawer = () => {
    if (params.searchKeyword) {
      CustomerManagement.navigateToSearch(router, {
        searchKeyword: params.searchKeyword
      });
    } else {
      CustomerManagement.navigateToDefault(router);
    }
  };
  const handleDeleteCustomer = async (memberId: string) => {
    setIsDeleting(true);
    try {
      await deleteCustomer({
        member_id: memberId
      });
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
    BookingDetail.navigateToDetail(router, {
      bookingId
    });
  };

  // ===== Render Helpers =====
  const hasActiveBookingsInDetail = useMemo(() => {
    if (!detailData) return false;
    return detailData.bookings.some(b => b.booking_status === 'ACTIVE');
  }, [detailData]);
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));

  // ===== Render =====
  return <div data-api-unique-id='customermanagementview-skeleton-with-logic-r7fe870bc89f4de62-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
      {/* KPI Overview Cards */}
      <div data-api-unique-id='customermanagementview-skeleton-with-logic-rf0ffda3ff69c2a0f-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
        <Card data-api-unique-id='customermanagementview-skeleton-with-logic-rd3327f93d02cf022-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='customermanagementview-skeleton-with-logic-r6d3fea6db66452ff-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
            <CardTitle data-api-unique-id='customermanagementview-skeleton-with-logic-raf4c41511e541975-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>Total Customers</CardTitle>
          </CardHeader>
          <CardContent data-api-unique-id='customermanagementview-skeleton-with-logic-r4b6e2d781bc010e8-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
            {isListLoading ? <p data-api-unique-id='customermanagementview-skeleton-with-logic-r367462f8a71cf61b-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>Loading...</p> : <div data-api-unique-id='customermanagementview-skeleton-with-logic-r66904f7ee9947f3c-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>{totalCount}</div>}
          </CardContent>
        </Card>
      </div>

      {/* Operations Toolbar */}
      <div data-api-unique-id='customermanagementview-skeleton-with-logic-r86565c78717d8d3d-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
        <div data-api-unique-id='customermanagementview-skeleton-with-logic-r1045e74aa0410dd2-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
          <Input placeholder="Search by account, name, or email..." value={searchInputValue} onChange={e => setSearchInputValue(e.target.value)} data-api-unique-id='customermanagementview-skeleton-with-logic-ra619f6572bc111a4-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic' />
          <Button onClick={handleSearch} data-api-unique-id='customermanagementview-skeleton-with-logic-r5edc6dbb04581c00-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>Search</Button>
        </div>
        <div data-api-unique-id='customermanagementview-skeleton-with-logic-r4bfc87fba23efecb-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
          <Select value={statusFilter} onValueChange={handleStatusFilterChange} data-api-unique-id='customermanagementview-skeleton-with-logic-r76b99343ddec6c37-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
            <SelectTrigger data-api-unique-id='customermanagementview-skeleton-with-logic-re1bf04783c702c3f-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
              <SelectValue placeholder="Filter by Status" data-api-unique-id='customermanagementview-skeleton-with-logic-r623e85362ab8a9eb-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic' />
            </SelectTrigger>
            <SelectContent data-api-unique-id='customermanagementview-skeleton-with-logic-raad7b1dce044c7dc-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
              <SelectItem value="ALL" data-api-unique-id='customermanagementview-skeleton-with-logic-r83ac63b208bf8676-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>All Statuses</SelectItem>
              <SelectItem value="ACTIVE" data-api-unique-id='customermanagementview-skeleton-with-logic-rdd8da02933d1e931-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>{STATUS_LABELS.ACTIVE}</SelectItem>
              <SelectItem value="DISABLED" data-api-unique-id='customermanagementview-skeleton-with-logic-r8c9e61f07a7f3259-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>{STATUS_LABELS.DISABLED}</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div data-api-unique-id='customermanagementview-skeleton-with-logic-rcca903714e72f871-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
          <Button variant="outline" disabled data-api-unique-id='customermanagementview-skeleton-with-logic-r46478a5023875638-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>Export List</Button>
        </div>
      </div>

      {/* Main Data Grid Area */}
      <div data-api-unique-id='customermanagementview-skeleton-with-logic-r25e77f8b7b555ebb-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
        <Table data-api-unique-id='customermanagementview-skeleton-with-logic-r8d74dda10326e018-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
          <TableHeader data-api-unique-id='customermanagementview-skeleton-with-logic-re8648b6e6fdc916c-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
            <TableRow data-api-unique-id='customermanagementview-skeleton-with-logic-r31922bc37aa211c6-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
              <TableHead data-api-unique-id='customermanagementview-skeleton-with-logic-rf491ec5c0f6afea2-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>Customer</TableHead>
              <TableHead data-api-unique-id='customermanagementview-skeleton-with-logic-r8a11499f9d56d070-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>Contact Details</TableHead>
              <TableHead data-api-unique-id='customermanagementview-skeleton-with-logic-r2d8a1dbcc7f2757d-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>Status</TableHead>
              <TableHead data-api-unique-id='customermanagementview-skeleton-with-logic-r8b6018bcacb15993-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>Total Bookings</TableHead>
              <TableHead data-api-unique-id='customermanagementview-skeleton-with-logic-re5f9314d1f28585b-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>Registration Date</TableHead>
              <TableHead data-api-unique-id='customermanagementview-skeleton-with-logic-r1fffd34a6e72950d-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody data-api-unique-id='customermanagementview-skeleton-with-logic-rc0ca31e8ae2a54a4-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
            {isListLoading ? <TableRow data-api-unique-id='customermanagementview-skeleton-with-logic-r64fae2faf8aa9a3b-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
                <TableCell data-api-unique-id='customermanagementview-skeleton-with-logic-r90a43d80dc5a2b3d-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>Loading...</TableCell>
              </TableRow> : listData.length === 0 ? <TableRow data-api-unique-id='customermanagementview-skeleton-with-logic-r45dedb4d364eb3e3-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
                <TableCell data-api-unique-id='customermanagementview-skeleton-with-logic-r079b3a9a14af0cbd-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>No customers found.</TableCell>
              </TableRow> : listData.map((item, index) => <TableRow key={item.member_id} data-api-unique-id='customermanagementview-skeleton-with-logic-r5e3cde9219662d98-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic' data-api-in-loop='1'>
                  <TableCell data-api-unique-id='customermanagementview-skeleton-with-logic-r218d02d77f6a4706-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic' data-api-in-loop='1'>
                    <div data-api-unique-id='customermanagementview-skeleton-with-logic-r95d95b695f1b88d7-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic' data-api-in-loop='1'>
                      <Avatar data-api-unique-id='customermanagementview-skeleton-with-logic-r90948b8785b5d2ee-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic' data-api-in-loop='1'>
                        <AvatarImage src={item.member_avatarUrl || undefined} data-api-unique-id='customermanagementview-skeleton-with-logic-r128102ed8fc7fb3b-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic' data-api-in-loop='1' />
                        <AvatarFallback data-api-unique-id='customermanagementview-skeleton-with-logic-rf89ca0824aec761f-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic' data-api-in-loop='1'>{item.member_account.substring(0, 2).toUpperCase()}</AvatarFallback>
                      </Avatar>
                      <div data-api-unique-id='customermanagementview-skeleton-with-logic-ra34f68e166a44a69-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic' data-api-in-loop='1'>
                        <div data-api-unique-id='customermanagementview-skeleton-with-logic-rbe4c759427c7ad2e-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic' data-api-in-loop='1'>{item.member_name || 'No Name'}</div>
                        <div data-api-unique-id='customermanagementview-skeleton-with-logic-ra9379713788dc10c-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`listData-${index}-member_account`} data-api-map-var-name='item'>{item.member_account}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell data-api-unique-id='customermanagementview-skeleton-with-logic-r84a491cb2a32d164-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic' data-api-in-loop='1'>
                    <div data-api-unique-id='customermanagementview-skeleton-with-logic-r6d103e0120fe9cba-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`listData-${index}-member_email`} data-api-map-var-name='item'>{item.member_email}</div>
                    <div data-api-unique-id='customermanagementview-skeleton-with-logic-r3beb851e7499ba57-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic' data-api-in-loop='1'>{item.member_phone || 'N/A'}</div>
                  </TableCell>
                  <TableCell data-api-unique-id='customermanagementview-skeleton-with-logic-r1e7c60312ee107ff-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic' data-api-in-loop='1'>
                    <Badge variant={item.member_status === 'ACTIVE' ? 'default' : 'secondary'} data-api-unique-id='customermanagementview-skeleton-with-logic-r2937fafdf465e846-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic' data-api-in-loop='1'>
                      {STATUS_LABELS[item.member_status]}
                    </Badge>
                  </TableCell>
                  <TableCell data-api-unique-id='customermanagementview-skeleton-with-logic-r7952065314028c68-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`listData-${index}-member_totalBookings`} data-api-map-var-name='item'>{item.member_totalBookings}</TableCell>
                  <TableCell data-api-unique-id='customermanagementview-skeleton-with-logic-r1c794c6870e5396e-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic' data-api-in-loop='1'>{new Date(item.member_createdAt).toLocaleDateString()}</TableCell>
                  <TableCell data-api-unique-id='customermanagementview-skeleton-with-logic-r663da1b24ec40f09-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic' data-api-in-loop='1'>
                    <Button variant="outline" size="sm" onClick={() => handleViewProfile(item.member_id)} data-api-unique-id='customermanagementview-skeleton-with-logic-r6b2a372f07eefc06-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic' data-api-in-loop='1'>
                      View Profile
                    </Button>
                    <Button variant="destructive" size="sm" disabled={isDeleting} onClick={() => handleDeleteCustomer(item.member_id)} data-api-unique-id='customermanagementview-skeleton-with-logic-r1135567872ea6f72-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic' data-api-in-loop='1'>
                      Delete
                    </Button>
                  </TableCell>
                </TableRow>)}
          </TableBody>
        </Table>

        {/* Pagination Bar */}
        <div data-api-unique-id='customermanagementview-skeleton-with-logic-r8cfb9dcc0a5b15db-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
          <Button variant="outline" disabled={page <= 1 || isListLoading} onClick={() => setPage(p => p - 1)} data-api-unique-id='customermanagementview-skeleton-with-logic-r2821b8ab461f9bef-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
            Previous
          </Button>
          <span data-api-unique-id='customermanagementview-skeleton-with-logic-re0723a6983b0fc45-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>Page {page} of {totalPages}</span>
          <Button variant="outline" disabled={page >= totalPages || isListLoading} onClick={() => setPage(p => p + 1)} data-api-unique-id='customermanagementview-skeleton-with-logic-r9481d886ed51a684-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
            Next
          </Button>
        </div>
      </div>

      {/* Customer Detail Drawer */}
      <Sheet open={!!params.memberId} onOpenChange={open => {
      if (!open) handleCloseDrawer();
    }} data-api-unique-id='customermanagementview-skeleton-with-logic-r5025c1a9aa85c893-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
        <SheetContent data-api-unique-id='customermanagementview-skeleton-with-logic-r039bcaefe9f71a0b-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
          <SheetHeader data-api-unique-id='customermanagementview-skeleton-with-logic-r74116abd79009620-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
            <SheetTitle data-api-unique-id='customermanagementview-skeleton-with-logic-re220cfd09081735e-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>Customer Profile</SheetTitle>
            <SheetDescription data-api-unique-id='customermanagementview-skeleton-with-logic-ra4a4544b2186b169-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>Detailed customer information and booking history.</SheetDescription>
          </SheetHeader>

          {isDetailLoading ? <div data-api-unique-id='customermanagementview-skeleton-with-logic-ra77e1b2227ef3e49-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>Loading details...</div> : !detailData ? <div data-api-unique-id='customermanagementview-skeleton-with-logic-rf410db4a343d205b-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>Customer not found or failed to load.</div> : <div data-api-unique-id='customermanagementview-skeleton-with-logic-rc90902afebe783b8-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
              {/* Profile Intelligence Card */}
              <Card data-api-unique-id='customermanagementview-skeleton-with-logic-r52d73c8497dba9a1-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
                <CardHeader data-api-unique-id='customermanagementview-skeleton-with-logic-ree4dc2f49a59722d-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
                  <CardTitle data-api-unique-id='customermanagementview-skeleton-with-logic-r6e608e83e09d5bee-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>Profile Summary</CardTitle>
                </CardHeader>
                <CardContent data-api-unique-id='customermanagementview-skeleton-with-logic-r626a41e65d54ebb9-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
                  <div data-api-unique-id='customermanagementview-skeleton-with-logic-rda01aa370d84c8bd-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
                    <Avatar data-api-unique-id='customermanagementview-skeleton-with-logic-r7fa32c3be1506793-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
                      <AvatarImage src={detailData.member_avatarUrl || undefined} data-api-unique-id='customermanagementview-skeleton-with-logic-r546eb42c98a94107-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic' />
                      <AvatarFallback data-api-unique-id='customermanagementview-skeleton-with-logic-r3a43ed5eaeb5e615-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>{detailData.member_account.substring(0, 2).toUpperCase()}</AvatarFallback>
                    </Avatar>
                    <Badge variant={detailData.member_status === 'ACTIVE' ? 'default' : 'secondary'} data-api-unique-id='customermanagementview-skeleton-with-logic-r14c8737b57f702c8-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
                      {STATUS_LABELS[detailData.member_status]}
                    </Badge>
                  </div>
                  <div data-api-unique-id='customermanagementview-skeleton-with-logic-rb367a95ed23a0087-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
                    <p data-api-unique-id='customermanagementview-skeleton-with-logic-rc5b1eb7c1f0ed111-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>Name: {detailData.member_name || 'N/A'}</p>
                    <p data-api-unique-id='customermanagementview-skeleton-with-logic-r9412279ed091fd3b-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>Account ID: {detailData.member_account}</p>
                    <p data-api-unique-id='customermanagementview-skeleton-with-logic-r2f9f1fc1af34cb3b-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>Email: {detailData.member_email}</p>
                    <p data-api-unique-id='customermanagementview-skeleton-with-logic-r98821d0e7ca0b591-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>Phone: {detailData.member_phone || 'N/A'}</p>
                    <p data-api-unique-id='customermanagementview-skeleton-with-logic-rc0107b6532df0e13-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>Registered: {new Date(detailData.member_createdAt).toLocaleDateString()}</p>
                  </div>
                </CardContent>
              </Card>

              {/* Booking History Section */}
              <div data-api-unique-id='customermanagementview-skeleton-with-logic-rfdeb773450deeba7-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
                <h3 data-api-unique-id='customermanagementview-skeleton-with-logic-r64c196c1d2511b4e-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>Booking Records</h3>
                {detailData.bookings.length === 0 ? <p data-api-unique-id='customermanagementview-skeleton-with-logic-r44180e08cc6a7cfc-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>No booking history.</p> : <div data-api-unique-id='customermanagementview-skeleton-with-logic-r4513764fef435f07-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
                    {detailData.bookings.map((booking, index) => <Card key={booking.booking_id} data-api-unique-id='customermanagementview-skeleton-with-logic-r904ec6884948dcb7-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic' data-api-in-loop='1'>
                        <CardContent data-api-unique-id='customermanagementview-skeleton-with-logic-rff44bb3f862d887d-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic' data-api-in-loop='1'>
                          <p data-api-unique-id='customermanagementview-skeleton-with-logic-red01185c198d2b50-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`detailData.bookings-${index}-booking_code`} data-api-map-var-name='booking'>Code: {booking.booking_code}</p>
                          <p data-api-unique-id='customermanagementview-skeleton-with-logic-r1da754fae8fb7bdc-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`detailData.bookings-${index}-car_modelName`} data-api-map-var-name='booking'>Car: {booking.car_modelName}</p>
                          <p data-api-unique-id='customermanagementview-skeleton-with-logic-rdc37e36f298cf373-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic' data-api-in-loop='1'>
                            Duration: {new Date(booking.booking_pickupDate).toLocaleDateString()} - {new Date(booking.booking_returnDate).toLocaleDateString()}
                          </p>
                          <p data-api-unique-id='customermanagementview-skeleton-with-logic-r91443acbfdc277f8-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic' data-api-in-loop='1'>Total Price: €{booking.booking_totalPrice.toFixed(2)}</p>
                          <Badge variant="outline" data-api-unique-id='customermanagementview-skeleton-with-logic-recba80bdff80ca70-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic' data-api-in-loop='1'>{BOOKING_STATUS_LABELS[booking.booking_status]}</Badge>
                          <Button size="sm" onClick={() => handleViewBooking(booking.booking_id)} data-api-unique-id='customermanagementview-skeleton-with-logic-r7f1dc1f2be44b1df-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic' data-api-in-loop='1'>
                            View Booking Detail
                          </Button>
                        </CardContent>
                      </Card>)}
                  </div>}
              </div>

              {/* Danger Zone Section */}
              <div data-api-unique-id='customermanagementview-skeleton-with-logic-r0a3f0eb1d5e907a8-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
                <Button variant="destructive" disabled={hasActiveBookingsInDetail || isDeleting} onClick={() => handleDeleteCustomer(detailData.member_id)} data-api-unique-id='customermanagementview-skeleton-with-logic-rc087e6486fa50edc-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>
                  Delete Customer Account
                </Button>
                {hasActiveBookingsInDetail && <p data-api-unique-id='customermanagementview-skeleton-with-logic-ree734223a00f38c0-s3632889047' data-api-unique-page-name='src/backend/components/CustomerManagementView_skeleton_with_logic'>Cannot delete customer with active bookings.</p>}
              </div>
            </div>}
        </SheetContent>
      </Sheet>
    </div>;
}