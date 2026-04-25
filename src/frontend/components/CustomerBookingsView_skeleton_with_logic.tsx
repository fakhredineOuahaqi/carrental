'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { CustomerBookings, CustomerBookingDetail } from '@/frontend/route-params';
import type { CustomerBookingItem, CustomerBookingFilterStatus, CustomerBookingStatus } from '@/frontend/actions/CustomerBookings';
import { getCustomerBookings } from '@/frontend/actions/CustomerBookings';
import { toast } from 'sonner';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

// ===== Enums Mapping =====
const FILTER_STATUS_LABELS: Record<CustomerBookingFilterStatus, string> = {
  ALL: 'ALL',
  PENDING: 'PENDING',
  CONFIRMED: 'CONFIRMED',
  ACTIVE: 'ACTIVE',
  COMPLETED: 'COMPLETED',
  CANCELLED: 'CANCELLED'
};
const STATUS_BADGE_VARIANTS: Record<CustomerBookingStatus, 'default' | 'secondary' | 'destructive' | 'outline'> = {
  PENDING: 'secondary',
  CONFIRMED: 'default',
  ACTIVE: 'default',
  COMPLETED: 'outline',
  CANCELLED: 'destructive'
};
const PAGE_SIZE = 10;
const ALL_FILTER_KEYS: CustomerBookingFilterStatus[] = ['ALL', 'PENDING', 'CONFIRMED', 'ACTIVE', 'COMPLETED', 'CANCELLED'];
export default function CustomerBookingsPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    status: urlStatus
  } = CustomerBookings.getParams(searchParams);

  // Determine current active status from URL param
  const activeStatus = useMemo<CustomerBookingFilterStatus>(() => {
    const uppercaseStatus = (urlStatus || '').toUpperCase() as CustomerBookingFilterStatus;
    return ALL_FILTER_KEYS.includes(uppercaseStatus) ? uppercaseStatus : 'ALL';
  }, [urlStatus]);

  // ===== State =====
  const [list, setList] = useState<CustomerBookingItem[]>([]);
  const [total, setTotal] = useState<number>(0);
  const [page, setPage] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(true);

  // Derived state
  const totalPages = useMemo(() => Math.max(1, Math.ceil(total / PAGE_SIZE)), [total]);

  // ===== Handlers =====
  const loadData = useCallback(async (currentStatus: CustomerBookingFilterStatus, currentPage: number) => {
    setLoading(true);
    try {
      const data = await getCustomerBookings({
        status: currentStatus,
        page: currentPage,
        page_size: PAGE_SIZE
      });
      setList(data.list);
      setTotal(data.total);
    } catch (error: unknown) {
      const err = error as Error;
      toast.error(err.message || 'Failed to fetch bookings');
    } finally {
      setLoading(false);
    }
  }, []);
  const handleTabChange = useCallback((newStatus: string) => {
    // Navigating via URL keeps the UI logically bound to route
    CustomerBookings.navigateWithStatus(router, {
      status: newStatus
    });
  }, [router]);
  const handleViewDetails = useCallback((bookingId: string) => {
    CustomerBookingDetail.navigateWithBookingId(router, {
      bookingId
    });
  }, [router]);
  const handlePrevPage = useCallback(() => {
    setPage(p => Math.max(1, p - 1));
  }, []);
  const handleNextPage = useCallback(() => {
    setPage(p => Math.min(totalPages, p + 1));
  }, [totalPages]);

  // ===== Effects =====
  useEffect(() => {
    loadData(activeStatus, page);
  }, [loadData, activeStatus, page]);

  // Helper function to format date strings for display
  const formatDateForDisplay = useCallback((isoString: string) => {
    if (!isoString) return '';
    return new Date(isoString).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
  }, []);

  // ===== Render =====
  return <main data-api-unique-id='customerbookingsview-skeleton-with-logic-r594b386a0a08cfb5-s2625536399' data-api-unique-page-name='src/frontend/components/CustomerBookingsView_skeleton_with_logic'>
      {/* 1. Page Header [Hero Section] */}
      <section data-api-unique-id='customerbookingsview-skeleton-with-logic-r6e9ecb21c8f305e0-s2625536399' data-api-unique-page-name='src/frontend/components/CustomerBookingsView_skeleton_with_logic'>
        <header data-api-unique-id='customerbookingsview-skeleton-with-logic-rfca3920f43607719-s2625536399' data-api-unique-page-name='src/frontend/components/CustomerBookingsView_skeleton_with_logic'>
          <h1 data-api-unique-id='customerbookingsview-skeleton-with-logic-rca2d146b74eb0300-s2625536399' data-api-unique-page-name='src/frontend/components/CustomerBookingsView_skeleton_with_logic'>MY RESERVATIONS</h1>
          <p data-api-unique-id='customerbookingsview-skeleton-with-logic-r90381ab0f2f90eaa-s2625536399' data-api-unique-page-name='src/frontend/components/CustomerBookingsView_skeleton_with_logic'>Manage your premium fleet bookings, view itineraries, and track rental lifecycles.</p>
        </header>
      </section>

      {/* 2. Control Deck (Status Filters) */}
      <section data-api-unique-id='customerbookingsview-skeleton-with-logic-r5bb4fafd27bdcf75-s2625536399' data-api-unique-page-name='src/frontend/components/CustomerBookingsView_skeleton_with_logic'>
        <Tabs value={activeStatus} onValueChange={handleTabChange} data-api-unique-id='customerbookingsview-skeleton-with-logic-re2b78848e6eeedb8-s2625536399' data-api-unique-page-name='src/frontend/components/CustomerBookingsView_skeleton_with_logic'>
          <TabsList data-api-unique-id='customerbookingsview-skeleton-with-logic-r4a9204cef189e79d-s2625536399' data-api-unique-page-name='src/frontend/components/CustomerBookingsView_skeleton_with_logic'>
            {ALL_FILTER_KEYS.map((key, index) => <TabsTrigger key={key} value={key} data-api-unique-id='customerbookingsview-skeleton-with-logic-r39cb71b20fb5b4b7-s2625536399' data-api-unique-page-name='src/frontend/components/CustomerBookingsView_skeleton_with_logic' data-api-in-loop='1'>
                {FILTER_STATUS_LABELS[key]}
              </TabsTrigger>)}
          </TabsList>
        </Tabs>
      </section>

      {/* 3. The Fleet Bookings Grid (Main Data List) */}
      <section data-api-unique-id='customerbookingsview-skeleton-with-logic-r1175950a8330a59a-s2625536399' data-api-unique-page-name='src/frontend/components/CustomerBookingsView_skeleton_with_logic'>
        {loading ? <div data-api-unique-id='customerbookingsview-skeleton-with-logic-r383255ac72e0af1e-s2625536399' data-api-unique-page-name='src/frontend/components/CustomerBookingsView_skeleton_with_logic'>
            <p data-api-unique-id='customerbookingsview-skeleton-with-logic-r0ad98ca53b1e25f1-s2625536399' data-api-unique-page-name='src/frontend/components/CustomerBookingsView_skeleton_with_logic'>Loading reservations...</p>
          </div> : list.length === 0 ? <div data-api-unique-id='customerbookingsview-skeleton-with-logic-r43c4ade5021e95d2-s2625536399' data-api-unique-page-name='src/frontend/components/CustomerBookingsView_skeleton_with_logic'>
            <h3 data-api-unique-id='customerbookingsview-skeleton-with-logic-rf0a43ff68e85b212-s2625536399' data-api-unique-page-name='src/frontend/components/CustomerBookingsView_skeleton_with_logic'>NO RESERVATIONS FOUND</h3>
            <p data-api-unique-id='customerbookingsview-skeleton-with-logic-r028052297ec4ca7b-s2625536399' data-api-unique-page-name='src/frontend/components/CustomerBookingsView_skeleton_with_logic'>Your selected fleet lifecycle criteria yielded no results.</p>
          </div> : <Table data-api-unique-id='customerbookingsview-skeleton-with-logic-r6c36aeaa7dad532e-s2625536399' data-api-unique-page-name='src/frontend/components/CustomerBookingsView_skeleton_with_logic'>
            <TableHeader data-api-unique-id='customerbookingsview-skeleton-with-logic-r5814655dd8e6db77-s2625536399' data-api-unique-page-name='src/frontend/components/CustomerBookingsView_skeleton_with_logic'>
              <TableRow data-api-unique-id='customerbookingsview-skeleton-with-logic-r2df45538f17c54ab-s2625536399' data-api-unique-page-name='src/frontend/components/CustomerBookingsView_skeleton_with_logic'>
                <TableHead data-api-unique-id='customerbookingsview-skeleton-with-logic-r51aad11076619841-s2625536399' data-api-unique-page-name='src/frontend/components/CustomerBookingsView_skeleton_with_logic'>VEHICLE</TableHead>
                <TableHead data-api-unique-id='customerbookingsview-skeleton-with-logic-r982d74d14f07b055-s2625536399' data-api-unique-page-name='src/frontend/components/CustomerBookingsView_skeleton_with_logic'>REFERENCE</TableHead>
                <TableHead data-api-unique-id='customerbookingsview-skeleton-with-logic-rfc7c9799a363e0c2-s2625536399' data-api-unique-page-name='src/frontend/components/CustomerBookingsView_skeleton_with_logic'>ITINERARY</TableHead>
                <TableHead data-api-unique-id='customerbookingsview-skeleton-with-logic-r06e7b205918c8ab5-s2625536399' data-api-unique-page-name='src/frontend/components/CustomerBookingsView_skeleton_with_logic'>STATUS</TableHead>
                <TableHead data-api-unique-id='customerbookingsview-skeleton-with-logic-ra4c6c67e00639555-s2625536399' data-api-unique-page-name='src/frontend/components/CustomerBookingsView_skeleton_with_logic'>TOTAL</TableHead>
                <TableHead data-api-unique-id='customerbookingsview-skeleton-with-logic-r12ea8482740a705b-s2625536399' data-api-unique-page-name='src/frontend/components/CustomerBookingsView_skeleton_with_logic'>ACTION</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody data-api-unique-id='customerbookingsview-skeleton-with-logic-re030de9b62cf0ce3-s2625536399' data-api-unique-page-name='src/frontend/components/CustomerBookingsView_skeleton_with_logic'>
              {list.map((item, index) => <TableRow key={item.booking_id} data-api-unique-id='customerbookingsview-skeleton-with-logic-r60948b8043d6ef7f-s2625536399' data-api-unique-page-name='src/frontend/components/CustomerBookingsView_skeleton_with_logic' data-api-in-loop='1'>
                  <TableCell data-api-unique-id='customerbookingsview-skeleton-with-logic-r606a59aaabd5f12b-s2625536399' data-api-unique-page-name='src/frontend/components/CustomerBookingsView_skeleton_with_logic' data-api-in-loop='1'>
                    <div data-api-unique-id='customerbookingsview-skeleton-with-logic-r272e429fa6e8cde5-s2625536399' data-api-unique-page-name='src/frontend/components/CustomerBookingsView_skeleton_with_logic' data-api-in-loop='1'>
                      {/* Using standard img for cinematic car image requirement */}
                      <img src={item.car_primary_image_url} alt={item.car_model_name} data-api-unique-id='customerbookingsview-skeleton-with-logic-rcc8d5f7211e665f0-s2625536399' data-api-unique-page-name='src/frontend/components/CustomerBookingsView_skeleton_with_logic' data-api-in-loop='1' />
                      <span data-api-unique-id='customerbookingsview-skeleton-with-logic-r0f47fbabce019956-s2625536399' data-api-unique-page-name='src/frontend/components/CustomerBookingsView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-car_model_name`} data-api-map-var-name='item'>{item.car_model_name}</span>
                    </div>
                  </TableCell>
                  <TableCell data-api-unique-id='customerbookingsview-skeleton-with-logic-redeef65c00eab0f1-s2625536399' data-api-unique-page-name='src/frontend/components/CustomerBookingsView_skeleton_with_logic' data-api-in-loop='1'>
                    <span data-api-unique-id='customerbookingsview-skeleton-with-logic-r8f078a3c19476dac-s2625536399' data-api-unique-page-name='src/frontend/components/CustomerBookingsView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-booking_code`} data-api-map-var-name='item'>{item.booking_code}</span>
                  </TableCell>
                  <TableCell data-api-unique-id='customerbookingsview-skeleton-with-logic-r14b711d049afe13f-s2625536399' data-api-unique-page-name='src/frontend/components/CustomerBookingsView_skeleton_with_logic' data-api-in-loop='1'>
                    <div data-api-unique-id='customerbookingsview-skeleton-with-logic-r8c4bd5e6a2142f34-s2625536399' data-api-unique-page-name='src/frontend/components/CustomerBookingsView_skeleton_with_logic' data-api-in-loop='1'>
                      <div data-api-unique-id='customerbookingsview-skeleton-with-logic-r5d5916a14e96897f-s2625536399' data-api-unique-page-name='src/frontend/components/CustomerBookingsView_skeleton_with_logic' data-api-in-loop='1'>
                        <span data-api-unique-id='customerbookingsview-skeleton-with-logic-r20d4bb108a5b2ff9-s2625536399' data-api-unique-page-name='src/frontend/components/CustomerBookingsView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-pickup_location_name`} data-api-map-var-name='item'>{item.pickup_location_name}</span>
                        <span data-api-unique-id='customerbookingsview-skeleton-with-logic-r02033b543285c951-s2625536399' data-api-unique-page-name='src/frontend/components/CustomerBookingsView_skeleton_with_logic' data-api-in-loop='1'> | </span>
                        <span data-api-unique-id='customerbookingsview-skeleton-with-logic-r3c419c302460d535-s2625536399' data-api-unique-page-name='src/frontend/components/CustomerBookingsView_skeleton_with_logic' data-api-in-loop='1'>{formatDateForDisplay(item.booking_pickup_date)}</span>
                      </div>
                      <div data-api-unique-id='customerbookingsview-skeleton-with-logic-r83ec4aee8d47f7a9-s2625536399' data-api-unique-page-name='src/frontend/components/CustomerBookingsView_skeleton_with_logic' data-api-in-loop='1'>
                        <span data-api-unique-id='customerbookingsview-skeleton-with-logic-r09c9688d348a356a-s2625536399' data-api-unique-page-name='src/frontend/components/CustomerBookingsView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-dropoff_location_name`} data-api-map-var-name='item'>{item.dropoff_location_name}</span>
                        <span data-api-unique-id='customerbookingsview-skeleton-with-logic-r2f53a830a04bf3e3-s2625536399' data-api-unique-page-name='src/frontend/components/CustomerBookingsView_skeleton_with_logic' data-api-in-loop='1'> | </span>
                        <span data-api-unique-id='customerbookingsview-skeleton-with-logic-r79a8cddc558c9153-s2625536399' data-api-unique-page-name='src/frontend/components/CustomerBookingsView_skeleton_with_logic' data-api-in-loop='1'>{formatDateForDisplay(item.booking_return_date)}</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell data-api-unique-id='customerbookingsview-skeleton-with-logic-r5728d603987d6133-s2625536399' data-api-unique-page-name='src/frontend/components/CustomerBookingsView_skeleton_with_logic' data-api-in-loop='1'>
                    <Badge variant={STATUS_BADGE_VARIANTS[item.booking_status]} data-api-unique-id='customerbookingsview-skeleton-with-logic-r8975e655246cccd8-s2625536399' data-api-unique-page-name='src/frontend/components/CustomerBookingsView_skeleton_with_logic' data-api-in-loop='1'>
                      {FILTER_STATUS_LABELS[item.booking_status as CustomerBookingFilterStatus]}
                    </Badge>
                  </TableCell>
                  <TableCell data-api-unique-id='customerbookingsview-skeleton-with-logic-r86b9a71df975ccb3-s2625536399' data-api-unique-page-name='src/frontend/components/CustomerBookingsView_skeleton_with_logic' data-api-in-loop='1'>
                    <span data-api-unique-id='customerbookingsview-skeleton-with-logic-r5d586df3fa254651-s2625536399' data-api-unique-page-name='src/frontend/components/CustomerBookingsView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-booking_total_price`} data-api-map-var-name='item'>€ {item.booking_total_price}</span>
                  </TableCell>
                  <TableCell data-api-unique-id='customerbookingsview-skeleton-with-logic-r6576eb210970e82f-s2625536399' data-api-unique-page-name='src/frontend/components/CustomerBookingsView_skeleton_with_logic' data-api-in-loop='1'>
                    <Button onClick={() => handleViewDetails(item.booking_id)} data-api-unique-id='customerbookingsview-skeleton-with-logic-re0576871a59065f4-s2625536399' data-api-unique-page-name='src/frontend/components/CustomerBookingsView_skeleton_with_logic' data-api-in-loop='1'>
                      VIEW DETAILS
                    </Button>
                  </TableCell>
                </TableRow>)}
            </TableBody>
          </Table>}
      </section>

      {/* 4. Pagination System */}
      <section data-api-unique-id='customerbookingsview-skeleton-with-logic-raa97c040ae429d76-s2625536399' data-api-unique-page-name='src/frontend/components/CustomerBookingsView_skeleton_with_logic'>
        <Button variant="outline" disabled={page <= 1 || loading} onClick={handlePrevPage} data-api-unique-id='customerbookingsview-skeleton-with-logic-raeb09ff8a6c3041b-s2625536399' data-api-unique-page-name='src/frontend/components/CustomerBookingsView_skeleton_with_logic'>
          PREV
        </Button>
        
        <div data-api-unique-id='customerbookingsview-skeleton-with-logic-r7eff0a8cb466363c-s2625536399' data-api-unique-page-name='src/frontend/components/CustomerBookingsView_skeleton_with_logic'>
          <span data-api-unique-id='customerbookingsview-skeleton-with-logic-rc915fef2cb070824-s2625536399' data-api-unique-page-name='src/frontend/components/CustomerBookingsView_skeleton_with_logic'>{page}</span> / <span data-api-unique-id='customerbookingsview-skeleton-with-logic-r439729554e07831f-s2625536399' data-api-unique-page-name='src/frontend/components/CustomerBookingsView_skeleton_with_logic'>{totalPages}</span>
        </div>

        <Button variant="outline" disabled={page >= totalPages || loading} onClick={handleNextPage} data-api-unique-id='customerbookingsview-skeleton-with-logic-r4e63ef5d083067f8-s2625536399' data-api-unique-page-name='src/frontend/components/CustomerBookingsView_skeleton_with_logic'>
          NEXT
        </Button>
      </section>
    </main>;
}