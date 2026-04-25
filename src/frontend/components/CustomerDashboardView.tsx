'use client';

import React from 'react';
import type { CustomerDashboardState, CustomerDashboardHandlers } from '@/frontend/hooks/useCustomerDashboard';
import { Skeleton } from '@/components/ui/skeleton';
import { ArrowRight, Activity, CheckCircle2, XCircle, Archive, MapPin, CalendarDays, CarFront } from 'lucide-react';
import EditableImg from "@/@base/EditableImg";
interface Props {
  state: CustomerDashboardState;
  handlers: CustomerDashboardHandlers;
}
export const CustomerDashboardView = ({
  state,
  handlers
}: Props) => {
  const {
    stats,
    statsLoading,
    bookings,
    totalBookings,
    page,
    bookingsLoading,
    pageSize,
    statusLabels
  } = state;
  const {
    handleBrowseFleet,
    handleQuickView,
    handlePrevPage,
    handleNextPage
  } = handlers;

  // Helper for status badge styling based on premium light theme tokens
  const getStatusBadgeStyle = (status: string) => {
    const s = status.toUpperCase();
    if (['ACTIVE', 'CONFIRMED', 'PENDING'].includes(s)) {
      return 'bg-[#d4af37]/10 text-[#b8860b] border-[#d4af37]/30 shadow-sm';
    }
    if (['COMPLETED'].includes(s)) {
      return 'bg-green-50 text-green-700 border-green-200';
    }
    if (['CANCELLED'].includes(s)) {
      return 'bg-red-50 text-red-700 border-red-200';
    }
    return 'bg-[#f8f9fa] text-[#666666] border-[#e5e5e5]';
  };
  return <div className="min-h-screen bg-[#f8f9fa] text-[#1a1a1a] selection:bg-[#d4af37] selection:text-white flex flex-col font-body" data-api-unique-id='customerdashboardview-r608a4f835b625886-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView'>
      
      {/* SECTION 1: Dashboard Hero Banner */}
      <section className="w-full bg-[#f8f9fa] relative overflow-hidden" data-controller-name="Dashboard Hero" data-api-unique-id='customerdashboardview-r321c953e7be5fa27-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView'>
        {/* Background Layer */}
        <div className="absolute inset-0 z-0" data-api-unique-id='customerdashboardview-rc95bddb8f928d313-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView'>
          <EditableImg propKey="dashboard-hero-bg" needLargeImage={true} description="Cinematic wide shot of a luxury dark sedan driving through a Moroccan desert road at midnight, dramatic lighting, deep shadows, highly reflective car paint" keywords="luxury dark car midnight morocco landscape" className="w-full h-full object-cover" data-api-unique-id='customerdashboardview-rc20fd9880b64d18c-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView' />
          {/* Base dimming for contrast */}
          <div className="absolute inset-0 bg-white/70 backdrop-blur-md" data-api-unique-id='customerdashboardview-rba2d49113c0579a4-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView' />
          {/* Cinematic Grain Texture */}
          <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E')]" data-api-unique-id='customerdashboardview-r3696d623b676f8fb-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView' />
        </div>

        {/* Inner Container */}
        <div className="container mx-auto px-8 py-24 relative z-10 flex items-center justify-center" data-api-unique-id='customerdashboardview-reac5000b6f9e442d-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView'>
          {/* Frosted Glassmorphic Panel */}
          <div className="w-full bg-white/80 backdrop-blur-[16px] shadow-md rounded-lg border border-[#e5e5e5] p-8 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center" data-api-unique-id='customerdashboardview-ree410f51f021e6de-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView'>
            
            {/* Left Column (8/12) */}
            <div className="lg:col-span-8 flex flex-col space-y-4" data-api-unique-id='customerdashboardview-r278c9ac98dc0e02b-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView'>
              {statsLoading ? <>
                  <Skeleton className="h-12 w-3/4 bg-[#e5e5e5]" data-api-unique-id='customerdashboardview-r21753460b607a9dc-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView' />
                  <Skeleton className="h-6 w-1/2 bg-[#e5e5e5]" data-api-unique-id='customerdashboardview-rc80b18ed4e65ee14-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView' />
                </> : <>
                  <h1 className="font-display text-4xl lg:text-5xl font-extrabold tracking-tight uppercase text-[#1a1a1a] line-clamp-2 min-w-0" data-api-unique-id='customerdashboardview-re7a0836f5a2cc2ef-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView'>
                    Welcome to the driver's seat, {stats?.memberName || 'Guest'}
                  </h1>
                  <p className="font-body text-lg text-[#666666] leading-relaxed line-clamp-2 min-w-0" data-api-unique-id='customerdashboardview-rbec1541e7062d6f3-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView'>
                    Your Moroccan journeys and premium reservations at a glance.
                  </p>
                </>}
            </div>

            {/* Right Column (4/12) */}
            <div className="lg:col-span-4 flex justify-start lg:justify-end w-full" data-api-unique-id='customerdashboardview-r98ee47cb13ab4ed0-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView'>
              <button onClick={handleBrowseFleet} className="w-full lg:w-auto inline-flex items-center justify-center font-body font-bold tracking-[0.1em] uppercase transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] whitespace-nowrap bg-[#d4af37] text-white border-none rounded-sm px-8 py-5 hover:bg-[#b8860b] hover:shadow-md hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37] focus-visible:ring-offset-2 focus-visible:ring-offset-white" data-api-unique-id='customerdashboardview-rc2b6a3b472dbb612-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView'>
                <span className="truncate" data-api-unique-id='customerdashboardview-r62f45e7a8516382e-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView'>Browse Premium Fleet</span>
                <ArrowRight className="ml-3 size-5 flex-shrink-0" data-api-unique-id='customerdashboardview-re5b221e2ebce6e8f-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView' />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Booking Overview (Summary Cards) */}
      <section className="w-full bg-[#f8f9fa] relative overflow-hidden" data-controller-name="Booking Overview Metrics" data-api-unique-id='customerdashboardview-r9bac2cfe0fb493b5-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView'>
        <div className="container mx-auto px-8 py-20" data-api-unique-id='customerdashboardview-r78c393777b03be08-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView'>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8" data-api-unique-id='customerdashboardview-r2dcbf76609668870-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView'>
            {statsLoading ? Array.from({
            length: 4
          }).map((_, index) => <div key={index} className="lg:col-span-3" data-api-unique-id='customerdashboardview-r7b00d55c1f5a2fcd-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView' data-api-in-loop='1'>
                  <Skeleton className="h-32 w-full rounded-lg bg-[#ffffff]" data-api-unique-id='customerdashboardview-r3df7b7a5434b3cad-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView' data-api-in-loop='1' />
                </div>) : <>
                {/* Card 1: Active */}
                <div className="lg:col-span-3 bg-[#ffffff] border border-[#e5e5e5] rounded-lg p-6 shadow-sm transition-all duration-700 hover:shadow-md hover:-translate-y-1 flex flex-col space-y-4 group" data-api-unique-id='customerdashboardview-r614c9db41abaad2b-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView'>
                  <div className="flex items-center space-x-3 text-[#666666]" data-api-unique-id='customerdashboardview-ra126300c8d44047f-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView'>
                    <div className="size-10 rounded-full bg-[#f8f9fa] flex items-center justify-center group-hover:bg-[#d4af37]/10 transition-colors duration-500" data-api-unique-id='customerdashboardview-rb63fd672b29ddebd-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView'>
                      <Activity className="size-4 text-[#d4af37]" data-api-unique-id='customerdashboardview-r25a0690f93b30cb9-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView' />
                    </div>
                    <h3 className="font-body text-xs font-semibold tracking-[0.2em] uppercase truncate flex-1 min-w-0" data-api-unique-id='customerdashboardview-r9a67136a84ec292b-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView'>
                      Active Bookings
                    </h3>
                  </div>
                  <div className="font-body text-4xl font-extrabold text-[#1a1a1a] truncate" data-api-unique-id='customerdashboardview-r264fac67c8723df6-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView'>
                    {stats?.activeCount || 0}
                  </div>
                </div>

                {/* Card 2: Completed */}
                <div className="lg:col-span-3 bg-[#ffffff] border border-[#e5e5e5] rounded-lg p-6 shadow-sm transition-all duration-700 hover:shadow-md hover:-translate-y-1 flex flex-col space-y-4 group" data-api-unique-id='customerdashboardview-r01994e066eca978c-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView'>
                  <div className="flex items-center space-x-3 text-[#666666]" data-api-unique-id='customerdashboardview-re5ad1658b8854af1-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView'>
                    <div className="size-10 rounded-full bg-[#f8f9fa] flex items-center justify-center group-hover:bg-green-50 transition-colors duration-500" data-api-unique-id='customerdashboardview-r6b50560bd1df43ba-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView'>
                      <CheckCircle2 className="size-4 text-green-600" data-api-unique-id='customerdashboardview-rd17d077bf50d5ed8-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView' />
                    </div>
                    <h3 className="font-body text-xs font-semibold tracking-[0.2em] uppercase truncate flex-1 min-w-0" data-api-unique-id='customerdashboardview-r9e07cac167b64540-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView'>
                      Completed Rentals
                    </h3>
                  </div>
                  <div className="font-body text-4xl font-extrabold text-[#1a1a1a] truncate" data-api-unique-id='customerdashboardview-r8169377cdcd26173-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView'>
                    {stats?.completedCount || 0}
                  </div>
                </div>

                {/* Card 3: Cancelled */}
                <div className="lg:col-span-3 bg-[#ffffff] border border-[#e5e5e5] rounded-lg p-6 shadow-sm transition-all duration-700 hover:shadow-md hover:-translate-y-1 flex flex-col space-y-4 group" data-api-unique-id='customerdashboardview-rf6a82aa196b2a90a-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView'>
                  <div className="flex items-center space-x-3 text-[#666666]" data-api-unique-id='customerdashboardview-r375498eec5bfd8ab-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView'>
                    <div className="size-10 rounded-full bg-[#f8f9fa] flex items-center justify-center group-hover:bg-red-50 transition-colors duration-500" data-api-unique-id='customerdashboardview-r4aac8ea18da8c246-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView'>
                      <XCircle className="size-4 text-red-600" data-api-unique-id='customerdashboardview-r6d408c2ee0a6849f-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView' />
                    </div>
                    <h3 className="font-body text-xs font-semibold tracking-[0.2em] uppercase truncate flex-1 min-w-0" data-api-unique-id='customerdashboardview-r43df5897afd266c8-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView'>
                      Cancelled Bookings
                    </h3>
                  </div>
                  <div className="font-body text-4xl font-extrabold text-[#1a1a1a] truncate" data-api-unique-id='customerdashboardview-rb4ebc90be4e328fd-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView'>
                    {stats?.cancelledCount || 0}
                  </div>
                </div>

                {/* Card 4: Total */}
                <div className="lg:col-span-3 bg-[#ffffff] border border-[#e5e5e5] rounded-lg p-6 shadow-sm transition-all duration-700 hover:shadow-md hover:-translate-y-1 flex flex-col space-y-4 group relative overflow-hidden" data-api-unique-id='customerdashboardview-r53599f3eeb2796d7-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView'>
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[#d4af37]/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 pointer-events-none" data-api-unique-id='customerdashboardview-r9dfe9b45c5e1b0bc-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView' />
                  <div className="flex items-center space-x-3 text-[#666666] relative z-10" data-api-unique-id='customerdashboardview-rb6e418c316f59519-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView'>
                    <div className="size-10 rounded-full bg-[#f8f9fa] flex items-center justify-center" data-api-unique-id='customerdashboardview-r1a485a1a16dbda19-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView'>
                      <Archive className="size-4 text-[#1a1a1a]" data-api-unique-id='customerdashboardview-r2964c862376b87f0-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView' />
                    </div>
                    <h3 className="font-body text-xs font-semibold tracking-[0.2em] uppercase truncate flex-1 min-w-0" data-api-unique-id='customerdashboardview-r65c8ecb90be2e137-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView'>
                      Total Bookings
                    </h3>
                  </div>
                  <div className="font-body text-4xl font-extrabold text-[#1a1a1a] truncate relative z-10" data-api-unique-id='customerdashboardview-red8040d7f2b6216b-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView'>
                    {stats?.totalCount || 0}
                  </div>
                </div>
              </>}
          </div>
        </div>
      </section>

      {/* SECTION 3: Recent Bookings Roster */}
      <section className="w-full bg-[#f8f9fa] relative overflow-hidden" data-controller-name="Booking History Panel" data-api-unique-id='customerdashboardview-r89aafaad88f066b7-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView'>
        <div className="container mx-auto px-8 py-20" data-api-unique-id='customerdashboardview-rb010e434c964f660-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView'>
          
          <div className="mb-10 flex items-center justify-between" data-api-unique-id='customerdashboardview-r5a56840780462df6-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView'>
            <h2 className="font-header text-3xl lg:text-4xl font-bold tracking-tight text-[#1a1a1a] uppercase truncate" data-api-unique-id='customerdashboardview-r64c5dafbc539cb02-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView'>
              Recent Bookings
            </h2>
          </div>

          <div className="w-full bg-[#ffffff] shadow-sm rounded-lg border border-[#e5e5e5] overflow-hidden" data-api-unique-id='customerdashboardview-rb74c129637cd86ab-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView'>
            
            {bookingsLoading ? <div className="p-8 space-y-4" data-api-unique-id='customerdashboardview-r11034addc889178f-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView'>
                <Skeleton className="h-16 w-full bg-[#f8f9fa] rounded-sm" data-api-unique-id='customerdashboardview-ra21b80ef50a52680-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView' />
                <Skeleton className="h-16 w-full bg-[#f8f9fa] rounded-sm" data-api-unique-id='customerdashboardview-r94cb81ae1ad38852-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView' />
                <Skeleton className="h-16 w-full bg-[#f8f9fa] rounded-sm" data-api-unique-id='customerdashboardview-rf1a3c5c70435568d-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView' />
              </div> : bookings && bookings.length > 0 ? <div className="w-full overflow-x-auto" data-api-unique-id='customerdashboardview-r9da2000a4da2acac-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView'>
                <div className="min-w-[1024px] flex flex-col" data-api-unique-id='customerdashboardview-r40911da51e689999-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView'>
                  
                  {/* Table Header Row (Grid Aligned 12-col) */}
                  <div className="grid grid-cols-12 gap-6 px-8 py-5 border-b border-[#e5e5e5] bg-[#f8f9fa] text-[#666666] font-body text-xs font-semibold tracking-[0.2em] uppercase" data-api-unique-id='customerdashboardview-r6f32b020c83a70ec-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView'>
                    <div className="col-span-2 truncate" data-api-unique-id='customerdashboardview-r5f4f6f47bdacd811-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView'>Booking Code</div>
                    <div className="col-span-4 truncate" data-api-unique-id='customerdashboardview-rcadc3ca0f0cd091d-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView'>Vehicle</div>
                    <div className="col-span-3 truncate" data-api-unique-id='customerdashboardview-rbecfa860d1cc7edd-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView'>Rental Period</div>
                    <div className="col-span-2 truncate" data-api-unique-id='customerdashboardview-r948a5ee61826bcb8-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView'>Status</div>
                    <div className="col-span-1 text-right truncate" data-api-unique-id='customerdashboardview-r02984c6aacbbdd28-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView'>Action</div>
                  </div>

                  {/* Table Data Rows */}
                  <div className="flex flex-col" data-api-unique-id='customerdashboardview-rada701e7f05ce437-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView'>
                    {bookings.map((booking, index) => <div key={booking.id} className="grid grid-cols-12 gap-6 px-8 py-6 border-b border-[#e5e5e5] last:border-none items-center group hover:bg-[#f8f9fa] transition-colors duration-300" data-api-unique-id='customerdashboardview-r044e79334290d250-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView' data-api-in-loop='1'>
                        {/* Col 1: Booking Code */}
                        <div className="col-span-2" data-api-unique-id='customerdashboardview-ree9707ec3ac529f1-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView' data-api-in-loop='1'>
                          <span className="font-body text-sm font-semibold text-[#1a1a1a] truncate block bg-[#f8f9fa] px-3 py-1.5 rounded-sm w-max border border-[#e5e5e5]" data-api-unique-id='customerdashboardview-rae21fd732698592f-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView' data-api-in-loop='1' data-api-bind-info={`bookings-${index}-bookingCode`} data-api-map-var-name='booking'>
                            {booking.bookingCode}
                          </span>
                        </div>

                        {/* Col 2: Vehicle */}
                        <div className="col-span-4 flex items-center space-x-4 min-w-0" data-api-unique-id='customerdashboardview-r7baaa7872d8843c3-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView' data-api-in-loop='1'>
                          <div className="size-14 rounded-md overflow-hidden flex-shrink-0 bg-[#f8f9fa] border border-[#e5e5e5] relative" data-api-unique-id='customerdashboardview-r63054a6906f211bd-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView' data-api-in-loop='1'>
                            {booking.carPrimaryImageUrl ? <EditableImg propKey={`car-img-${booking.id}`} keywords={booking.carPrimaryImageUrl} className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]" data-api-unique-id='customerdashboardview-rb65d5314a085e0ae-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView' data-api-in-loop='1' /> : <div className="w-full h-full flex items-center justify-center text-[#666666]" data-api-unique-id='customerdashboardview-re0fb1e59fc9802e4-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView' data-api-in-loop='1'>
                                <CarFront className="size-6" data-api-unique-id='customerdashboardview-r3ae881965640b1cc-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView' data-api-in-loop='1' />
                              </div>}
                          </div>
                          <div className="flex flex-col min-w-0 justify-center" data-api-unique-id='customerdashboardview-r7275b4fdb75f865a-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView' data-api-in-loop='1'>
                            <span className="font-header text-base font-semibold text-[#1a1a1a] truncate block" data-api-unique-id='customerdashboardview-rce87f398c956998a-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView' data-api-in-loop='1'>
                              {booking.carModelName || 'Premium Vehicle'}
                            </span>
                            <span className="font-body text-xs text-[#666666] tracking-wider uppercase truncate mt-0.5" data-api-unique-id='customerdashboardview-rf1a04e60a160b9d7-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView' data-api-in-loop='1'>
                              Luxury Fleet
                            </span>
                          </div>
                        </div>

                        {/* Col 3: Rental Period */}
                        <div className="col-span-3 flex flex-col space-y-2 min-w-0" data-api-unique-id='customerdashboardview-r05f718ea816a80fb-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView' data-api-in-loop='1'>
                          <div className="flex items-center space-x-2 text-sm text-[#1a1a1a] truncate" data-api-unique-id='customerdashboardview-r9ad9d24840efb43c-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView' data-api-in-loop='1'>
                            <CalendarDays className="size-3.5 text-[#666666] flex-shrink-0" data-api-unique-id='customerdashboardview-re331cb24a1f38788-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView' data-api-in-loop='1' />
                            <span className="truncate" data-api-unique-id='customerdashboardview-r99937047816f3fef-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView' data-api-in-loop='1'>
                              {booking.pickupDate?.substring(0, 10) || '--'} <span className="text-[#666666] mx-1" data-api-unique-id='customerdashboardview-re733bd61eab84c66-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView' data-api-in-loop='1'>→</span> {booking.returnDate?.substring(0, 10) || '--'}
                            </span>
                          </div>
                          <div className="flex items-center space-x-2 text-xs text-[#666666] truncate" data-api-unique-id='customerdashboardview-r62becbbeffeddc53-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView' data-api-in-loop='1'>
                            <MapPin className="size-3.5 text-[#999999] flex-shrink-0" data-api-unique-id='customerdashboardview-r5dcee1eee5e6a84d-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView' data-api-in-loop='1' />
                            <span className="truncate" data-api-unique-id='customerdashboardview-r3db59cb3af6622d6-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView' data-api-in-loop='1'>
                              {booking.pickupCityName || 'N/A'} <span className="text-[#999999] mx-1" data-api-unique-id='customerdashboardview-r12ea8cfd6439e6f7-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView' data-api-in-loop='1'>→</span> {booking.dropoffCityName || 'N/A'}
                            </span>
                          </div>
                        </div>

                        {/* Col 4: Status */}
                        <div className="col-span-2 flex items-center min-w-0" data-api-unique-id='customerdashboardview-r69218768c372ca42-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView' data-api-in-loop='1'>
                          <span className={`inline-flex items-center px-3 py-1 rounded-sm text-xs font-bold uppercase tracking-[0.1em] border truncate max-w-full ${getStatusBadgeStyle(booking.status)}`} data-api-unique-id='customerdashboardview-rfb2d6743963c4304-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView' data-api-in-loop='1'>
                            {statusLabels[booking.status] || booking.status}
                          </span>
                        </div>

                        {/* Col 5: Action */}
                        <div className="col-span-1 flex justify-end" data-api-unique-id='customerdashboardview-r796701756eaf7d81-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView' data-api-in-loop='1'>
                          <button onClick={() => handleQuickView(booking.id)} className="bg-transparent text-[#1a1a1a] border border-[#e5e5e5] rounded-sm px-4 py-2 hover:bg-[#f8f9fa] hover:border-[#1a1a1a]/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] font-body text-xs font-bold tracking-[0.1em] uppercase whitespace-nowrap" data-api-unique-id='customerdashboardview-r10af5ff0f8b16b8a-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView' data-api-in-loop='1'>
                            Quick View
                          </button>
                        </div>
                      </div>)}
                  </div>
                </div>
              </div> : (/* Empty State */
          <div className="flex flex-col items-center justify-center py-32 px-8 text-center bg-[#f8f9fa]" data-api-unique-id='customerdashboardview-r9b0d005b4de7cdea-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView'>
                <div className="size-20 rounded-full bg-[#ffffff] border border-[#e5e5e5] flex items-center justify-center mb-6 shadow-sm" data-api-unique-id='customerdashboardview-rb095817d0c101e66-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView'>
                  <CarFront className="size-8 text-[#666666]" data-api-unique-id='customerdashboardview-r69f8877d8a18344d-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView' />
                </div>
                <h3 className="font-header text-2xl font-semibold text-[#1a1a1a] mb-2 truncate max-w-full" data-api-unique-id='customerdashboardview-rd96d0e31be30820c-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView'>
                  No Journey History Found
                </h3>
                <p className="font-body text-[#666666] max-w-md mx-auto mb-8 line-clamp-2" data-api-unique-id='customerdashboardview-r52701b4bc9682c22-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView'>
                  Your dossier is currently empty. Experience the unparalleled luxury of traversing Morocco in a premium vehicle.
                </p>
                <button onClick={handleBrowseFleet} className="inline-flex items-center justify-center font-body font-bold tracking-[0.1em] uppercase transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] whitespace-nowrap bg-[#d4af37] text-white border-none rounded-sm px-8 py-4 hover:bg-[#b8860b] hover:shadow-md hover:scale-[1.02] active:scale-[0.98]" data-api-unique-id='customerdashboardview-r9292f07e5f1def8b-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView'>
                  Book Your First Ride
                </button>
              </div>)}

            {/* Pagination Panel */}
            {bookings && bookings.length > 0 && !bookingsLoading && <div className="px-8 py-6 border-t border-[#e5e5e5] bg-[#f8f9fa] flex flex-col sm:flex-row items-center justify-between gap-4" data-api-unique-id='customerdashboardview-r576d38367fda0e6e-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView'>
                <p className="font-body text-xs text-[#666666] font-semibold tracking-[0.1em] uppercase order-2 sm:order-1 truncate" data-api-unique-id='customerdashboardview-r12606e2f1f88c357-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView'>
                  Page <span className="text-[#1a1a1a]" data-api-unique-id='customerdashboardview-r43e9df9fb3b92093-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView'>{page}</span> of <span className="text-[#1a1a1a]" data-api-unique-id='customerdashboardview-rdf6c39741e890f1c-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView'>{Math.ceil(totalBookings / pageSize) || 1}</span>
                </p>
                <div className="flex items-center space-x-4 order-1 sm:order-2 w-full sm:w-auto justify-between sm:justify-end" data-api-unique-id='customerdashboardview-rb7fef1f82acaf79e-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView'>
                  <button onClick={handlePrevPage} disabled={page <= 1} className="bg-[#ffffff] text-[#1a1a1a] border border-[#e5e5e5] rounded-sm px-6 py-3 hover:bg-[#f8f9fa] hover:border-[#666666]/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] font-body text-xs font-bold tracking-[0.1em] uppercase disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap" data-api-unique-id='customerdashboardview-rcb2d25c08363f4ec-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView'>
                    Previous
                  </button>
                  <button onClick={handleNextPage} disabled={page * pageSize >= totalBookings} className="bg-[#ffffff] text-[#1a1a1a] border border-[#e5e5e5] rounded-sm px-6 py-3 hover:bg-[#f8f9fa] hover:border-[#666666]/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] font-body text-xs font-bold tracking-[0.1em] uppercase disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap" data-api-unique-id='customerdashboardview-r404305ca7aa9f0c8-s519842557' data-api-unique-page-name='src/frontend/components/CustomerDashboardView'>
                    Next
                  </button>
                </div>
              </div>}
            
          </div>
        </div>
      </section>
    </div>;
};