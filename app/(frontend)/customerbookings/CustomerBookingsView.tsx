'use client'

import React from 'react'
import type { CustomerBookingFilterStatus, CustomerBookingStatus } from '@/frontend/actions/CustomerBookings'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import type { CustomerBookingsState, CustomerBookingsHandlers } from '@/frontend/hooks/useCustomerBookings'
import EditableImg from "@/@base/EditableImg"
import { Calendar, MapPin, SearchX, CircleDot, Square, ChevronLeft, ChevronRight, Loader2 } from 'lucide-react'

// ===== UI Constants =====
const FILTER_STATUS_LABELS: Record<CustomerBookingFilterStatus, string> = {
  ALL: 'ALL',
  PENDING: 'PENDING',
  CONFIRMED: 'CONFIRMED',
  ACTIVE: 'ACTIVE',
  COMPLETED: 'COMPLETED',
  CANCELLED: 'CANCELLED',
}

const getStatusClasses = (status: CustomerBookingStatus) => {
  switch (status) {
    case 'ACTIVE':
    case 'CONFIRMED':
      return 'bg-[#d4af37]/10 text-[#d4af37] border-[#d4af37]/30 hover:bg-[#d4af37]/20'
    case 'PENDING':
      return 'bg-[#1a1a1a] text-[#e0e0e0] border-[#2a2a2a] hover:bg-[#2a2a2a]'
    case 'CANCELLED':
      return 'bg-[#8c1c13]/10 text-[#f5f5f5] border-[#8c1c13]/30 hover:bg-[#8c1c13]/20'
    case 'COMPLETED':
      return 'bg-transparent text-[#888888] border-[#2a2a2a] hover:bg-[#1a1a1a]'
    default:
      return 'bg-[#1a1a1a] text-[#e0e0e0] border-[#2a2a2a]'
  }
}

interface Props {
  state: CustomerBookingsState
  handlers: CustomerBookingsHandlers
}

