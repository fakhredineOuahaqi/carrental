'use client';

import React from 'react';
import type { CustomerBookingFilterStatus, CustomerBookingStatus } from '@/frontend/actions/CustomerBookings';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import type { CustomerBookingsState, CustomerBookingsHandlers } from '@/frontend/hooks/useCustomerBookings';
import EditableImg from "@/@base/EditableImg";
import { Calendar, MapPin, SearchX, CircleDot, Square, ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';

// ===== UI Constants =====
const FILTER_STATUS_LABELS: Record<CustomerBookingFilterStatus, string> = {
  ALL: 'ALL',
  PENDING: 'PENDING',
  CONFIRMED: 'CONFIRMED',
  ACTIVE: 'ACTIVE',
  COMPLETED: 'COMPLETED',
  CANCELLED: 'CANCELLED'
};
const getStatusClasses = (status: CustomerBookingStatus) => {
  switch (status) {
    case 'ACTIVE':
    case 'CONFIRMED':
      return 'bg-[#d4af37]/10 text-[#d4af37] border-[#d4af37]/30 hover:bg-[#d4af37]/20';
    case 'PENDING':
      return 'bg-[#1a1a1a] text-[#e0e0e0] border-[#2a2a2a] hover:bg-[#2a2a2a]';
    case 'CANCELLED':
      return 'bg-[#8c1c13]/10 text-[#f5f5f5] border-[#8c1c13]/30 hover:bg-[#8c1c13]/20';
    case 'COMPLETED':
      return 'bg-transparent text-[#888888] border-[#2a2a2a] hover:bg-[#1a1a1a]';
    default:
      return 'bg-[#1a1a1a] text-[#e0e0e0] border-[#2a2a2a]';
  }
};
interface Props {
  state: CustomerBookingsState;
  handlers: CustomerBookingsHandlers;
}
export const CustomerBookingsView = ({
  state,
  handlers
}: Props) => {
  const {
    activeStatus,
    list,
    page,
    loading,
    totalPages,
    allFilterKeys
  } = state;
  const {
    handleTabChange,
    handleViewDetails,
    handlePrevPage,
    handleNextPage,
    formatDateForDisplay
  } = handlers;
  return <main className="bg-[#080808] min-h-screen text-[#f5f5f5] font-body selection:bg-[#d4af37] selection:text-[#080808]" data-api-unique-id="customerbookingsview-rc29156c5198a94bb-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView">
      
      {/* 1. Page Header [Hero Section] */}
      <section className="w-full relative overflow-hidden bg-[#080808]" data-controller-name="My Reservations Hero" data-api-unique-id="customerbookingsview-r63f038622ef40b0f-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView">
        {/* Absolute Background Layer */}
        <div className="absolute inset-0 z-0" data-api-unique-id="customerbookingsview-r1d62ff4811e97fdf-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView">
          <EditableImg propKey="hero-background" keywords="dark luxury car midnight cinematic" description="A sleek luxury sedan parked on a dark, wet Moroccan road at midnight, cinematic lighting revealing brushed metal contours, deep shadows, glossy reflections, premium automotive photography" needLargeImage className="w-full h-full object-cover" data-api-unique-id="customerbookingsview-r42f2c4525a7eb3c1-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView" />
          {/* Heavy tint overlays for contrast */}
          <div className="absolute inset-0 bg-[#080808]/80 mix-blend-multiply" data-api-unique-id="customerbookingsview-r3c3bf88f5cea7572-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/60 to-[#080808]/30" data-api-unique-id="customerbookingsview-r911670cc0ee30f73-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView" />
          {/* Subtle noise texture overlay */}
          <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
        }} data-api-unique-id="customerbookingsview-r43554fdcfff8c39d-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView" />
        </div>

        <div className="container mx-auto px-8 py-24 relative z-10 flex flex-col items-start justify-end min-h-[40vh]" data-api-unique-id="customerbookingsview-r7d809f99bb874847-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView">
          <div className="bg-[#0a0a0a99] backdrop-blur-[16px] shadow-[inset_0_1px_0_0_#ffffff1a,inset_1px_0_0_0_#ffffff0d,0_24px_48px_-12px_#00000099] rounded-lg p-8 md:p-12 border-b-[1px] border-[#f5f5f5]/10 w-full md:w-auto min-w-[50%]" data-api-unique-id="customerbookingsview-r5df209598182a4e7-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView">
            <h1 className="font-display text-4xl md:text-5xl font-extrabold tracking-tight uppercase text-[#f5f5f5] mb-4 truncate" data-api-unique-id="customerbookingsview-r82b1054174fbe74d-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView">
              MY RESERVATIONS
            </h1>
            <p className="font-body text-base text-[#888888] leading-relaxed line-clamp-2 md:line-clamp-3" data-api-unique-id="customerbookingsview-rb271834102531c5c-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView">
              Manage your premium fleet bookings, view itineraries, and track rental lifecycles.
            </p>
          </div>
        </div>
      </section>

      {/* 2 & 3. Control Deck & Bookings Grid */}
      <section className="w-full relative overflow-hidden bg-[#080808]" data-controller-name="Reservations Data Grid" data-api-unique-id="customerbookingsview-r69a74fff8087a032-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView">
        <div className="container mx-auto px-8 py-20 flex flex-col gap-12" data-api-unique-id="customerbookingsview-r86143f9ee770e7a6-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView">
          
          {/* Filter Tabs Deck */}
          <div className="flex w-full overflow-x-auto pb-4 scrollbar-hide" data-api-unique-id="customerbookingsview-rab4a3597905bf0ae-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView">
            <Tabs value={activeStatus} onValueChange={handleTabChange} className="w-full" data-api-unique-id="customerbookingsview-ra4298d05f3d7ab1d-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView">
              <TabsList className="inline-flex h-auto w-auto items-center justify-start rounded-lg bg-[#0a0a0a99] backdrop-blur-[16px] shadow-[inset_0_1px_0_0_#ffffff1a,inset_1px_0_0_0_#ffffff0d] p-2 gap-2 border-none" data-api-unique-id="customerbookingsview-rfbaff93b1303b111-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView">
                {allFilterKeys.map((key, index) => <TabsTrigger key={key} value={key} className="px-6 py-3 font-body text-xs font-semibold tracking-[0.2em] uppercase rounded-sm text-[#888888] transition-all duration-300 hover:text-[#f5f5f5] data-[state=active]:bg-transparent data-[state=active]:text-[#d4af37] data-[state=active]:shadow-[inset_0_-2px_0_0_#d4af37] whitespace-nowrap" data-api-unique-id="customerbookingsview-r93fbbefbb6e566d0-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView" data-api-in-loop="1">
                    {FILTER_STATUS_LABELS[key]}
                  </TabsTrigger>)}
              </TabsList>
            </Tabs>
          </div>

          {/* Data Grid Section */}
          <div className="flex flex-col w-full" data-api-unique-id="customerbookingsview-rd8b128dfb716c579-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView">
            
            {/* Grid Header (Desktop Only) */}
            {!loading && list.length > 0 && <div className="hidden lg:grid grid-cols-12 gap-8 px-6 pb-4 border-b border-[#2a2a2a] mb-6 font-body text-xs font-semibold tracking-[0.2em] uppercase text-[#888888]" data-api-unique-id="customerbookingsview-r4af45df5a458755f-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView">
                <div className="col-span-3" data-api-unique-id="customerbookingsview-rce02230f42ab16ad-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView">VEHICLE</div>
                <div className="col-span-2" data-api-unique-id="customerbookingsview-r35c056c3eb981665-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView">REFERENCE</div>
                <div className="col-span-3" data-api-unique-id="customerbookingsview-r79d0e074130f7f6a-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView">ITINERARY</div>
                <div className="col-span-1" data-api-unique-id="customerbookingsview-rb85777780682d6d6-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView">STATUS</div>
                <div className="col-span-1" data-api-unique-id="customerbookingsview-r7a873c16c910c085-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView">TOTAL</div>
                <div className="col-span-2 text-right" data-api-unique-id="customerbookingsview-r331c9c5857bf36fd-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView">ACTION</div>
              </div>}

            {/* Grid Content */}
            {loading ? <div className="flex flex-col items-center justify-center py-32 space-y-6 bg-[#111111]/50 rounded-lg shadow-[inset_0_1px_0_0_#ffffff0d]" data-api-unique-id="customerbookingsview-r2038b56e2164dda5-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView">
                <Loader2 className="size-10 text-[#d4af37] animate-spin" strokeWidth={1.5} data-api-unique-id="customerbookingsview-r42c713d20531e4fc-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView" />
                <p className="font-body text-sm tracking-[0.1em] text-[#888888] uppercase" data-api-unique-id="customerbookingsview-r6fb10acc97e608bd-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView">Syncing Fleet Data...</p>
              </div> : list.length === 0 ? <div className="bg-[#0a0a0a99] backdrop-blur-[16px] shadow-[inset_0_1px_0_0_#ffffff1a,inset_1px_0_0_0_#ffffff0d,0_24px_48px_-12px_#00000099] rounded-lg p-16 flex flex-col items-center text-center" data-api-unique-id="customerbookingsview-r9a10012f958ae903-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView">
                <div className="size-20 rounded-full bg-[#1a1a1a]/80 flex items-center justify-center text-[#d4af37] backdrop-blur-md mb-8" data-api-unique-id="customerbookingsview-r46f0d936e3e7e348-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView">
                  <SearchX className="size-10" strokeWidth={1.5} data-api-unique-id="customerbookingsview-rb6aa9762e3dfc126-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView" />
                </div>
                <h3 className="font-header text-2xl font-semibold tracking-tight text-[#f5f5f5] mb-3 uppercase truncate w-full" data-api-unique-id="customerbookingsview-r9f09e5b81c1b5fbc-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView">
                  NO RESERVATIONS FOUND
                </h3>
                <p className="font-body text-[#888888] leading-relaxed line-clamp-2 w-full" data-api-unique-id="customerbookingsview-rbf9c75461f9f67ff-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView">
                  Your selected fleet lifecycle criteria yielded no results.
                </p>
              </div> : <div className="flex flex-col space-y-4 w-full" data-api-unique-id="customerbookingsview-r75f1cdbf73a7abf7-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView">
                {list.map((item, index) => <div key={item.booking_id} className="group bg-[#111111] rounded-lg p-5 flex flex-col lg:grid lg:grid-cols-12 lg:gap-8 gap-6 items-start lg:items-center relative overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] shadow-[0_24px_48px_-12px_#00000099,inset_0_1px_0_0_#ffffff05] hover:shadow-[0_32px_64px_-16px_#000000cc,inset_0_1px_0_0_#ffffff1a,0_0_30px_-5px_#d4af371a] hover:scale-[1.01] hover:brightness-110 border-none" data-api-unique-id="customerbookingsview-r0bd4d42fc3505e9d-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView" data-api-in-loop="1">
                    
                    {/* Col 1: Vehicle Detail */}
                    <div className="col-span-12 lg:col-span-3 flex items-center w-full min-w-0" data-api-unique-id="customerbookingsview-r2051774c30a0d7d6-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView" data-api-in-loop="1">
                      <div className="w-28 lg:w-32 aspect-video shrink-0 rounded-sm overflow-hidden mr-5 shadow-lg bg-[#080808]" data-api-unique-id="customerbookingsview-r2ededbc2fb043f6b-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView" data-api-in-loop="1">
                        <EditableImg propKey={`car-img-${item.booking_id}`} keywords={item.car_primary_image_url} className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105" data-api-unique-id="customerbookingsview-rfbeedb5932a9c1e8-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView" data-api-in-loop="1" />
                      </div>
                      <div className="flex flex-col min-w-0 flex-1" data-api-unique-id="customerbookingsview-r4cf5a6d16453ddc2-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView" data-api-in-loop="1">
                        <span className="font-body text-xs tracking-[0.2em] text-[#888888] uppercase mb-1 block" data-api-unique-id="customerbookingsview-rf72a412feb5bb0f5-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView" data-api-in-loop="1">Class</span>
                        <span className="font-header text-lg font-bold text-[#f5f5f5] truncate block w-full" title={item.car_model_name} data-api-unique-id="customerbookingsview-r077d51fe2e15ea87-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView" data-api-in-loop="1" data-api-bind-info={`list-${index}-car_model_name`} data-api-map-var-name='item'>
                          {item.car_model_name}
                        </span>
                      </div>
                    </div>

                    {/* Col 2: Reference Code */}
                    <div className="col-span-12 lg:col-span-2 flex flex-col w-full min-w-0" data-api-unique-id="customerbookingsview-r16619e0c4742905a-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView" data-api-in-loop="1">
                      <span className="lg:hidden font-body text-xs tracking-[0.2em] text-[#888888] uppercase mb-1 block" data-api-unique-id="customerbookingsview-re628f98c62cc6bc8-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView" data-api-in-loop="1">Reference</span>
                      <span className="font-body text-sm font-semibold text-[#e0e0e0] truncate block w-full bg-[#1a1a1a] px-3 py-1.5 rounded-sm w-fit border border-[#2a2a2a]" data-api-unique-id="customerbookingsview-r13918f4d4ae56384-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView" data-api-in-loop="1" data-api-bind-info={`list-${index}-booking_code`} data-api-map-var-name='item'>
                        {item.booking_code}
                      </span>
                    </div>

                    {/* Col 3: Itinerary */}
                    <div className="col-span-12 lg:col-span-3 flex flex-col space-y-3 w-full min-w-0" data-api-unique-id="customerbookingsview-r699922f1c0d688d6-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView" data-api-in-loop="1">
                      <div className="flex items-start min-w-0 w-full" data-api-unique-id="customerbookingsview-r1b44cfafe33c42fa-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView" data-api-in-loop="1">
                        <CircleDot className="size-4 shrink-0 text-[#f5f5f5] mt-0.5 mr-3" strokeWidth={2} data-api-unique-id="customerbookingsview-r1f716ddd80b66e9f-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView" data-api-in-loop="1" />
                        <div className="flex flex-col min-w-0 flex-1" data-api-unique-id="customerbookingsview-rb3cc1d32db5cce45-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView" data-api-in-loop="1">
                          <span className="font-body text-sm font-medium text-[#f5f5f5] truncate block w-full" title={item.pickup_location_name} data-api-unique-id="customerbookingsview-rd453c19ef6781ad7-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView" data-api-in-loop="1" data-api-bind-info={`list-${index}-pickup_location_name`} data-api-map-var-name='item'>
                            {item.pickup_location_name}
                          </span>
                          <div className="flex items-center mt-0.5 text-[#888888]" data-api-unique-id="customerbookingsview-r1c15ae7e3c724b36-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView" data-api-in-loop="1">
                            <Calendar className="size-3 mr-1.5 shrink-0" strokeWidth={1.5} data-api-unique-id="customerbookingsview-rf5386a0c0823b96e-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView" data-api-in-loop="1" />
                            <span className="font-body text-xs truncate block" data-api-unique-id="customerbookingsview-r1b955cd41cf8e0e5-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView" data-api-in-loop="1">{formatDateForDisplay(item.booking_pickup_date)}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-start min-w-0 w-full" data-api-unique-id="customerbookingsview-rb17b1d7af16f0e17-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView" data-api-in-loop="1">
                        <Square className="size-4 shrink-0 text-[#d4af37] mt-0.5 mr-3" strokeWidth={2} data-api-unique-id="customerbookingsview-rf78b27ce3542b1a5-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView" data-api-in-loop="1" />
                        <div className="flex flex-col min-w-0 flex-1" data-api-unique-id="customerbookingsview-r5774ba59d468cc9e-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView" data-api-in-loop="1">
                          <span className="font-body text-sm font-medium text-[#f5f5f5] truncate block w-full" title={item.dropoff_location_name} data-api-unique-id="customerbookingsview-r1c3cddeeceb0968a-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView" data-api-in-loop="1" data-api-bind-info={`list-${index}-dropoff_location_name`} data-api-map-var-name='item'>
                            {item.dropoff_location_name}
                          </span>
                          <div className="flex items-center mt-0.5 text-[#888888]" data-api-unique-id="customerbookingsview-r3c1f6eafbd3c2ee3-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView" data-api-in-loop="1">
                            <Calendar className="size-3 mr-1.5 shrink-0" strokeWidth={1.5} data-api-unique-id="customerbookingsview-r875255435262c179-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView" data-api-in-loop="1" />
                            <span className="font-body text-xs truncate block" data-api-unique-id="customerbookingsview-rf714b38c9ed5520b-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView" data-api-in-loop="1">{formatDateForDisplay(item.booking_return_date)}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Col 4: Status Badge */}
                    <div className="col-span-12 lg:col-span-1 flex items-center w-full min-w-0" data-api-unique-id="customerbookingsview-r55e4990ec70bfa2b-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView" data-api-in-loop="1">
                      <span className="lg:hidden font-body text-xs tracking-[0.2em] text-[#888888] uppercase mr-4 shrink-0" data-api-unique-id="customerbookingsview-r7edfe9da3f1d17bc-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView" data-api-in-loop="1">Status</span>
                      <Badge variant="outline" className={`font-body text-[10px] font-bold tracking-[0.1em] uppercase px-3 py-1 rounded-sm border ${getStatusClasses(item.booking_status)} truncate`} data-api-unique-id="customerbookingsview-rc8ea2d433c7f1a78-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView" data-api-in-loop="1">
                        {FILTER_STATUS_LABELS[item.booking_status as CustomerBookingFilterStatus]}
                      </Badge>
                    </div>

                    {/* Col 5: Total */}
                    <div className="col-span-12 lg:col-span-1 flex items-baseline w-full min-w-0" data-api-unique-id="customerbookingsview-r9c9aee27be508982-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView" data-api-in-loop="1">
                      <span className="lg:hidden font-body text-xs tracking-[0.2em] text-[#888888] uppercase mr-4 shrink-0" data-api-unique-id="customerbookingsview-r20129248bddbf642-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView" data-api-in-loop="1">Total</span>
                      <span className="font-body text-lg font-extrabold text-[#d4af37] mr-1 shrink-0" data-api-unique-id="customerbookingsview-r5268d9f1aa395b1e-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView" data-api-in-loop="1">€</span>
                      <span className="font-body text-lg font-bold text-[#f5f5f5] truncate" data-api-unique-id="customerbookingsview-rbd287bd84eaf0edb-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView" data-api-in-loop="1" data-api-bind-info={`list-${index}-booking_total_price`} data-api-map-var-name='item'>
                        {item.booking_total_price}
                      </span>
                    </div>

                    {/* Col 6: Action */}
                    <div className="col-span-12 lg:col-span-2 flex justify-end w-full lg:w-auto mt-4 lg:mt-0" data-api-unique-id="customerbookingsview-r1572e1666b500dd9-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView" data-api-in-loop="1">
                      <Button onClick={() => handleViewDetails(item.booking_id)} className="w-full lg:w-auto bg-transparent border border-[#2a2a2a] text-[#f5f5f5] hover:bg-[#d4af37] hover:border-[#d4af37] hover:text-[#080808] hover:shadow-[0_0_24px_-4px_#d4af3766] rounded-sm px-6 py-5 font-body font-bold text-xs tracking-[0.1em] uppercase transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] shrink-0" data-api-unique-id="customerbookingsview-r5f825c4f71bdc9f9-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView" data-api-in-loop="1">
                        VIEW DETAILS
                      </Button>
                    </div>

                  </div>)}
              </div>}
          </div>

          {/* 4. Pagination System */}
          {!loading && list.length > 0 && totalPages > 1 && <div className="flex items-center justify-center w-full pt-8 border-t border-[#2a2a2a]/50" data-api-unique-id="customerbookingsview-r1de92b718535ff47-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView">
              <div className="flex items-center space-x-6 bg-[#111111] px-6 py-3 rounded-full shadow-[0_10px_15px_-3px_#000000b3,inset_0_1px_0_0_#ffffff0d]" data-api-unique-id="customerbookingsview-r72d32b7549740a83-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView">
                <Button variant="ghost" disabled={page <= 1 || loading} onClick={handlePrevPage} className="text-[#888888] hover:text-[#d4af37] hover:bg-transparent disabled:opacity-30 font-body text-xs font-semibold tracking-[0.2em] uppercase transition-colors px-2" data-api-unique-id="customerbookingsview-r342f92ae5c7ebdc3-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView">
                  <ChevronLeft className="size-4 mr-2" data-api-unique-id="customerbookingsview-ra8f730a213814baf-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView" />
                  PREV
                </Button>
                
                <div className="flex items-center space-x-2 font-body text-sm font-bold" data-api-unique-id="customerbookingsview-r4b1a3e3414933bf5-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView">
                  <span className="text-[#d4af37] w-5 text-center" data-api-unique-id="customerbookingsview-r5aa556f0f5a9b797-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView">{page}</span>
                  <span className="text-[#888888]/50" data-api-unique-id="customerbookingsview-r45b9069869d298a1-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView">/</span>
                  <span className="text-[#888888] w-5 text-center" data-api-unique-id="customerbookingsview-rd07bb4cc5af803a9-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView">{totalPages}</span>
                </div>

                <Button variant="ghost" disabled={page >= totalPages || loading} onClick={handleNextPage} className="text-[#888888] hover:text-[#d4af37] hover:bg-transparent disabled:opacity-30 font-body text-xs font-semibold tracking-[0.2em] uppercase transition-colors px-2" data-api-unique-id="customerbookingsview-r4f9485b9ceb98d3c-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView">
                  NEXT
                  <ChevronRight className="size-4 ml-2" data-api-unique-id="customerbookingsview-r436cd91b8410bae3-s1159957638" data-api-unique-page-name="src/frontend/components/CustomerBookingsView" />
                </Button>
              </div>
            </div>}

        </div>
      </section>

    </main>;
};