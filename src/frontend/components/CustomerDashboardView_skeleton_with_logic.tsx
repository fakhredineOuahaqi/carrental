'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { Fleet, CustomerBookingDetail } from '@/frontend/route-params';
import type { BookingStatus, RecentBookingItem, GetDashboardStatsOutput } from '@/frontend/actions/CustomerDashboard';
import { getDashboardStats, getRecentBookings } from '@/frontend/actions/CustomerDashboard';
import { toast } from "sonner";
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';

// ===== 枚举映射 =====
const STATUS_LABELS: Record<BookingStatus, string> = {
  PENDING: 'Pending',
  CONFIRMED: 'Confirmed',
  ACTIVE: 'Active',
  COMPLETED: 'Completed',
  CANCELLED: 'Cancelled'
};
const PAGE_SIZE = 10;
export default function CustomerDashboardPage() {
  const router = useRouter();

  // ===== State =====
  const [stats, setStats] = useState<GetDashboardStatsOutput | null>(null);
  const [statsLoading, setStatsLoading] = useState<boolean>(true);
  const [bookings, setBookings] = useState<RecentBookingItem[]>([]);
  const [totalBookings, setTotalBookings] = useState<number>(0);
  const [page, setPage] = useState<number>(1);
  const [bookingsLoading, setBookingsLoading] = useState<boolean>(true);

  // ===== Handlers =====
  const loadStats = useCallback(async () => {
    try {
      setStatsLoading(true);
      const data = await getDashboardStats();
      setStats(data);
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message);
      }
    } finally {
      setStatsLoading(false);
    }
  }, []);
  const loadBookings = useCallback(async (currentPage: number) => {
    try {
      setBookingsLoading(true);
      const data = await getRecentBookings({
        page: currentPage,
        page_size: PAGE_SIZE
      });
      setBookings(data.list);
      setTotalBookings(data.total);
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message);
      }
    } finally {
      setBookingsLoading(false);
    }
  }, []);
  const handleBrowseFleet = () => {
    Fleet.navigateToDefault(router);
  };
  const handleQuickView = (bookingId: string) => {
    CustomerBookingDetail.navigateWithBookingId(router, {
      bookingId
    });
  };
  const handlePrevPage = () => {
    if (page > 1) {
      setPage(prev => prev - 1);
    }
  };
  const handleNextPage = () => {
    if (page * PAGE_SIZE < totalBookings) {
      setPage(prev => prev + 1);
    }
  };

  // ===== Effects =====
  useEffect(() => {
    loadStats();
  }, [loadStats]);
  useEffect(() => {
    loadBookings(page);
  }, [page, loadBookings]);

  // ===== Render =====
  return <article data-api-unique-id='customerdashboardview-skeleton-with-logic-r384275950b82d923-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic'>
      <section data-api-unique-id='customerdashboardview-skeleton-with-logic-r529d735700512bc3-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic'>
        <div data-api-unique-id='customerdashboardview-skeleton-with-logic-r2e78f549d3e118b1-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic'>
          {statsLoading ? <Skeleton data-api-unique-id='customerdashboardview-skeleton-with-logic-r81150dc99794c4b7-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic' /> : stats ? <>
              <h2 data-api-unique-id='customerdashboardview-skeleton-with-logic-r96d8891bba023e3f-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic'>Welcome to the driver's seat, {stats.memberName || 'Customer'}</h2>
              <p data-api-unique-id='customerdashboardview-skeleton-with-logic-r4b086f0f182e139c-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic'>Your Moroccan journeys and premium reservations at a glance.</p>
            </> : <>
              <h2 data-api-unique-id='customerdashboardview-skeleton-with-logic-r22ff1dbdb16718c7-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic'>Welcome to the driver's seat</h2>
              <p data-api-unique-id='customerdashboardview-skeleton-with-logic-rc0266bc47f51e960-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic'>Your Moroccan journeys and premium reservations at a glance.</p>
            </>}
        </div>
        <div data-api-unique-id='customerdashboardview-skeleton-with-logic-r1a91a3b63a0369ec-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic'>
          <Button onClick={handleBrowseFleet} data-api-unique-id='customerdashboardview-skeleton-with-logic-r8e90bed035d93dd4-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic'>
            Browse Premium Fleet
          </Button>
        </div>
      </section>

      <section data-api-unique-id='customerdashboardview-skeleton-with-logic-r27b8b5dc085ce357-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic'>
        {statsLoading ? <div data-api-unique-id='customerdashboardview-skeleton-with-logic-r8106ef655023d384-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic'>
            <Skeleton data-api-unique-id='customerdashboardview-skeleton-with-logic-ree760b15c55f272f-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic' />
            <Skeleton data-api-unique-id='customerdashboardview-skeleton-with-logic-r7463331be333e8e1-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic' />
            <Skeleton data-api-unique-id='customerdashboardview-skeleton-with-logic-rbd797df064506946-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic' />
            <Skeleton data-api-unique-id='customerdashboardview-skeleton-with-logic-rbe45ea51e1c10adc-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic' />
          </div> : stats ? <div data-api-unique-id='customerdashboardview-skeleton-with-logic-re6d6be45224a13e4-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic'>
            <Card data-api-unique-id='customerdashboardview-skeleton-with-logic-rb91eaa3f8d7b445b-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic'>
              <CardHeader data-api-unique-id='customerdashboardview-skeleton-with-logic-r4fb83f068d869f03-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic'>
                <CardTitle data-api-unique-id='customerdashboardview-skeleton-with-logic-r6d355a6ca52a3172-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic'>Active Bookings</CardTitle>
              </CardHeader>
              <CardContent data-api-unique-id='customerdashboardview-skeleton-with-logic-r4c1d6e57438ebcb1-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic'>
                <p data-api-unique-id='customerdashboardview-skeleton-with-logic-r3173f29a10f02d30-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic'>{stats.activeCount}</p>
              </CardContent>
            </Card>

            <Card data-api-unique-id='customerdashboardview-skeleton-with-logic-rdafd36caebfa9415-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic'>
              <CardHeader data-api-unique-id='customerdashboardview-skeleton-with-logic-r7e381e2b341ea05d-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic'>
                <CardTitle data-api-unique-id='customerdashboardview-skeleton-with-logic-r519532b91e000663-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic'>Completed Rentals</CardTitle>
              </CardHeader>
              <CardContent data-api-unique-id='customerdashboardview-skeleton-with-logic-r3c637e3d1a58f652-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic'>
                <p data-api-unique-id='customerdashboardview-skeleton-with-logic-r2c55e9fc73209d55-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic'>{stats.completedCount}</p>
              </CardContent>
            </Card>

            <Card data-api-unique-id='customerdashboardview-skeleton-with-logic-rf129629a10ab07c0-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic'>
              <CardHeader data-api-unique-id='customerdashboardview-skeleton-with-logic-r4940614efa9b7f34-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic'>
                <CardTitle data-api-unique-id='customerdashboardview-skeleton-with-logic-ra77ff28d1aad8b3c-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic'>Cancelled Bookings</CardTitle>
              </CardHeader>
              <CardContent data-api-unique-id='customerdashboardview-skeleton-with-logic-rbdde2550b8b74a24-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic'>
                <p data-api-unique-id='customerdashboardview-skeleton-with-logic-rb7d8e8c4f680d2ef-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic'>{stats.cancelledCount}</p>
              </CardContent>
            </Card>

            <Card data-api-unique-id='customerdashboardview-skeleton-with-logic-r0eb7f80579ec807f-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic'>
              <CardHeader data-api-unique-id='customerdashboardview-skeleton-with-logic-r80f96ab2081da1ce-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic'>
                <CardTitle data-api-unique-id='customerdashboardview-skeleton-with-logic-rf20bca7bc6c97d0c-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic'>Total Bookings</CardTitle>
              </CardHeader>
              <CardContent data-api-unique-id='customerdashboardview-skeleton-with-logic-r9ae3033b049b4a0e-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic'>
                <p data-api-unique-id='customerdashboardview-skeleton-with-logic-r3dbb4cecf3524e1f-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic'>{stats.totalCount}</p>
              </CardContent>
            </Card>
          </div> : <div data-api-unique-id='customerdashboardview-skeleton-with-logic-r0d0b65172cafe00f-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic'>No statistics data available.</div>}
      </section>

      <section data-api-unique-id='customerdashboardview-skeleton-with-logic-rd33269e643490b5f-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic'>
        <header data-api-unique-id='customerdashboardview-skeleton-with-logic-r9ea4b601755f0a36-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic'>
          <h3 data-api-unique-id='customerdashboardview-skeleton-with-logic-rc2e64e97c0ccfefc-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic'>Recent Bookings</h3>
        </header>
        <div data-api-unique-id='customerdashboardview-skeleton-with-logic-rbc4f4aced0c79cee-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic'>
          {bookingsLoading ? <div data-api-unique-id='customerdashboardview-skeleton-with-logic-r67df955190980dee-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic'>
              <Skeleton data-api-unique-id='customerdashboardview-skeleton-with-logic-rbc0c9d67fd29ed55-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic' />
              <Skeleton data-api-unique-id='customerdashboardview-skeleton-with-logic-rad4e9c3ca83f4187-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic' />
              <Skeleton data-api-unique-id='customerdashboardview-skeleton-with-logic-r7740daa2fbb1acab-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic' />
            </div> : bookings.length > 0 ? <>
              <Table data-api-unique-id='customerdashboardview-skeleton-with-logic-rce54dd31bf456b2a-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic'>
                <TableHeader data-api-unique-id='customerdashboardview-skeleton-with-logic-r3c1de6dc1bb49df6-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic'>
                  <TableRow data-api-unique-id='customerdashboardview-skeleton-with-logic-r24cc53b198b5b995-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic'>
                    <TableHead data-api-unique-id='customerdashboardview-skeleton-with-logic-r05a212e23e660be2-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic'>Booking Code</TableHead>
                    <TableHead data-api-unique-id='customerdashboardview-skeleton-with-logic-rb7faba8d348633d2-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic'>Vehicle</TableHead>
                    <TableHead data-api-unique-id='customerdashboardview-skeleton-with-logic-re0b633c6c9e07372-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic'>Rental Period</TableHead>
                    <TableHead data-api-unique-id='customerdashboardview-skeleton-with-logic-rf422c1da9464672b-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic'>Status</TableHead>
                    <TableHead data-api-unique-id='customerdashboardview-skeleton-with-logic-r9c2a905257f4b3cf-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic'>Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody data-api-unique-id='customerdashboardview-skeleton-with-logic-rb7265712d8e8a95d-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic'>
                  {bookings.map((booking, index) => <TableRow key={booking.id} data-api-unique-id='customerdashboardview-skeleton-with-logic-r00c90073381ed5cc-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic' data-api-in-loop='1'>
                      <TableCell data-api-unique-id='customerdashboardview-skeleton-with-logic-r5a47098bce7b6c80-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`bookings-${index}-bookingCode`} data-api-map-var-name='booking'>{booking.bookingCode}</TableCell>
                      <TableCell data-api-unique-id='customerdashboardview-skeleton-with-logic-rae662c34ad161949-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic' data-api-in-loop='1'>
                        <img src={booking.carPrimaryImageUrl} alt={booking.carModelName} data-api-unique-id='customerdashboardview-skeleton-with-logic-racbee30e3c8ff8e3-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic' data-api-in-loop='1' />
                        <span data-api-unique-id='customerdashboardview-skeleton-with-logic-rc264c5f4ca18f390-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`bookings-${index}-carModelName`} data-api-map-var-name='booking'>{booking.carModelName}</span>
                      </TableCell>
                      <TableCell data-api-unique-id='customerdashboardview-skeleton-with-logic-r0e34ed5009ce7f65-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic' data-api-in-loop='1'>
                        <div data-api-unique-id='customerdashboardview-skeleton-with-logic-rd76ba2ac0459edee-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic' data-api-in-loop='1'>
                          <span data-api-unique-id='customerdashboardview-skeleton-with-logic-r2064fd24f800f45f-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic' data-api-in-loop='1'>{booking.pickupDate.substring(0, 10)}</span>
                          <span data-api-unique-id='customerdashboardview-skeleton-with-logic-r319dbea9e8c55f4e-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic' data-api-in-loop='1'> to </span>
                          <span data-api-unique-id='customerdashboardview-skeleton-with-logic-re192102d44ed980d-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic' data-api-in-loop='1'>{booking.returnDate.substring(0, 10)}</span>
                        </div>
                        <div data-api-unique-id='customerdashboardview-skeleton-with-logic-rd2660a86d3b8539a-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic' data-api-in-loop='1'>
                          <span data-api-unique-id='customerdashboardview-skeleton-with-logic-r1e087574626f1469-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`bookings-${index}-pickupCityName`} data-api-map-var-name='booking'>{booking.pickupCityName}</span>
                          <span data-api-unique-id='customerdashboardview-skeleton-with-logic-reedbe1cad48847c6-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic' data-api-in-loop='1'> to </span>
                          <span data-api-unique-id='customerdashboardview-skeleton-with-logic-rf488a586861667de-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`bookings-${index}-dropoffCityName`} data-api-map-var-name='booking'>{booking.dropoffCityName}</span>
                        </div>
                      </TableCell>
                      <TableCell data-api-unique-id='customerdashboardview-skeleton-with-logic-r36033c5e4eb4ea70-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic' data-api-in-loop='1'>
                        <Badge data-api-unique-id='customerdashboardview-skeleton-with-logic-r8ff8de96edfcfccd-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic' data-api-in-loop='1'>{STATUS_LABELS[booking.status]}</Badge>
                      </TableCell>
                      <TableCell data-api-unique-id='customerdashboardview-skeleton-with-logic-r54140dbbfb4ff56b-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic' data-api-in-loop='1'>
                        <Button variant="outline" onClick={() => handleQuickView(booking.id)} data-api-unique-id='customerdashboardview-skeleton-with-logic-rf0a2356864019bbc-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic' data-api-in-loop='1'>
                          Quick View
                        </Button>
                      </TableCell>
                    </TableRow>)}
                </TableBody>
              </Table>
              <div data-api-unique-id='customerdashboardview-skeleton-with-logic-r78a0fd45293d56eb-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic'>
                <Button onClick={handlePrevPage} disabled={page <= 1} data-api-unique-id='customerdashboardview-skeleton-with-logic-reeaa2974b2e473ae-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic'>
                  Previous
                </Button>
                <span data-api-unique-id='customerdashboardview-skeleton-with-logic-r35b73569f77bd65c-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic'>Page {page} of {Math.ceil(totalBookings / PAGE_SIZE) || 1}</span>
                <Button onClick={handleNextPage} disabled={page * PAGE_SIZE >= totalBookings} data-api-unique-id='customerdashboardview-skeleton-with-logic-r063eeb654c0ccb1f-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic'>
                  Next
                </Button>
              </div>
            </> : <div data-api-unique-id='customerdashboardview-skeleton-with-logic-r94be95a1f4c7787b-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic'>
              <p data-api-unique-id='customerdashboardview-skeleton-with-logic-r7be34766e9ffe62c-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic'>You have no recent bookings found.</p>
              <Button onClick={handleBrowseFleet} data-api-unique-id='customerdashboardview-skeleton-with-logic-rd61ce1e27f6f3b7d-s2156441523' data-api-unique-page-name='src/frontend/components/CustomerDashboardView_skeleton_with_logic'>
                Book a Car Now
              </Button>
            </div>}
        </div>
      </section>
    </article>;
}