export const CustomerBookingsView = ({ state, handlers }: Props) => {
  const {
    activeStatus,
    list,
    page,
    loading,
    totalPages,
    allFilterKeys
  } = state

  const {
    handleTabChange,
    handleViewDetails,
    handlePrevPage,
    handleNextPage,
    formatDateForDisplay
  } = handlers

  return (
    <main className="bg-[#080808] min-h-screen text-[#f5f5f5] font-body selection:bg-[#d4af37] selection:text-[#080808]">
      
      {/* 1. Page Header [Hero Section] */}
      <section 
        className="w-full relative overflow-hidden bg-[#080808]"
        data-controller-name="My Reservations Hero"
      >
        {/* Absolute Background Layer */}
        <div className="absolute inset-0 z-0">
          <EditableImg
            propKey="hero-background"
            keywords="dark luxury car midnight cinematic"
            description="A sleek luxury sedan parked on a dark, wet Moroccan road at midnight, cinematic lighting revealing brushed metal contours, deep shadows, glossy reflections, premium automotive photography"
            needLargeImage
            className="w-full h-full object-cover"
          />
          {/* Heavy tint overlays for contrast */}
          <div className="absolute inset-0 bg-[#080808]/80 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/60 to-[#080808]/30" />
          {/* Subtle noise texture overlay */}
          <div 
            className="absolute inset-0 pointer-events-none opacity-[0.03]" 
            style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}
          />
        </div>

        <div className="container mx-auto px-8 py-24 relative z-10 flex flex-col items-start justify-end min-h-[40vh]">
          <div className="bg-[#0a0a0a99] backdrop-blur-[16px] shadow-[inset_0_1px_0_0_#ffffff1a,inset_1px_0_0_0_#ffffff0d,0_24px_48px_-12px_#00000099] rounded-lg p-8 md:p-12 border-b-[1px] border-[#f5f5f5]/10 w-full md:w-auto min-w-[50%]">
            <h1 className="font-display text-4xl md:text-5xl font-extrabold tracking-tight uppercase text-[#f5f5f5] mb-4 truncate">
              MY RESERVATIONS
            </h1>
            <p className="font-body text-base text-[#888888] leading-relaxed line-clamp-2 md:line-clamp-3">
              Manage your premium fleet bookings, view itineraries, and track rental lifecycles.
            </p>
          </div>
        </div>
      </section>

      {/* 2 & 3. Control Deck & Bookings Grid */}
      <section 
        className="w-full relative overflow-hidden bg-[#080808]"
        data-controller-name="Reservations Data Grid"
      >
        <div className="container mx-auto px-8 py-20 flex flex-col gap-12">
          
          {/* Filter Tabs Deck */}
          <div className="flex w-full overflow-x-auto pb-4 scrollbar-hide">
            <Tabs 
              value={activeStatus} 
              onValueChange={handleTabChange} 
              className="w-full"
            >
              <TabsList className="inline-flex h-auto w-auto items-center justify-start rounded-lg bg-[#0a0a0a99] backdrop-blur-[16px] shadow-[inset_0_1px_0_0_#ffffff1a,inset_1px_0_0_0_#ffffff0d] p-2 gap-2 border-none">
                {allFilterKeys.map((key) => (
                  <TabsTrigger 
                    key={key} 
                    value={key}
                    className="px-6 py-3 font-body text-xs font-semibold tracking-[0.2em] uppercase rounded-sm text-[#888888] transition-all duration-300 hover:text-[#f5f5f5] data-[state=active]:bg-transparent data-[state=active]:text-[#d4af37] data-[state=active]:shadow-[inset_0_-2px_0_0_#d4af37] whitespace-nowrap"
                  >
                    {FILTER_STATUS_LABELS[key]}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </div>

          {/* Data Grid Section */}
          <div className="flex flex-col w-full">
            
            {/* Grid Header (Desktop Only) */}
            {!loading && list.length > 0 && (
              <div className="hidden lg:grid grid-cols-12 gap-8 px-6 pb-4 border-b border-[#2a2a2a] mb-6 font-body text-xs font-semibold tracking-[0.2em] uppercase text-[#888888]">
                <div className="col-span-3">VEHICLE</div>
                <div className="col-span-2">REFERENCE</div>
                <div className="col-span-3">ITINERARY</div>
                <div className="col-span-1">STATUS</div>
                <div className="col-span-1">TOTAL</div>
                <div className="col-span-2 text-right">ACTION</div>
              </div>
            )}

            {/* Grid Content */}
            {loading ? (
              <div className="flex flex-col items-center justify-center py-32 space-y-6 bg-[#111111]/50 rounded-lg shadow-[inset_0_1px_0_0_#ffffff0d]">
                <Loader2 className="size-10 text-[#d4af37] animate-spin" strokeWidth={1.5} />
                <p className="font-body text-sm tracking-[0.1em] text-[#888888] uppercase">Syncing Fleet Data...</p>
              </div>
            ) : list.length === 0 ? (
              <div className="bg-[#0a0a0a99] backdrop-blur-[16px] shadow-[inset_0_1px_0_0_#ffffff1a,inset_1px_0_0_0_#ffffff0d,0_24px_48px_-12px_#00000099] rounded-lg p-16 flex flex-col items-center text-center">
                <div className="size-20 rounded-full bg-[#1a1a1a]/80 flex items-center justify-center text-[#d4af37] backdrop-blur-md mb-8">
                  <SearchX className="size-10" strokeWidth={1.5} />
                </div>
                <h3 className="font-header text-2xl font-semibold tracking-tight text-[#f5f5f5] mb-3 uppercase truncate w-full">
                  NO RESERVATIONS FOUND
                </h3>
                <p className="font-body text-[#888888] leading-relaxed line-clamp-2 w-full">
                  Your selected fleet lifecycle criteria yielded no results.
                </p>
              </div>
            ) : (
              <div className="flex flex-col space-y-4 w-full">
                {list.map((item) => (
                  <div 
                    key={item.booking_id}
                    className="group bg-[#111111] rounded-lg p-5 flex flex-col lg:grid lg:grid-cols-12 lg:gap-8 gap-6 items-start lg:items-center relative overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] shadow-[0_24px_48px_-12px_#00000099,inset_0_1px_0_0_#ffffff05] hover:shadow-[0_32px_64px_-16px_#000000cc,inset_0_1px_0_0_#ffffff1a,0_0_30px_-5px_#d4af371a] hover:scale-[1.01] hover:brightness-110 border-none"
                  >
                    
                    {/* Col 1: Vehicle Detail */}
                    <div className="col-span-12 lg:col-span-3 flex items-center w-full min-w-0">
                      <div className="w-28 lg:w-32 aspect-video shrink-0 rounded-sm overflow-hidden mr-5 shadow-lg bg-[#080808]">
                        <EditableImg 
                          propKey={`car-img-${item.booking_id}`}
                          keywords={item.car_primary_image_url}
                          className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                        />
                      </div>
                      <div className="flex flex-col min-w-0 flex-1">
                        <span className="font-body text-xs tracking-[0.2em] text-[#888888] uppercase mb-1 block">Class</span>
                        <span className="font-header text-lg font-bold text-[#f5f5f5] truncate block w-full" title={item.car_model_name}>
                          {item.car_model_name}
                        </span>
                      </div>
                    </div>

                    {/* Col 2: Reference Code */}
                    <div className="col-span-12 lg:col-span-2 flex flex-col w-full min-w-0">
                      <span className="lg:hidden font-body text-xs tracking-[0.2em] text-[#888888] uppercase mb-1 block">Reference</span>
                      <span className="font-body text-sm font-semibold text-[#e0e0e0] truncate block w-full bg-[#1a1a1a] px-3 py-1.5 rounded-sm w-fit border border-[#2a2a2a]">
                        {item.booking_code}
                      </span>
                    </div>

                    {/* Col 3: Itinerary */}
                    <div className="col-span-12 lg:col-span-3 flex flex-col space-y-3 w-full min-w-0">
                      <div className="flex items-start min-w-0 w-full">
                        <CircleDot className="size-4 shrink-0 text-[#f5f5f5] mt-0.5 mr-3" strokeWidth={2} />
                        <div className="flex flex-col min-w-0 flex-1">
                          <span className="font-body text-sm font-medium text-[#f5f5f5] truncate block w-full" title={item.pickup_location_name}>
                            {item.pickup_location_name}
                          </span>
                          <div className="flex items-center mt-0.5 text-[#888888]">
                            <Calendar className="size-3 mr-1.5 shrink-0" strokeWidth={1.5} />
                            <span className="font-body text-xs truncate block">{formatDateForDisplay(item.booking_pickup_date)}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-start min-w-0 w-full">
                        <Square className="size-4 shrink-0 text-[#d4af37] mt-0.5 mr-3" strokeWidth={2} />
                        <div className="flex flex-col min-w-0 flex-1">
                          <span className="font-body text-sm font-medium text-[#f5f5f5] truncate block w-full" title={item.dropoff_location_name}>
                            {item.dropoff_location_name}
                          </span>
                          <div className="flex items-center mt-0.5 text-[#888888]">
                            <Calendar className="size-3 mr-1.5 shrink-0" strokeWidth={1.5} />
                            <span className="font-body text-xs truncate block">{formatDateForDisplay(item.booking_return_date)}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Col 4: Status Badge */}
                    <div className="col-span-12 lg:col-span-1 flex items-center w-full min-w-0">
                      <span className="lg:hidden font-body text-xs tracking-[0.2em] text-[#888888] uppercase mr-4 shrink-0">Status</span>
                      <Badge 
                        variant="outline" 
                        className={`font-body text-[10px] font-bold tracking-[0.1em] uppercase px-3 py-1 rounded-sm border ${getStatusClasses(item.booking_status)} truncate`}
                      >
                        {FILTER_STATUS_LABELS[item.booking_status as CustomerBookingFilterStatus]}
                      </Badge>
                    </div>

                    {/* Col 5: Total */}
                    <div className="col-span-12 lg:col-span-1 flex items-baseline w-full min-w-0">
                      <span className="lg:hidden font-body text-xs tracking-[0.2em] text-[#888888] uppercase mr-4 shrink-0">Total</span>
                      <span className="font-body text-lg font-extrabold text-[#d4af37] mr-1 shrink-0">€</span>
                      <span className="font-body text-lg font-bold text-[#f5f5f5] truncate">
                        {item.booking_total_price}
                      </span>
                    </div>

                    {/* Col 6: Action */}
                    <div className="col-span-12 lg:col-span-2 flex justify-end w-full lg:w-auto mt-4 lg:mt-0">
                      <Button 
                        onClick={() => handleViewDetails(item.booking_id)}
                        className="w-full lg:w-auto bg-transparent border border-[#2a2a2a] text-[#f5f5f5] hover:bg-[#d4af37] hover:border-[#d4af37] hover:text-[#080808] hover:shadow-[0_0_24px_-4px_#d4af3766] rounded-sm px-6 py-5 font-body font-bold text-xs tracking-[0.1em] uppercase transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] shrink-0"
                      >
                        VIEW DETAILS
                      </Button>
                    </div>

                  </div>
                ))}
              </div>
            )}
          </div>

          {/* 4. Pagination System */}
          {!loading && list.length > 0 && totalPages > 1 && (
            <div className="flex items-center justify-center w-full pt-8 border-t border-[#2a2a2a]/50">
              <div className="flex items-center space-x-6 bg-[#111111] px-6 py-3 rounded-full shadow-[0_10px_15px_-3px_#000000b3,inset_0_1px_0_0_#ffffff0d]">
                <Button
                  variant="ghost"
                  disabled={page <= 1 || loading}
                  onClick={handlePrevPage}
                  className="text-[#888888] hover:text-[#d4af37] hover:bg-transparent disabled:opacity-30 font-body text-xs font-semibold tracking-[0.2em] uppercase transition-colors px-2"
                >
                  <ChevronLeft className="size-4 mr-2" />
                  PREV
                </Button>
                
                <div className="flex items-center space-x-2 font-body text-sm font-bold">
                  <span className="text-[#d4af37] w-5 text-center">{page}</span>
                  <span className="text-[#888888]/50">/</span>
                  <span className="text-[#888888] w-5 text-center">{totalPages}</span>
                </div>

                <Button
                  variant="ghost"
                  disabled={page >= totalPages || loading}
                  onClick={handleNextPage}
                  className="text-[#888888] hover:text-[#d4af37] hover:bg-transparent disabled:opacity-30 font-body text-xs font-semibold tracking-[0.2em] uppercase transition-colors px-2"
                >
                  NEXT
                  <ChevronRight className="size-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

        </div>
      </section>

    </main>
  )
}
