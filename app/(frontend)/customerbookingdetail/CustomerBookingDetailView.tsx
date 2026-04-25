'use client'

import React from 'react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import EditableImg from "@/@base/EditableImg"
import { 
  ArrowUpRight, 
  ArrowDownRight, 
  Calendar, 
  Fuel, 
  Settings2, 
  Users, 
  User, 
  Ban, 
  Lock, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  Loader2,
  ShieldCheck
} from 'lucide-react'
import type { CustomerBookingDetailState, CustomerBookingDetailHandlers } from '@/frontend/hooks/useCustomerBookingDetail'

interface Props {
  state: CustomerBookingDetailState
  handlers: CustomerBookingDetailHandlers
}

export const CustomerBookingDetailView = ({ state, handlers }: Props) => {
  const { 
    loading, 
    data, 
    isCancelDialogOpen, 
    isCancelling, 
    formattedDates, 
    canCancel,
    TRANSMISSION_LABELS,
    FUEL_TYPE_LABELS 
  } = state

  const { 
    handleConfirmCancel, 
    setIsCancelDialogOpen 
  } = handlers

  // Semantic Status Configuration
  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'PENDING':
        return { 
          color: 'text-[#d4af37]', 
          border: 'border-[#d4af37]/40', 
          bg: 'bg-[#d4af37]/10', 
          icon: Clock,
          glow: 'shadow-[0_0_15px_-3px_#d4af3740]'
        };
      case 'CONFIRMED':
      case 'ACTIVE':
        return { 
          color: 'text-[#f5f5f5]', 
          border: 'border-[#f5f5f5]/30', 
          bg: 'bg-[#f5f5f5]/10', 
          icon: CheckCircle2,
          glow: 'shadow-[0_0_15px_-3px_#ffffff20]'
        };
      case 'COMPLETED':
        return { 
          color: 'text-[#888888]', 
          border: 'border-[#2a2a2a]', 
          bg: 'bg-[#111111]', 
          icon: ShieldCheck,
          glow: 'shadow-none'
        };
      case 'CANCELLED':
        return { 
          color: 'text-[#8c1c13]', 
          border: 'border-[#8c1c13]/40', 
          bg: 'bg-[#8c1c13]/10', 
          icon: Ban,
          glow: 'shadow-[0_0_15px_-3px_#8c1c1340]'
        };
      default:
        return { 
          color: 'text-[#888888]', 
          border: 'border-[#2a2a2a]', 
          bg: 'bg-[#1a1a1a]', 
          icon: AlertCircle,
          glow: 'shadow-none'
        };
    }
  };

  if (loading) {
    return (
      <section className="w-full bg-[#080808] relative overflow-hidden min-h-[60vh] flex items-center justify-center">
        {/* Cinematic noise overlay */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }} />
        <div className="container mx-auto px-8 py-20 flex flex-col items-center justify-center gap-4 text-[#888888] relative z-10">
           <Loader2 className="size-8 animate-spin text-[#d4af37]" />
           <p className="font-body text-sm font-semibold tracking-[0.2em] uppercase">Accessing Secure Matrix</p>
        </div>
      </section>
    )
  }

  if (!data || !formattedDates) {
    return (
      <section className="w-full bg-[#080808] relative overflow-hidden min-h-[60vh] flex items-center justify-center">
        <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }} />
        <div className="container mx-auto px-8 py-20 flex flex-col items-center justify-center gap-4 text-[#888888] relative z-10 text-center">
           <AlertCircle className="size-12 text-[#8c1c13] mb-2" />
           <h2 className="font-header text-2xl font-bold text-[#f5f5f5]">Record Unavailable</h2>
           <p className="font-body text-base max-w-md">The requested booking profile could not be located in the system or access is restricted.</p>
        </div>
      </section>
    )
  }

  const statusStyle = getStatusConfig(data.booking_status);
  const StatusIcon = statusStyle.icon;

  return (
    <main className="min-h-screen bg-[#080808] text-[#f5f5f5] font-body selection:bg-[#d4af37] selection:text-[#080808]">
      {/* Outer Layer: Cinematic Canvas */}
      <section className="w-full bg-transparent relative overflow-hidden" data-controller-name="Customer Booking Terminal Workspace">
        {/* Deep Space / Noise Layer */}
        <div className="absolute inset-0 pointer-events-none z-0 opacity-[0.03] mix-blend-overlay" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }} />
        
        {/* Inner Container: Strict Grid Alignment */}
        <div className="container mx-auto px-8 py-24 relative z-10 flex flex-col gap-10">
          
          {/* 1. Top Level: Global Status & Identification Row */}
          <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-[#2a2a2a] pb-6 gap-6 w-full">
            <div className="flex flex-col gap-1 min-w-0">
              <span className="font-body text-xs font-semibold tracking-[0.2em] uppercase text-[#888888]">Booking Reference</span>
              <strong className="font-header text-3xl md:text-4xl font-bold tracking-tight text-[#f5f5f5] truncate">{data.booking_code}</strong>
            </div>
            
            <div className={`px-5 py-2.5 rounded-full backdrop-blur-md border ${statusStyle.border} ${statusStyle.bg} flex items-center gap-2.5 shrink-0 ${statusStyle.glow}`}>
                <StatusIcon className={`size-4 ${statusStyle.color}`} />
                <span className={`font-body text-xs font-bold tracking-[0.1em] uppercase ${statusStyle.color}`}>
                  {formattedDates.statusLabel}
                </span>
            </div>
          </header>

          {/* 12-Column Layout Architecture */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* 2. Left Column (Span 8): Vehicle & Trip Layout */}
            <div className="col-span-1 lg:col-span-8 flex flex-col gap-8 min-w-0">
              
              {/* Panel 2A: The Cinematic Vehicle Showcase */}
              <figure className="relative w-full aspect-video rounded-lg overflow-hidden group shadow-[0_32px_64px_-16px_#000000cc] bg-[#111111]">
                <div className="absolute inset-0">
                  <EditableImg
                    propKey="car_primary_image"
                    needLargeImage={true}
                    description="Cinematic wide-angle shot of a premium luxury vehicle positioned perfectly against a moody midnight backdrop with dramatic soft studio spotlighting"
                    keywords={data.car_primary_image_url}
                    className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  />
                  {/* Brutal heavy contrast gradient for text legibility */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/60 to-transparent pointer-events-none" />
                </div>
                
                <figcaption className="absolute inset-x-0 bottom-0 p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-6 z-10">
                  <div className="flex flex-col gap-1 min-w-0 flex-1">
                    <span className="font-body text-xs font-bold tracking-[0.2em] uppercase text-[#d4af37] truncate">{data.car_category_name}</span>
                    <h2 className="font-display text-4xl md:text-5xl font-extrabold tracking-tight uppercase text-[#f5f5f5] truncate w-full drop-shadow-[0_4px_12px_#00000099]">
                      {data.car_model_name}
                    </h2>
                  </div>
                  
                  <ul className="flex items-center gap-4 text-[#f5f5f5] font-body text-sm font-semibold whitespace-nowrap bg-[#0a0a0a99] backdrop-blur-[16px] shadow-[inset_0_1px_0_0_#ffffff1a,inset_1px_0_0_0_#ffffff0d] px-5 py-3 rounded-md shrink-0">
                    <li className="flex items-center gap-2"><Settings2 className="size-4 text-[#888888]" />{TRANSMISSION_LABELS[data.car_transmission]}</li>
                    <li className="w-[1px] h-4 bg-[#2a2a2a]" />
                    <li className="flex items-center gap-2"><Fuel className="size-4 text-[#888888]" />{FUEL_TYPE_LABELS[data.car_fuel_type]}</li>
                    <li className="w-[1px] h-4 bg-[#2a2a2a]" />
                    <li className="flex items-center gap-2"><Users className="size-4 text-[#888888]" />{data.car_seats} Seats</li>
                  </ul>
                </figcaption>
              </figure>

              {/* Panel 2B: The Itinerary Matrix */}
              <div className="bg-[#111111] rounded-lg shadow-[0_24px_48px_-12px_#00000099] p-6 lg:p-8 flex flex-col gap-8">
                <header className="flex flex-col gap-3 border-b border-[#2a2a2a] pb-6">
                  <h3 className="font-header text-2xl font-bold text-[#f5f5f5] tracking-tight">Rental Itinerary</h3>
                  <div className="flex items-center gap-3 font-body text-sm text-[#888888]">
                    <span className="font-semibold">{data.booking_total_days} Days / {formattedDates.rateTypeLabel} Rate</span>
                    {data.booking_one_way && (
                      <div className="flex items-center gap-2">
                        <span className="size-1.5 rounded-full bg-[#d4af37]" />
                        <span className="text-[#d4af37] font-bold tracking-[0.1em] uppercase text-xs">One-Way Trip</span>
                      </div>
                    )}
                  </div>
                </header>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 relative">
                  {/* Subtle Timeline connector on desktop */}
                  <div className="hidden md:block absolute left-1/2 top-8 bottom-8 w-[1px] bg-[#2a2a2a] -translate-x-1/2 z-0" />

                  {/* Departure Block */}
                  <div className="flex gap-5 relative z-10">
                    <div className="size-12 rounded-full bg-[#1a1a1a] flex flex-shrink-0 items-center justify-center shadow-[inset_0_1px_0_0_#ffffff1a]">
                      <ArrowUpRight className="size-5 text-[#d4af37]" />
                    </div>
                    <div className="flex flex-col gap-2 min-w-0 flex-1">
                      <span className="font-body text-xs font-bold tracking-[0.2em] uppercase text-[#888888]">Pick-up</span>
                      <p className="font-header text-lg font-bold text-[#f5f5f5] line-clamp-2">{data.pickup_location_name}</p>
                      <div className="inline-flex items-center gap-2 bg-[#080808] border border-[#2a2a2a] px-3 py-2 rounded-sm mt-2 w-fit">
                        <Calendar className="size-4 text-[#d4af37]" />
                        <time className="font-body text-sm font-semibold text-[#f5f5f5] truncate">{formattedDates.pickupDate}</time>
                      </div>
                    </div>
                  </div>
                  
                  {/* Return Block */}
                  <div className="flex gap-5 relative z-10">
                    <div className="size-12 rounded-full bg-[#1a1a1a] flex flex-shrink-0 items-center justify-center shadow-[inset_0_1px_0_0_#ffffff1a]">
                      <ArrowDownRight className="size-5 text-[#888888]" />
                    </div>
                    <div className="flex flex-col gap-2 min-w-0 flex-1">
                      <span className="font-body text-xs font-bold tracking-[0.2em] uppercase text-[#888888]">Drop-off</span>
                      <p className="font-header text-lg font-bold text-[#f5f5f5] line-clamp-2">{data.dropoff_location_name}</p>
                      <div className="inline-flex items-center gap-2 bg-[#080808] border border-[#2a2a2a] px-3 py-2 rounded-sm mt-2 w-fit">
                        <Calendar className="size-4 text-[#888888]" />
                        <time className="font-body text-sm font-semibold text-[#f5f5f5] truncate">{formattedDates.dropoffDate}</time>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* 3. Right Column (Span 4): Financials & Commands */}
            <aside className="col-span-1 lg:col-span-4 flex flex-col gap-6 min-w-0">
              
              {/* Panel 3A: The Financial Readout */}
              <div className="bg-[#111111] rounded-lg shadow-[0_24px_48px_-12px_#00000099] p-6 lg:p-8 flex flex-col gap-6 relative overflow-hidden">
                {/* Razor-thin highlight top border */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#f5f5f5] to-transparent opacity-20" />
                
                <h3 className="font-header text-xl font-bold text-[#f5f5f5] tracking-tight">Payment Summary</h3>
                
                <dl className="flex flex-col gap-4 font-body text-sm w-full">
                  <div className="flex justify-between items-center gap-4 w-full">
                    <dt className="text-[#888888] truncate min-w-0 flex-1">{formattedDates.rateTypeLabel} Rate × {data.booking_total_days} Days</dt>
                    <dd className="text-[#f5f5f5] font-semibold whitespace-nowrap shrink-0">€{data.booking_rate_amount.toFixed(2)}</dd>
                  </div>
                  <div className="flex justify-between items-center gap-4 w-full">
                    <dt className="text-[#888888] truncate min-w-0 flex-1">Mandatory Deposit</dt>
                    <dd className="text-[#f5f5f5] font-semibold whitespace-nowrap shrink-0">€{data.booking_deposit_amount.toFixed(2)}</dd>
                  </div>
                </dl>
                
                {/* Separator */}
                <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#2a2a2a] to-transparent my-1" />
                
                <div className="flex flex-col gap-2">
                  <span className="font-body text-xs font-bold tracking-[0.2em] uppercase text-[#888888]">Total Rental Cost</span>
                  <div className="flex items-baseline gap-1">
                    <span className="font-body text-3xl font-extrabold text-[#d4af37]">€</span>
                    <span className="font-body text-4xl lg:text-5xl font-bold text-[#f5f5f5] tracking-tight truncate">
                      {data.booking_total_price.toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* Driver Snapshot Block */}
                <div className="mt-2 pt-6 border-t border-[#2a2a2a] flex flex-col gap-4">
                  <h4 className="font-body text-xs font-bold tracking-[0.2em] uppercase text-[#888888] flex items-center gap-2">
                    <User className="size-4" /> Driver Authorization
                  </h4>
                  <ul className="flex flex-col gap-1.5 font-body text-sm text-[#e0e0e0] w-full">
                    <li className="font-bold text-[#f5f5f5] truncate w-full">{data.customer_name_snapshot}</li>
                    <li className="truncate text-[#888888] w-full">{data.customer_email_snapshot}</li>
                    {data.customer_phone_snapshot && <li className="truncate text-[#888888] w-full">{data.customer_phone_snapshot}</li>}
                  </ul>
                </div>
              </div>

              {/* Panel 3B: Action Command Center */}
              <div className="w-full">
                {canCancel ? (
                  <>
                    <Button 
                      disabled={loading || isCancelling} 
                      onClick={() => setIsCancelDialogOpen(true)}
                      className="w-full h-auto inline-flex items-center justify-center gap-3 font-body font-bold text-sm tracking-[0.1em] uppercase transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] whitespace-nowrap bg-transparent text-[#f5f5f5] border border-[#2a2a2a] rounded-sm px-8 py-5 hover:bg-[#d4af37] hover:text-[#080808] hover:border-transparent hover:shadow-[0_0_24px_-4px_#d4af3766] hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37] focus-visible:border-transparent disabled:opacity-50 disabled:pointer-events-none group"
                    >
                      <Ban className="size-4 group-hover:scale-110 transition-transform" />
                      Cancel Booking
                    </Button>
                    
                    <Dialog open={isCancelDialogOpen} onOpenChange={setIsCancelDialogOpen}>
                      <DialogContent className="bg-[#111111] border border-[#2a2a2a] text-[#f5f5f5] shadow-[0_32px_64px_-16px_#000000cc] sm:rounded-lg overflow-hidden p-0 max-w-md">
                        <div className="p-8 pb-6">
                          <DialogHeader className="space-y-4">
                            <div className="size-12 rounded-full bg-[#8c1c13]/10 flex items-center justify-center border border-[#8c1c13]/30 mx-auto sm:mx-0">
                              <AlertCircle className="size-6 text-[#8c1c13]" />
                            </div>
                            <DialogTitle className="font-header text-2xl font-bold tracking-tight text-[#f5f5f5]">Confirm Cancellation</DialogTitle>
                            <DialogDescription className="font-body text-base text-[#888888] leading-relaxed">
                              Are you absolutely sure you want to cancel this booking? This action is permanent and will release your reserved vehicle immediately.
                            </DialogDescription>
                          </DialogHeader>
                        </div>
                        <DialogFooter className="bg-[#080808] border-t border-[#2a2a2a] p-6 flex flex-col sm:flex-row gap-3">
                          <Button 
                            className="w-full sm:w-auto bg-transparent text-[#f5f5f5] border border-[#2a2a2a] rounded-sm hover:bg-[#1a1a1a] hover:text-[#f5f5f5] font-body font-bold tracking-wide uppercase text-xs py-5"
                            onClick={() => setIsCancelDialogOpen(false)}
                            disabled={isCancelling}
                          >
                            Keep Booking
                          </Button>
                          <Button 
                            className="w-full sm:w-auto bg-[#d4af37] text-[#080808] border-none rounded-sm hover:bg-[#b8860b] hover:shadow-[0_0_24px_-4px_#d4af3766] font-body font-bold tracking-wide uppercase text-xs py-5"
                            onClick={handleConfirmCancel}
                            disabled={isCancelling}
                          >
                            {isCancelling ? <Loader2 className="size-4 animate-spin mr-2" /> : null}
                            Confirm Cancellation
                          </Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                  </>
                ) : (
                  <div className="bg-[#050505] border border-[#1a1a1a] rounded-sm p-6 flex items-start gap-4 shadow-inner">
                    <Lock className="size-5 text-[#888888] shrink-0 mt-0.5" />
                    <p className="font-body text-sm text-[#888888] leading-relaxed">
                      {data.booking_status === 'CANCELLED' 
                        ? 'This booking record has been successfully cancelled and archived.' 
                        : 'This booking is currently active and securely locked from further modification.'}
                    </p>
                  </div>
                )}
              </div>

            </aside>
          </div>
        </div>
      </section>
    </main>
  )
}
