'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from "sonner";
import { BookingDetail, ContactInquiryManagement, CarManagement, BookingManagement, CustomerManagement } from '@/backend/route-params';
import type { DashboardKpis, DashboardBookingItem, DashboardInquiryItem, DashboardBookingStatus } from '@/backend/actions/AdminDashboard';
import { getAdminDashboardKpis, getAdminRecentBookings, getAdminUnreadInquiries, exportAdminDashboardReport } from '@/backend/actions/AdminDashboard';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

// ===== Enum Maps =====
const STATUS_LABELS: Record<DashboardBookingStatus, string> = {
  PENDING: 'Pending',
  CONFIRMED: 'Confirmed',
  ACTIVE: 'Active',
  COMPLETED: 'Completed',
  CANCELLED: 'Cancelled'
};

// ===== Formatters =====
const formatEUR = (value: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'EUR'
  }).format(value);
};
const formatDateSafe = (isoString: string) => {
  if (!isoString) return '';
  return isoString.replace('T', ' ').substring(0, 16); // format: YYYY-MM-DD HH:mm
};
export default function AdminDashboardPage() {
  const router = useRouter();

  // ===== State =====
  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState(false);
  const [kpis, setKpis] = useState<DashboardKpis | null>(null);
  const [recentBookings, setRecentBookings] = useState<DashboardBookingItem[]>([]);
  const [unreadInquiries, setUnreadInquiries] = useState<DashboardInquiryItem[]>([]);
  const [unreadCount, setUnreadCount] = useState<number>(0);
  const [currentDateString, setCurrentDateString] = useState<string>('');

  // ===== Effects =====
  useEffect(() => {
    // Keep a stable date string for the header that doesn't cause hydration errors
    setCurrentDateString(new Date().toDateString());
  }, []);
  const loadDashboardData = useCallback(async () => {
    setLoading(true);
    try {
      const [kpiData, bookingsData, inquiriesData] = await Promise.all([getAdminDashboardKpis(), getAdminRecentBookings({
        limit: 10
      }), getAdminUnreadInquiries({
        limit: 5
      })]);
      setKpis(kpiData.kpis);
      setRecentBookings(bookingsData.list);
      setUnreadInquiries(inquiriesData.list);
      setUnreadCount(inquiriesData.total_unread);
    } catch (error: any) {
      toast.error(error.message || 'Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => {
    loadDashboardData();
  }, [loadDashboardData]);

  // ===== Handlers =====
  const handleExportReport = async () => {
    if (exporting) return;
    setExporting(true);
    toast.info('Generating report...');
    try {
      const reportData = await exportAdminDashboardReport();
      const blob = new Blob([JSON.stringify(reportData, null, 2)], {
        type: 'application/json'
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `moro-ride-dashboard-report-${reportData.generated_at.split('T')[0]}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      toast.success('Report exported successfully');
    } catch (error: any) {
      toast.error(error.message || 'Failed to export report');
    } finally {
      setExporting(false);
    }
  };

  // Navigation Wrappers
  const navToRevenueDetails = () => BookingManagement.navigateToByStatus(router, {
    status: 'COMPLETED'
  });
  const navToActiveRentals = () => BookingManagement.navigateToByStatus(router, {
    status: 'ACTIVE'
  });
  const navToAllBookings = () => BookingManagement.navigateToDefault(router);
  const navToFleetStatus = () => CarManagement.navigateToDefault(router);
  const navToCustomers = () => CustomerManagement.navigateToDefault(router);
  const navToBookingDetail = (id: string) => BookingDetail.navigateToDetail(router, {
    bookingId: id
  });
  const navToAllUnreadInquiries = () => ContactInquiryManagement.navigateToByStatus(router, {
    status: 'UNREAD'
  });
  const navToInquiryDetail = (id: string) => ContactInquiryManagement.navigateToDetail(router, {
    inquiryId: id
  });
  const navToPendingBookings = () => BookingManagement.navigateToByStatus(router, {
    status: 'PENDING'
  });

  // ===== Render =====
  if (loading) {
    return <div data-api-unique-id='admindashboardview-skeleton-with-logic-r40908b71ce977424-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
        <p data-api-unique-id='admindashboardview-skeleton-with-logic-re972cac2cc2cdb36-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>Loading dashboard overview...</p>
      </div>;
  }
  return <div data-api-unique-id='admindashboardview-skeleton-with-logic-r11dc31231cde69ba-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
      {/* 1. Page Header Area */}
      <header data-api-unique-id='admindashboardview-skeleton-with-logic-rdfdaf69b46959c97-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
        <div data-api-unique-id='admindashboardview-skeleton-with-logic-ra6a30f3e9c9edbb4-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
          <h2 data-api-unique-id='admindashboardview-skeleton-with-logic-r441c03e9e06ff1a7-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>Dashboard Overview</h2>
          <p data-api-unique-id='admindashboardview-skeleton-with-logic-r2f9fe62676566fd1-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>{currentDateString}</p>
        </div>
        <div data-api-unique-id='admindashboardview-skeleton-with-logic-r61f0231d41f6e277-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
          <Button disabled={exporting} onClick={handleExportReport} variant="outline" data-api-unique-id='admindashboardview-skeleton-with-logic-r82d46e804187b830-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
            {exporting ? 'Exporting...' : 'Export Report'}
          </Button>
          <Button onClick={loadDashboardData} data-api-unique-id='admindashboardview-skeleton-with-logic-r6ead37b28d11ec41-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
            Refresh
          </Button>
        </div>
      </header>

      {/* 2. KPI Overview Section (Top Span Grid) */}
      <section data-api-unique-id='admindashboardview-skeleton-with-logic-rbf13cc815a691124-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
        <Card onClick={navToRevenueDetails} data-api-unique-id='admindashboardview-skeleton-with-logic-r81660defe3012ea2-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='admindashboardview-skeleton-with-logic-rb22647d0059fc8e0-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
            <CardTitle data-api-unique-id='admindashboardview-skeleton-with-logic-r95bed3d2630262e2-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>Total Revenue</CardTitle>
          </CardHeader>
          <CardContent data-api-unique-id='admindashboardview-skeleton-with-logic-rbeb2f7980b8d9274-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
            <h3 data-api-unique-id='admindashboardview-skeleton-with-logic-ree9dc481f6409a8c-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>{kpis ? formatEUR(kpis.kpi_total_revenue) : '---'}</h3>
            <p data-api-unique-id='admindashboardview-skeleton-with-logic-rbd6f94a5ed252b9d-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>Click to view completed bookings</p>
          </CardContent>
        </Card>

        <Card onClick={navToActiveRentals} data-api-unique-id='admindashboardview-skeleton-with-logic-raab2bb676c3a87fd-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='admindashboardview-skeleton-with-logic-r96b4ce820d04b276-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
            <CardTitle data-api-unique-id='admindashboardview-skeleton-with-logic-r167c4b13c9a98d8b-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>Active Rentals</CardTitle>
          </CardHeader>
          <CardContent data-api-unique-id='admindashboardview-skeleton-with-logic-rc90d99b17aa9063d-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
            <h3 data-api-unique-id='admindashboardview-skeleton-with-logic-r679b17aa0f927e14-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>{kpis?.kpi_active_rentals ?? '---'}</h3>
            <p data-api-unique-id='admindashboardview-skeleton-with-logic-rb7249590de4c97dd-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>Vehicles currently on the road</p>
          </CardContent>
        </Card>

        <Card onClick={navToAllBookings} data-api-unique-id='admindashboardview-skeleton-with-logic-r7c73b235cd42e58c-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='admindashboardview-skeleton-with-logic-r38570fc2dc1e5c33-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
            <CardTitle data-api-unique-id='admindashboardview-skeleton-with-logic-r81602394a1ba5943-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>Total Bookings</CardTitle>
          </CardHeader>
          <CardContent data-api-unique-id='admindashboardview-skeleton-with-logic-r22572159e9782c68-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
            <h3 data-api-unique-id='admindashboardview-skeleton-with-logic-r022bca8ae81c12a7-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>{kpis?.kpi_total_bookings ?? '---'}</h3>
            <p data-api-unique-id='admindashboardview-skeleton-with-logic-rb36893b060bf7f6b-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>All-time booking records</p>
          </CardContent>
        </Card>

        <Card onClick={navToFleetStatus} data-api-unique-id='admindashboardview-skeleton-with-logic-re60b38ba0caa9782-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='admindashboardview-skeleton-with-logic-re6c13a19b8f7fe2f-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
            <CardTitle data-api-unique-id='admindashboardview-skeleton-with-logic-r6f9a3785fcdca105-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>Total Cars</CardTitle>
          </CardHeader>
          <CardContent data-api-unique-id='admindashboardview-skeleton-with-logic-rde4d90e3df6a78c3-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
            <h3 data-api-unique-id='admindashboardview-skeleton-with-logic-r618a37e60ee8aff5-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>{kpis?.kpi_total_cars ?? '---'}</h3>
            <p data-api-unique-id='admindashboardview-skeleton-with-logic-rde2df79fd939a256-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
              Available: {kpis?.kpi_available_cars ?? 0} | 
              Maintenance: {kpis?.kpi_maintenance_cars ?? 0}
            </p>
          </CardContent>
        </Card>

        <Card onClick={navToCustomers} data-api-unique-id='admindashboardview-skeleton-with-logic-rd1e76f4dc7cf2587-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='admindashboardview-skeleton-with-logic-r7d2f9ac2aa299412-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
            <CardTitle data-api-unique-id='admindashboardview-skeleton-with-logic-r2e448182fcd40ebb-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>Total Customers</CardTitle>
          </CardHeader>
          <CardContent data-api-unique-id='admindashboardview-skeleton-with-logic-r7e82105b9d4e2d03-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
            <h3 data-api-unique-id='admindashboardview-skeleton-with-logic-rd4a96ce240bdd1e5-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>{kpis?.kpi_total_customers ?? '---'}</h3>
            <p data-api-unique-id='admindashboardview-skeleton-with-logic-r6046ce0cbdae51cc-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>Registered customer base</p>
          </CardContent>
        </Card>
      </section>

      {/* 3. Main Operational Content (Two-Column Layout) */}
      <div data-api-unique-id='admindashboardview-skeleton-with-logic-r8f1b4a0f5e37933c-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
        {/* Left Column: Recent Bookings */}
        <section data-api-unique-id='admindashboardview-skeleton-with-logic-ra0a7d5ca2d029661-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
          <Card data-api-unique-id='admindashboardview-skeleton-with-logic-rfac5310cd41e1394-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
            <CardHeader data-api-unique-id='admindashboardview-skeleton-with-logic-re913c0d30017fecb-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
              <CardTitle data-api-unique-id='admindashboardview-skeleton-with-logic-r9d114274ad59b7fe-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>Recent Bookings</CardTitle>
              <Button variant="ghost" onClick={navToAllBookings} data-api-unique-id='admindashboardview-skeleton-with-logic-r13148052d5cf11e5-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>View All Bookings</Button>
            </CardHeader>
            <CardContent data-api-unique-id='admindashboardview-skeleton-with-logic-r6d7d19b22856b4fd-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
              {recentBookings.length === 0 ? <p data-api-unique-id='admindashboardview-skeleton-with-logic-r119fab574dd946cb-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>No recent bookings found.</p> : <Table data-api-unique-id='admindashboardview-skeleton-with-logic-r848b49e519410299-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
                  <TableHeader data-api-unique-id='admindashboardview-skeleton-with-logic-r71e0f29b985b7066-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
                    <TableRow data-api-unique-id='admindashboardview-skeleton-with-logic-rf8c5934c24db0f92-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
                      <TableHead data-api-unique-id='admindashboardview-skeleton-with-logic-r6555c820bbe18045-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>Booking Code</TableHead>
                      <TableHead data-api-unique-id='admindashboardview-skeleton-with-logic-rffee017951e68094-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>Customer</TableHead>
                      <TableHead data-api-unique-id='admindashboardview-skeleton-with-logic-rd62b3a113fe3a2a4-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>Vehicle</TableHead>
                      <TableHead data-api-unique-id='admindashboardview-skeleton-with-logic-r2ae4b56cdafe0436-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>Duration</TableHead>
                      <TableHead data-api-unique-id='admindashboardview-skeleton-with-logic-r91f2519a6a3010f2-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>Status</TableHead>
                      <TableHead data-api-unique-id='admindashboardview-skeleton-with-logic-r74a32c8e063aeabe-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>Total Price</TableHead>
                      <TableHead data-api-unique-id='admindashboardview-skeleton-with-logic-rc73b0bec4ab2f4c1-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody data-api-unique-id='admindashboardview-skeleton-with-logic-r923fb8690d388466-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
                    {recentBookings.map((booking, index) => <TableRow key={booking.booking_id} data-api-unique-id='admindashboardview-skeleton-with-logic-rf47feb176d0227dc-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic' data-api-in-loop='1'>
                        <TableCell data-api-unique-id='admindashboardview-skeleton-with-logic-rb531faba5974913e-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`recentBookings-${index}-booking_bookingCode`} data-api-map-var-name='booking'>{booking.booking_bookingCode}</TableCell>
                        <TableCell data-api-unique-id='admindashboardview-skeleton-with-logic-reaf760f639f0110a-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic' data-api-in-loop='1'>
                          <div data-api-unique-id='admindashboardview-skeleton-with-logic-r39ff25f436571dbb-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic' data-api-in-loop='1'>{booking.member_name || 'No Name'}</div>
                          <div data-api-unique-id='admindashboardview-skeleton-with-logic-r235b5362a71cf3c5-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`recentBookings-${index}-member_account`} data-api-map-var-name='booking'>{booking.member_account}</div>
                        </TableCell>
                        <TableCell data-api-unique-id='admindashboardview-skeleton-with-logic-r70649c518c832dc5-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`recentBookings-${index}-car_modelName`} data-api-map-var-name='booking'>{booking.car_modelName}</TableCell>
                        <TableCell data-api-unique-id='admindashboardview-skeleton-with-logic-r137e196a68d0f6e9-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic' data-api-in-loop='1'>
                          <div data-api-unique-id='admindashboardview-skeleton-with-logic-rac8b796176a3f40d-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic' data-api-in-loop='1'>{formatDateSafe(booking.booking_pickupDate)}</div>
                          <div data-api-unique-id='admindashboardview-skeleton-with-logic-r84c1778fad1e3810-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic' data-api-in-loop='1'>to</div>
                          <div data-api-unique-id='admindashboardview-skeleton-with-logic-rf59852e719a41a61-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic' data-api-in-loop='1'>{formatDateSafe(booking.booking_returnDate)}</div>
                        </TableCell>
                        <TableCell data-api-unique-id='admindashboardview-skeleton-with-logic-ra1faa9c4010b47f2-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic' data-api-in-loop='1'>
                          <Badge variant={booking.booking_status === 'ACTIVE' || booking.booking_status === 'COMPLETED' ? 'default' : booking.booking_status === 'CANCELLED' ? 'destructive' : 'secondary'} data-api-unique-id='admindashboardview-skeleton-with-logic-r7ecbace854e4ec4b-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic' data-api-in-loop='1'>
                            {STATUS_LABELS[booking.booking_status]}
                          </Badge>
                        </TableCell>
                        <TableCell data-api-unique-id='admindashboardview-skeleton-with-logic-reea66c93c856b39d-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic' data-api-in-loop='1'>{formatEUR(booking.booking_totalPrice)}</TableCell>
                        <TableCell data-api-unique-id='admindashboardview-skeleton-with-logic-r8a55dc3bc0f120cd-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic' data-api-in-loop='1'>
                          <Button variant="outline" size="sm" onClick={() => navToBookingDetail(booking.booking_id)} data-api-unique-id='admindashboardview-skeleton-with-logic-r0ba2546d8a9c2296-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic' data-api-in-loop='1'>
                            View Details
                          </Button>
                        </TableCell>
                      </TableRow>)}
                  </TableBody>
                </Table>}
            </CardContent>
          </Card>
        </section>

        {/* Right Column: Attention Required & Quick Access */}
        <aside data-api-unique-id='admindashboardview-skeleton-with-logic-r1fb514effc0d7714-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
          {/* Block A: Urgent Contact Inquiries */}
          <Card data-api-unique-id='admindashboardview-skeleton-with-logic-rd77034f34a49efa6-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
            <CardHeader data-api-unique-id='admindashboardview-skeleton-with-logic-r754482603a45ae25-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
              <CardTitle data-api-unique-id='admindashboardview-skeleton-with-logic-rdde4e01cfbee63b2-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
                Unread Inquiries 
                {unreadCount > 0 && <Badge variant="destructive" data-api-unique-id='admindashboardview-skeleton-with-logic-reab4a0234a829187-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>{unreadCount}</Badge>}
              </CardTitle>
              <Button variant="ghost" onClick={navToAllUnreadInquiries} data-api-unique-id='admindashboardview-skeleton-with-logic-r42d6427b9a584346-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>View All</Button>
            </CardHeader>
            <CardContent data-api-unique-id='admindashboardview-skeleton-with-logic-re69dff130e748f61-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
              {unreadInquiries.length === 0 ? <p data-api-unique-id='admindashboardview-skeleton-with-logic-r667ace7e856c5226-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>No unread inquiries.</p> : <ul data-api-unique-id='admindashboardview-skeleton-with-logic-r294f72aa6bfcb297-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
                  {unreadInquiries.map((inquiry, index) => <li key={inquiry.inquiry_id} onClick={() => navToInquiryDetail(inquiry.inquiry_id)} data-api-unique-id='admindashboardview-skeleton-with-logic-r203554af1d221627-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic' data-api-in-loop='1'>
                      <div data-api-unique-id='admindashboardview-skeleton-with-logic-r9cbc79022e5b507e-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic' data-api-in-loop='1'>
                        <strong data-api-unique-id='admindashboardview-skeleton-with-logic-r261eefd6a9ec4b80-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`unreadInquiries-${index}-inquiry_name`} data-api-map-var-name='inquiry'>{inquiry.inquiry_name}</strong>
                        <span data-api-unique-id='admindashboardview-skeleton-with-logic-r179bb38983435da1-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic' data-api-in-loop='1'>{formatDateSafe(inquiry.inquiry_createdAt)}</span>
                      </div>
                      <p data-api-unique-id='admindashboardview-skeleton-with-logic-r1ea59a3e21bdf11e-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic' data-api-in-loop='1'>{inquiry.inquiry_subject.length > 40 ? `${inquiry.inquiry_subject.substring(0, 40)}...` : inquiry.inquiry_subject}</p>
                    </li>)}
                </ul>}
            </CardContent>
          </Card>

          {/* Block B: Quick Links */}
          <Card data-api-unique-id='admindashboardview-skeleton-with-logic-rf1bb50fdbb1d9ec1-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
            <CardHeader data-api-unique-id='admindashboardview-skeleton-with-logic-r25305405741c059b-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
              <CardTitle data-api-unique-id='admindashboardview-skeleton-with-logic-rdfcbd3625edf2c8c-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>Management Modules</CardTitle>
            </CardHeader>
            <CardContent data-api-unique-id='admindashboardview-skeleton-with-logic-rc1f7519e9e470f39-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
              <nav data-api-unique-id='admindashboardview-skeleton-with-logic-r5f0d4f8613cc2fb8-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
                <Button variant="secondary" onClick={navToFleetStatus} data-api-unique-id='admindashboardview-skeleton-with-logic-r38d6657a03c3faa1-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
                  Add/Edit Cars
                </Button>
                <Button variant="secondary" onClick={navToPendingBookings} data-api-unique-id='admindashboardview-skeleton-with-logic-r6cb00284a384e2d2-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
                  Review Pending Bookings
                </Button>
                <Button variant="secondary" onClick={navToCustomers} data-api-unique-id='admindashboardview-skeleton-with-logic-r6ea2e06b31912b1d-s3205176559' data-api-unique-page-name='src/backend/components/AdminDashboardView_skeleton_with_logic'>
                  Search Customers
                </Button>
              </nav>
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>;
}