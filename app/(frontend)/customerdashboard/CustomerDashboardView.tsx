'use client'

import React from 'react';
import type { CustomerDashboardState, CustomerDashboardHandlers } from '@/frontend/hooks/useCustomerDashboard';
import { Skeleton } from '@/components/ui/skeleton';
import { 
  ArrowRight, 
  Activity, 
  CheckCircle2, 
  XCircle, 
  Archive, 
  MapPin, 
  CalendarDays, 
  CarFront 
} from 'lucide-react';
import EditableImg from "@/@base/EditableImg";

interface Props {
  state: CustomerDashboardState;
  handlers: CustomerDashboardHandlers;
}

export const CustomerDashboardView = ({ state, handlers }: Props) => {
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

  // Helper for status badge styling based on premium dark theme tokens
  const getStatusBadgeStyle = (status: string) => {
    const s = status.toUpperCase();
    if (['ACTIVE', 'CONFIRMED', 'PENDING'].includes(s)) {
      return 'bg-[#d4af37]/10 text-[#d4af37] border-[#d4af37]/30 shadow-[0_0_12px_-2px_#d4af3740]';
    }
    if (['COMPLETED'].includes(s)) {
      return 'bg-[#f5f5f5]/5 text-[#f5f5f5] border-[#f5f5f5]/20';
    }
    if (['CANCELLED'].includes(s)) {
      return 'bg-[#8c1c13]/10 text-[#f5f5f5] border-[#8c1c13]/40';
    }
    return 'bg-[#1a1a1a] text-[#888888] border-[#2a2a2a]';
  };

  return (
    <div className="min-h-screen bg-[#080808] text-[#f5f5f5] selection:bg-[#d4af37] selection:text-[#080808] flex flex-col font-body">
      
      {/* SECTION 1: Dashboard Hero Banner */}
      <section className="w-full bg-[#080808] relative overflow-hidden" data-controller-name="Dashboard Hero">
        {/* Background Layer */}
        <div className="absolute inset-0 z-0">
          <EditableImg
            propKey="dashboard-hero-bg"
            needLargeImage={true}
            description="Cinematic wide shot of a luxury dark sedan driving through a Moroccan desert road at midnight, dramatic lighting, deep shadows, highly reflective car paint"
            keywords="luxury dark car midnight morocco landscape"
            className="w-full h-full object-cover"
          />
          {/* Base dimming for contrast */}
          <div className="absolute inset-0 bg-[#080808]/60" />
          {/* Cinematic Grain Texture */}
          <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E')]" />
        </div>

        {/* Inner Container */}
        <div className="container mx-auto px-8 py-24 relative z-10 flex items-center justify-center">
          {/* Frosted Glassmorphic Panel */}
          <div className="w-full bg-[#0a0a0a99] backdrop-blur-[16px] shadow-[inset_0_1px_0_0_#ffffff1a,inset_1px_0_0_0_#ffffff0d,0_32px_64px_-16px_#000000cc] rounded-lg border border-[#ffffff0d] p-8 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Column (8/12) */}
            <div className="lg:col-span-8 flex flex-col space-y-4">
              {statsLoading ? (
                <>
                  <Skeleton className="h-12 w-3/4 bg-[#1a1a1a]" />
                  <Skeleton className="h-6 w-1/2 bg-[#1a1a1a]" />
                </>
              ) : (
                <>
                  <h1 className="font-display text-4xl lg:text-5xl font-extrabold tracking-tight uppercase text-[#f5f5f5] drop-shadow-[0_4px_12px_#00000099] line-clamp-2 min-w-0">
                    Welcome to the driver's seat, {stats?.memberName || 'Guest'}
                  </h1>
                  <p className="font-body text-lg text-[#888888] leading-relaxed line-clamp-2 min-w-0">
                    Your Moroccan journeys and premium reservations at a glance.
                  </p>
                </>
              )}
            </div>

            {/* Right Column (4/12) */}
            <div className="lg:col-span-4 flex justify-start lg:justify-end w-full">
              <button 
                onClick={handleBrowseFleet}
                className="w-full lg:w-auto inline-flex items-center justify-center font-body font-bold tracking-[0.1em] uppercase transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] whitespace-nowrap bg-[#d4af37] text-[#080808] border-none rounded-sm px-8 py-5 hover:bg-[#b8860b] hover:shadow-[0_0_24px_-4px_#d4af3766] hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808]"
              >
                <span className="truncate">Browse Premium Fleet</span>
                <ArrowRight className="ml-3 size-5 flex-shrink-0" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Booking Overview (Summary Cards) */}
      <section className="w-full bg-[#080808] relative overflow-hidden" data-controller-name="Booking Overview Metrics">
        <div className="container mx-auto px-8 py-20">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
            {statsLoading ? (
              Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="lg:col-span-3">
                  <Skeleton className="h-32 w-full rounded-lg bg-[#111111]" />
                </div>
              ))
            ) : (
              <>
                {/* Card 1: Active */}
                <div className="lg:col-span-3 bg-[#111111] border-none rounded-lg p-6 shadow-[0_24px_48px_-12px_#00000099] transition-all duration-700 hover:brightness-110 hover:shadow-[0_32px_64px_-16px_#000000cc] hover:-translate-y-1 flex flex-col space-y-4 group">
                  <div className="flex items-center space-x-3 text-[#888888]">
                    <div className="size-10 rounded-full bg-[#1a1a1a] flex items-center justify-center group-hover:bg-[#d4af37]/10 transition-colors duration-500">
                      <Activity className="size-4 text-[#d4af37]" />
                    </div>
                    <h3 className="font-body text-xs font-semibold tracking-[0.2em] uppercase truncate flex-1 min-w-0">
                      Active Bookings
                    </h3>
                  </div>
                  <div className="font-body text-4xl font-extrabold text-[#f5f5f5] truncate">
                    {stats?.activeCount || 0}
                  </div>
                </div>

                {/* Card 2: Completed */}
                <div className="lg:col-span-3 bg-[#111111] border-none rounded-lg p-6 shadow-[0_24px_48px_-12px_#00000099] transition-all duration-700 hover:brightness-110 hover:shadow-[0_32px_64px_-16px_#000000cc] hover:-translate-y-1 flex flex-col space-y-4 group">
                  <div className="flex items-center space-x-3 text-[#888888]">
                    <div className="size-10 rounded-full bg-[#1a1a1a] flex items-center justify-center group-hover:bg-[#f5f5f5]/10 transition-colors duration-500">
                      <CheckCircle2 className="size-4 text-[#f5f5f5]" />
                    </div>
                    <h3 className="font-body text-xs font-semibold tracking-[0.2em] uppercase truncate flex-1 min-w-0">
                      Completed Rentals
                    </h3>
                  </div>
                  <div className="font-body text-4xl font-extrabold text-[#f5f5f5] truncate">
                    {stats?.completedCount || 0}
                  </div>
                </div>

                {/* Card 3: Cancelled */}
                <div className="lg:col-span-3 bg-[#111111] border-none rounded-lg p-6 shadow-[0_24px_48px_-12px_#00000099] transition-all duration-700 hover:brightness-110 hover:shadow-[0_32px_64px_-16px_#000000cc] hover:-translate-y-1 flex flex-col space-y-4 group">
                  <div className="flex items-center space-x-3 text-[#888888]">
                    <div className="size-10 rounded-full bg-[#1a1a1a] flex items-center justify-center group-hover:bg-[#8c1c13]/10 transition-colors duration-500">
                      <XCircle className="size-4 text-[#8c1c13]" />
                    </div>
                    <h3 className="font-body text-xs font-semibold tracking-[0.2em] uppercase truncate flex-1 min-w-0">
                      Cancelled Bookings
                    </h3>
                  </div>
                  <div className="font-body text-4xl font-extrabold text-[#f5f5f5] truncate">
                    {stats?.cancelledCount || 0}
                  </div>
                </div>

                {/* Card 4: Total */}
                <div className="lg:col-span-3 bg-[#111111] border-none rounded-lg p-6 shadow-[0_24px_48px_-12px_#00000099] transition-all duration-700 hover:brightness-110 hover:shadow-[0_32px_64px_-16px_#000000cc] hover:-translate-y-1 flex flex-col space-y-4 group relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[#d4af37]/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
                  <div className="flex items-center space-x-3 text-[#888888] relative z-10">
                    <div className="size-10 rounded-full bg-[#1a1a1a] flex items-center justify-center">
                      <Archive className="size-4 text-[#f5f5f5]" />
                    </div>
                    <h3 className="font-body text-xs font-semibold tracking-[0.2em] uppercase truncate flex-1 min-w-0">
                      Total Bookings
                    </h3>
                  </div>
                  <div className="font-body text-4xl font-extrabold text-[#f5f5f5] truncate relative z-10">
                    {stats?.totalCount || 0}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 3: Recent Bookings Roster */}
      <section className="w-full bg-[#080808] relative overflow-hidden" data-controller-name="Booking History Panel">
        <div className="container mx-auto px-8 py-20">
          
          <div className="mb-10 flex items-center justify-between">
            <h2 className="font-header text-3xl lg:text-4xl font-bold tracking-tight text-[#f5f5f5] uppercase truncate">
              Recent Bookings
            </h2>
          </div>

          <div className="w-full bg-[#111111] shadow-[inset_0_1px_0_0_#ffffff1a,inset_1px_0_0_0_#ffffff0d,0_24px_48px_-12px_#00000099] rounded-lg border-none overflow-hidden">
            
            {bookingsLoading ? (
              <div className="p-8 space-y-4">
                <Skeleton className="h-16 w-full bg-[#1a1a1a] rounded-sm" />
                <Skeleton className="h-16 w-full bg-[#1a1a1a] rounded-sm" />
                <Skeleton className="h-16 w-full bg-[#1a1a1a] rounded-sm" />
              </div>
            ) : bookings && bookings.length > 0 ? (
              <div className="w-full overflow-x-auto">
                <div className="min-w-[1024px] flex flex-col">
                  
                  {/* Table Header Row (Grid Aligned 12-col) */}
                  <div className="grid grid-cols-12 gap-6 px-8 py-5 border-b border-[#2a2a2a] bg-[#0a0a0a]/50 text-[#888888] font-body text-xs font-semibold tracking-[0.2em] uppercase">
                    <div className="col-span-2 truncate">Booking Code</div>
                    <div className="col-span-4 truncate">Vehicle</div>
                    <div className="col-span-3 truncate">Rental Period</div>
                    <div className="col-span-2 truncate">Status</div>
                    <div className="col-span-1 text-right truncate">Action</div>
                  </div>

                  {/* Table Data Rows */}
                  <div className="flex flex-col">
                    {bookings.map((booking) => (
                      <div 
                        key={booking.id} 
                        className="grid grid-cols-12 gap-6 px-8 py-6 border-b border-[#2a2a2a] last:border-none items-center group hover:bg-[#161616] transition-colors duration-300"
                      >
                        {/* Col 1: Booking Code */}
                        <div className="col-span-2">
                          <span className="font-body text-sm font-semibold text-[#f5f5f5] truncate block bg-[#1a1a1a] px-3 py-1.5 rounded-sm w-max border border-[#2a2a2a]">
                            {booking.bookingCode}
                          </span>
                        </div>

                        {/* Col 2: Vehicle */}
                        <div className="col-span-4 flex items-center space-x-4 min-w-0">
                          <div className="size-14 rounded-md overflow-hidden flex-shrink-0 bg-[#080808] border border-[#2a2a2a] relative">
                            {booking.carPrimaryImageUrl ? (
                              <EditableImg 
                                propKey={`car-img-${booking.id}`}
                                keywords={booking.carPrimaryImageUrl}
                                className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-[#888888]">
                                <CarFront className="size-6" />
                              </div>
                            )}
                          </div>
                          <div className="flex flex-col min-w-0 justify-center">
                            <span className="font-header text-base font-semibold text-[#f5f5f5] truncate block">
                              {booking.carModelName || 'Premium Vehicle'}
                            </span>
                            <span className="font-body text-xs text-[#888888] tracking-wider uppercase truncate mt-0.5">
                              Luxury Fleet
                            </span>
                          </div>
                        </div>

                        {/* Col 3: Rental Period */}
                        <div className="col-span-3 flex flex-col space-y-2 min-w-0">
                          <div className="flex items-center space-x-2 text-sm text-[#e0e0e0] truncate">
                            <CalendarDays className="size-3.5 text-[#888888] flex-shrink-0" />
                            <span className="truncate">
                              {booking.pickupDate?.substring(0, 10) || '--'} <span className="text-[#888888] mx-1">→</span> {booking.returnDate?.substring(0, 10) || '--'}
                            </span>
                          </div>
                          <div className="flex items-center space-x-2 text-xs text-[#888888] truncate">
                            <MapPin className="size-3.5 text-[#555555] flex-shrink-0" />
                            <span className="truncate">
                              {booking.pickupCityName || 'N/A'} <span className="text-[#555555] mx-1">→</span> {booking.dropoffCityName || 'N/A'}
                            </span>
                          </div>
                        </div>

                        {/* Col 4: Status */}
                        <div className="col-span-2 flex items-center min-w-0">
                          <span className={`inline-flex items-center px-3 py-1 rounded-sm text-xs font-bold uppercase tracking-[0.1em] border truncate max-w-full ${getStatusBadgeStyle(booking.status)}`}>
                            {statusLabels[booking.status] || booking.status}
                          </span>
                        </div>

                        {/* Col 5: Action */}
                        <div className="col-span-1 flex justify-end">
                          <button 
                            onClick={() => handleQuickView(booking.id)}
                            className="bg-transparent text-[#f5f5f5] border border-[#2a2a2a] rounded-sm px-4 py-2 hover:bg-[#1a1a1a] hover:border-[#f5f5f5]/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] font-body text-xs font-bold tracking-[0.1em] uppercase whitespace-nowrap"
                          >
                            Quick View
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              /* Empty State */
              <div className="flex flex-col items-center justify-center py-32 px-8 text-center bg-[#0a0a0a]">
                <div className="size-20 rounded-full bg-[#1a1a1a] flex items-center justify-center mb-6 shadow-[inset_0_1px_0_0_#ffffff0d]">
                  <CarFront className="size-8 text-[#888888]" />
                </div>
                <h3 className="font-header text-2xl font-semibold text-[#f5f5f5] mb-2 truncate max-w-full">
                  No Journey History Found
                </h3>
                <p className="font-body text-[#888888] max-w-md mx-auto mb-8 line-clamp-2">
                  Your dossier is currently empty. Experience the unparalleled luxury of traversing Morocco in a premium vehicle.
                </p>
                <button 
                  onClick={handleBrowseFleet}
                  className="inline-flex items-center justify-center font-body font-bold tracking-[0.1em] uppercase transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] whitespace-nowrap bg-[#d4af37] text-[#080808] border-none rounded-sm px-8 py-4 hover:bg-[#b8860b] hover:shadow-[0_0_24px_-4px_#d4af3766] hover:scale-[1.02] active:scale-[0.98]"
                >
                  Book Your First Ride
                </button>
              </div>
            )}

            {/* Pagination Panel */}
            {bookings && bookings.length > 0 && !bookingsLoading && (
              <div className="px-8 py-6 border-t border-[#2a2a2a] bg-[#0a0a0a]/80 flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="font-body text-xs text-[#888888] font-semibold tracking-[0.1em] uppercase order-2 sm:order-1 truncate">
                  Page <span className="text-[#f5f5f5]">{page}</span> of <span className="text-[#f5f5f5]">{Math.ceil(totalBookings / pageSize) || 1}</span>
                </p>
                <div className="flex items-center space-x-4 order-1 sm:order-2 w-full sm:w-auto justify-between sm:justify-end">
                  <button 
                    onClick={handlePrevPage} 
                    disabled={page <= 1}
                    className="bg-[#1a1a1a] text-[#e0e0e0] border border-[#2a2a2a] rounded-sm px-6 py-3 hover:bg-[#222222] hover:border-[#888888]/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e0e0e0] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] font-body text-xs font-bold tracking-[0.1em] uppercase disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
                  >
                    Previous
                  </button>
                  <button 
                    onClick={handleNextPage} 
                    disabled={page * pageSize >= totalBookings}
                    className="bg-[#1a1a1a] text-[#e0e0e0] border border-[#2a2a2a] rounded-sm px-6 py-3 hover:bg-[#222222] hover:border-[#888888]/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e0e0e0] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] font-body text-xs font-bold tracking-[0.1em] uppercase disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
            
          </div>
        </div>
      </section>
    </div>
  );
};
