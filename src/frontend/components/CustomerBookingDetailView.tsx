'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import EditableImg from "@/@base/EditableImg";
import { ArrowUpRight, ArrowDownRight, Calendar, Fuel, Settings2, Users, User, Ban, Lock, CheckCircle2, Clock, AlertCircle, Loader2, ShieldCheck } from 'lucide-react';
import type { CustomerBookingDetailState, CustomerBookingDetailHandlers } from '@/frontend/hooks/useCustomerBookingDetail';
interface Props {
  state: CustomerBookingDetailState;
  handlers: CustomerBookingDetailHandlers;
}
export const CustomerBookingDetailView = ({
  state,
  handlers
}: Props) => {
  const {
    loading,
    data,
    isCancelDialogOpen,
    isCancelling,
    formattedDates,
    canCancel,
    TRANSMISSION_LABELS,
    FUEL_TYPE_LABELS
  } = state;
  const {
    handleConfirmCancel,
    setIsCancelDialogOpen
  } = handlers;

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
    return <section className="w-full bg-[#080808] relative overflow-hidden min-h-[60vh] flex items-center justify-center" data-api-unique-id="customerbookingdetailview-rced96400e9587750-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">
        {/* Cinematic noise overlay */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
      }} data-api-unique-id="customerbookingdetailview-r9c7396dce5d335ec-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView" />
        <div className="container mx-auto px-8 py-20 flex flex-col items-center justify-center gap-4 text-[#888888] relative z-10" data-api-unique-id="customerbookingdetailview-r9af514c590ae550a-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">
           <Loader2 className="size-8 animate-spin text-[#d4af37]" data-api-unique-id="customerbookingdetailview-r6e32a51963cab0c5-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView" />
           <p className="font-body text-sm font-semibold tracking-[0.2em] uppercase" data-api-unique-id="customerbookingdetailview-r5a93a5a4be1dcd6d-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">Accessing Secure Matrix</p>
        </div>
      </section>;
  }
  if (!data || !formattedDates) {
    return <section className="w-full bg-[#080808] relative overflow-hidden min-h-[60vh] flex items-center justify-center" data-api-unique-id="customerbookingdetailview-rfa0835cb513b6f0d-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">
        <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
      }} data-api-unique-id="customerbookingdetailview-r918c854621420524-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView" />
        <div className="container mx-auto px-8 py-20 flex flex-col items-center justify-center gap-4 text-[#888888] relative z-10 text-center" data-api-unique-id="customerbookingdetailview-r6177abb8b415aea8-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">
           <AlertCircle className="size-12 text-[#8c1c13] mb-2" data-api-unique-id="customerbookingdetailview-r0172d4c6ade28fbc-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView" />
           <h2 className="font-header text-2xl font-bold text-[#f5f5f5]" data-api-unique-id="customerbookingdetailview-rbf62ad82b5fa4c65-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">Record Unavailable</h2>
           <p className="font-body text-base max-w-md" data-api-unique-id="customerbookingdetailview-rbbba6be62388c8d1-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">The requested booking profile could not be located in the system or access is restricted.</p>
        </div>
      </section>;
  }
  const statusStyle = getStatusConfig(data.booking_status);
  const StatusIcon = statusStyle.icon;
  return <main className="min-h-screen bg-[#080808] text-[#f5f5f5] font-body selection:bg-[#d4af37] selection:text-[#080808]" data-api-unique-id="customerbookingdetailview-ra7ed917f111209f6-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">
      {/* Outer Layer: Cinematic Canvas */}
      <section className="w-full bg-transparent relative overflow-hidden" data-controller-name="Customer Booking Terminal Workspace" data-api-unique-id="customerbookingdetailview-r26caaa42d3d4a1b9-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">
        {/* Deep Space / Noise Layer */}
        <div className="absolute inset-0 pointer-events-none z-0 opacity-[0.03] mix-blend-overlay" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
      }} data-api-unique-id="customerbookingdetailview-r17ef17785e84481f-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView" />
        
        {/* Inner Container: Strict Grid Alignment */}
        <div className="container mx-auto px-8 py-24 relative z-10 flex flex-col gap-10" data-api-unique-id="customerbookingdetailview-r66a1ae855d1e8cf7-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">
          
          {/* 1. Top Level: Global Status & Identification Row */}
          <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-[#2a2a2a] pb-6 gap-6 w-full" data-api-unique-id="customerbookingdetailview-r4becd8c193adab74-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">
            <div className="flex flex-col gap-1 min-w-0" data-api-unique-id="customerbookingdetailview-r4aec7364066313d9-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">
              <span className="font-body text-xs font-semibold tracking-[0.2em] uppercase text-[#888888]" data-api-unique-id="customerbookingdetailview-r6d68cfbfe871a09d-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">Booking Reference</span>
              <strong className="font-header text-3xl md:text-4xl font-bold tracking-tight text-[#f5f5f5] truncate" data-api-unique-id="customerbookingdetailview-r69607274ae7331de-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">{data.booking_code}</strong>
            </div>
            
            <div className={`px-5 py-2.5 rounded-full backdrop-blur-md border ${statusStyle.border} ${statusStyle.bg} flex items-center gap-2.5 shrink-0 ${statusStyle.glow}`} data-api-unique-id="customerbookingdetailview-r81fd81258d77f5ab-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">
                <StatusIcon className={`size-4 ${statusStyle.color}`} data-api-unique-id="customerbookingdetailview-r2b084ca303f2be41-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView" />
                <span className={`font-body text-xs font-bold tracking-[0.1em] uppercase ${statusStyle.color}`} data-api-unique-id="customerbookingdetailview-r4d2fa372e373c9e8-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">
                  {formattedDates.statusLabel}
                </span>
            </div>
          </header>

          {/* 12-Column Layout Architecture */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" data-api-unique-id="customerbookingdetailview-ra5ca128cd2ffd6da-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">
            
            {/* 2. Left Column (Span 8): Vehicle & Trip Layout */}
            <div className="col-span-1 lg:col-span-8 flex flex-col gap-8 min-w-0" data-api-unique-id="customerbookingdetailview-r5c4e9e2a9b196be3-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">
              
              {/* Panel 2A: The Cinematic Vehicle Showcase */}
              <figure className="relative w-full aspect-video rounded-lg overflow-hidden group shadow-[0_32px_64px_-16px_#000000cc] bg-[#111111]" data-api-unique-id="customerbookingdetailview-r728b0bdc2ad35bad-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">
                <div className="absolute inset-0" data-api-unique-id="customerbookingdetailview-r546b2aab1300809d-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">
                  <EditableImg propKey="car_primary_image" needLargeImage={true} description="Cinematic wide-angle shot of a premium luxury vehicle positioned perfectly against a moody midnight backdrop with dramatic soft studio spotlighting" keywords={data.car_primary_image_url} className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]" data-api-unique-id="customerbookingdetailview-r21f69e2c8304aa1f-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView" />
                  {/* Brutal heavy contrast gradient for text legibility */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/60 to-transparent pointer-events-none" data-api-unique-id="customerbookingdetailview-re08b71b5da40c18f-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView" />
                </div>
                
                <figcaption className="absolute inset-x-0 bottom-0 p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-6 z-10" data-api-unique-id="customerbookingdetailview-r910a6c167683dcfe-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">
                  <div className="flex flex-col gap-1 min-w-0 flex-1" data-api-unique-id="customerbookingdetailview-r32d9e0aafab074cd-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">
                    <span className="font-body text-xs font-bold tracking-[0.2em] uppercase text-[#d4af37] truncate" data-api-unique-id="customerbookingdetailview-ra4eec39610625b24-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">{data.car_category_name}</span>
                    <h2 className="font-display text-4xl md:text-5xl font-extrabold tracking-tight uppercase text-[#f5f5f5] truncate w-full drop-shadow-[0_4px_12px_#00000099]" data-api-unique-id="customerbookingdetailview-r1bb864d83590c15f-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">
                      {data.car_model_name}
                    </h2>
                  </div>
                  
                  <ul className="flex items-center gap-4 text-[#f5f5f5] font-body text-sm font-semibold whitespace-nowrap bg-[#0a0a0a99] backdrop-blur-[16px] shadow-[inset_0_1px_0_0_#ffffff1a,inset_1px_0_0_0_#ffffff0d] px-5 py-3 rounded-md shrink-0" data-api-unique-id="customerbookingdetailview-r38ad04e338ffe5fd-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">
                    <li className="flex items-center gap-2" data-api-unique-id="customerbookingdetailview-r4328240d32cec0c5-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView"><Settings2 className="size-4 text-[#888888]" data-api-unique-id="customerbookingdetailview-r3e524f9030915b16-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView" />{TRANSMISSION_LABELS[data.car_transmission]}</li>
                    <li className="w-[1px] h-4 bg-[#2a2a2a]" data-api-unique-id="customerbookingdetailview-r497b5fd569db1cc6-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView" />
                    <li className="flex items-center gap-2" data-api-unique-id="customerbookingdetailview-r9f3f44fbeb6663c5-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView"><Fuel className="size-4 text-[#888888]" data-api-unique-id="customerbookingdetailview-rfc5516e710d11266-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView" />{FUEL_TYPE_LABELS[data.car_fuel_type]}</li>
                    <li className="w-[1px] h-4 bg-[#2a2a2a]" data-api-unique-id="customerbookingdetailview-rf7e4e603292f6ca9-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView" />
                    <li className="flex items-center gap-2" data-api-unique-id="customerbookingdetailview-r997c59bc67378403-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView"><Users className="size-4 text-[#888888]" data-api-unique-id="customerbookingdetailview-r356daf4762668b4d-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView" />{data.car_seats} Seats</li>
                  </ul>
                </figcaption>
              </figure>

              {/* Panel 2B: The Itinerary Matrix */}
              <div className="bg-[#111111] rounded-lg shadow-[0_24px_48px_-12px_#00000099] p-6 lg:p-8 flex flex-col gap-8" data-api-unique-id="customerbookingdetailview-r8605b591fd153869-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">
                <header className="flex flex-col gap-3 border-b border-[#2a2a2a] pb-6" data-api-unique-id="customerbookingdetailview-r007f9d92c209cd5a-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">
                  <h3 className="font-header text-2xl font-bold text-[#f5f5f5] tracking-tight" data-api-unique-id="customerbookingdetailview-rc970d6b799cfc75f-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">Rental Itinerary</h3>
                  <div className="flex items-center gap-3 font-body text-sm text-[#888888]" data-api-unique-id="customerbookingdetailview-r54bb66aa2c4d2a46-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">
                    <span className="font-semibold" data-api-unique-id="customerbookingdetailview-rb4690757ab07bd6c-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">{data.booking_total_days} Days / {formattedDates.rateTypeLabel} Rate</span>
                    {data.booking_one_way && <div className="flex items-center gap-2" data-api-unique-id="customerbookingdetailview-rf8cb353687c646c9-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">
                        <span className="size-1.5 rounded-full bg-[#d4af37]" data-api-unique-id="customerbookingdetailview-rd56b6f15bf016cf7-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView" />
                        <span className="text-[#d4af37] font-bold tracking-[0.1em] uppercase text-xs" data-api-unique-id="customerbookingdetailview-r24dbe6243096a9bc-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">One-Way Trip</span>
                      </div>}
                  </div>
                </header>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 relative" data-api-unique-id="customerbookingdetailview-ra9c61d054c182168-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">
                  {/* Subtle Timeline connector on desktop */}
                  <div className="hidden md:block absolute left-1/2 top-8 bottom-8 w-[1px] bg-[#2a2a2a] -translate-x-1/2 z-0" data-api-unique-id="customerbookingdetailview-r086e448e51c38b28-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView" />

                  {/* Departure Block */}
                  <div className="flex gap-5 relative z-10" data-api-unique-id="customerbookingdetailview-rb79657b69fe9428a-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">
                    <div className="size-12 rounded-full bg-[#1a1a1a] flex flex-shrink-0 items-center justify-center shadow-[inset_0_1px_0_0_#ffffff1a]" data-api-unique-id="customerbookingdetailview-r8a41e75a881498fc-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">
                      <ArrowUpRight className="size-5 text-[#d4af37]" data-api-unique-id="customerbookingdetailview-r65f58de75e75b562-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView" />
                    </div>
                    <div className="flex flex-col gap-2 min-w-0 flex-1" data-api-unique-id="customerbookingdetailview-r51a4ce6a4b9852a7-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">
                      <span className="font-body text-xs font-bold tracking-[0.2em] uppercase text-[#888888]" data-api-unique-id="customerbookingdetailview-r39c23ce3a7b10edd-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">Pick-up</span>
                      <p className="font-header text-lg font-bold text-[#f5f5f5] line-clamp-2" data-api-unique-id="customerbookingdetailview-r4d38162060390c1a-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">{data.pickup_location_name}</p>
                      <div className="inline-flex items-center gap-2 bg-[#080808] border border-[#2a2a2a] px-3 py-2 rounded-sm mt-2 w-fit" data-api-unique-id="customerbookingdetailview-r02c7a61ec1ee0ab6-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">
                        <Calendar className="size-4 text-[#d4af37]" data-api-unique-id="customerbookingdetailview-ree4aca0a8a9032b7-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView" />
                        <time className="font-body text-sm font-semibold text-[#f5f5f5] truncate" data-api-unique-id="customerbookingdetailview-re68f933e0c9f14f3-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">{formattedDates.pickupDate}</time>
                      </div>
                    </div>
                  </div>
                  
                  {/* Return Block */}
                  <div className="flex gap-5 relative z-10" data-api-unique-id="customerbookingdetailview-r8493c204ecd8a9f5-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">
                    <div className="size-12 rounded-full bg-[#1a1a1a] flex flex-shrink-0 items-center justify-center shadow-[inset_0_1px_0_0_#ffffff1a]" data-api-unique-id="customerbookingdetailview-r486c98f71d25457e-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">
                      <ArrowDownRight className="size-5 text-[#888888]" data-api-unique-id="customerbookingdetailview-rf54af7e3c4386505-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView" />
                    </div>
                    <div className="flex flex-col gap-2 min-w-0 flex-1" data-api-unique-id="customerbookingdetailview-rf4f547860ada9d99-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">
                      <span className="font-body text-xs font-bold tracking-[0.2em] uppercase text-[#888888]" data-api-unique-id="customerbookingdetailview-r60b8ab6a01ab9192-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">Drop-off</span>
                      <p className="font-header text-lg font-bold text-[#f5f5f5] line-clamp-2" data-api-unique-id="customerbookingdetailview-r63ba042a17f22aef-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">{data.dropoff_location_name}</p>
                      <div className="inline-flex items-center gap-2 bg-[#080808] border border-[#2a2a2a] px-3 py-2 rounded-sm mt-2 w-fit" data-api-unique-id="customerbookingdetailview-r3134cc0f9698b1aa-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">
                        <Calendar className="size-4 text-[#888888]" data-api-unique-id="customerbookingdetailview-r2a2419f62ab545d9-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView" />
                        <time className="font-body text-sm font-semibold text-[#f5f5f5] truncate" data-api-unique-id="customerbookingdetailview-r44b9c1e37b6de3c0-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">{formattedDates.dropoffDate}</time>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* 3. Right Column (Span 4): Financials & Commands */}
            <aside className="col-span-1 lg:col-span-4 flex flex-col gap-6 min-w-0" data-api-unique-id="customerbookingdetailview-r32b943ec3d244083-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">
              
              {/* Panel 3A: The Financial Readout */}
              <div className="bg-[#111111] rounded-lg shadow-[0_24px_48px_-12px_#00000099] p-6 lg:p-8 flex flex-col gap-6 relative overflow-hidden" data-api-unique-id="customerbookingdetailview-r342da17dc391c5e1-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">
                {/* Razor-thin highlight top border */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#f5f5f5] to-transparent opacity-20" data-api-unique-id="customerbookingdetailview-rc811d8a55c63b0fa-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView" />
                
                <h3 className="font-header text-xl font-bold text-[#f5f5f5] tracking-tight" data-api-unique-id="customerbookingdetailview-r244ee7eeb7d92a02-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">Payment Summary</h3>
                
                <dl className="flex flex-col gap-4 font-body text-sm w-full" data-api-unique-id="customerbookingdetailview-rc6b3b4aa1b9bff64-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">
                  <div className="flex justify-between items-center gap-4 w-full" data-api-unique-id="customerbookingdetailview-r66ffae7249433970-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">
                    <dt className="text-[#888888] truncate min-w-0 flex-1" data-api-unique-id="customerbookingdetailview-rf09ee4e6fbc7ac18-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">{formattedDates.rateTypeLabel} Rate × {data.booking_total_days} Days</dt>
                    <dd className="text-[#f5f5f5] font-semibold whitespace-nowrap shrink-0" data-api-unique-id="customerbookingdetailview-r5fb03c43d8d19402-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">€{data.booking_rate_amount.toFixed(2)}</dd>
                  </div>
                  <div className="flex justify-between items-center gap-4 w-full" data-api-unique-id="customerbookingdetailview-r84a16a18639b0c74-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">
                    <dt className="text-[#888888] truncate min-w-0 flex-1" data-api-unique-id="customerbookingdetailview-r5942aeb732d4632e-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">Mandatory Deposit</dt>
                    <dd className="text-[#f5f5f5] font-semibold whitespace-nowrap shrink-0" data-api-unique-id="customerbookingdetailview-r550c3c50502f2ed6-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">€{data.booking_deposit_amount.toFixed(2)}</dd>
                  </div>
                </dl>
                
                {/* Separator */}
                <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#2a2a2a] to-transparent my-1" data-api-unique-id="customerbookingdetailview-reeb3d141da15eef1-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView" />
                
                <div className="flex flex-col gap-2" data-api-unique-id="customerbookingdetailview-r7f98c1e52c46335f-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">
                  <span className="font-body text-xs font-bold tracking-[0.2em] uppercase text-[#888888]" data-api-unique-id="customerbookingdetailview-r979c879c206b3e77-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">Total Rental Cost</span>
                  <div className="flex items-baseline gap-1" data-api-unique-id="customerbookingdetailview-r02164a7a1c36f333-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">
                    <span className="font-body text-3xl font-extrabold text-[#d4af37]" data-api-unique-id="customerbookingdetailview-r44821b9f5f98ab9d-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">€</span>
                    <span className="font-body text-4xl lg:text-5xl font-bold text-[#f5f5f5] tracking-tight truncate" data-api-unique-id="customerbookingdetailview-r91b19d43020260d1-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">
                      {data.booking_total_price.toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* Driver Snapshot Block */}
                <div className="mt-2 pt-6 border-t border-[#2a2a2a] flex flex-col gap-4" data-api-unique-id="customerbookingdetailview-ra26ca015146e2e15-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">
                  <h4 className="font-body text-xs font-bold tracking-[0.2em] uppercase text-[#888888] flex items-center gap-2" data-api-unique-id="customerbookingdetailview-r905e7a5016232dbe-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">
                    <User className="size-4" data-api-unique-id="customerbookingdetailview-rcb5cb4d6fe9974b6-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView" /> Driver Authorization
                  </h4>
                  <ul className="flex flex-col gap-1.5 font-body text-sm text-[#e0e0e0] w-full" data-api-unique-id="customerbookingdetailview-r2ee2909822dacb7f-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">
                    <li className="font-bold text-[#f5f5f5] truncate w-full" data-api-unique-id="customerbookingdetailview-rc67d74b778ffa5ef-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">{data.customer_name_snapshot}</li>
                    <li className="truncate text-[#888888] w-full" data-api-unique-id="customerbookingdetailview-r498d1a3efe5068f2-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">{data.customer_email_snapshot}</li>
                    {data.customer_phone_snapshot && <li className="truncate text-[#888888] w-full" data-api-unique-id="customerbookingdetailview-r27d674888950433e-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">{data.customer_phone_snapshot}</li>}
                  </ul>
                </div>
              </div>

              {/* Panel 3B: Action Command Center */}
              <div className="w-full" data-api-unique-id="customerbookingdetailview-rad41180313a1298f-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">
                {canCancel ? <>
                    <Button disabled={loading || isCancelling} onClick={() => setIsCancelDialogOpen(true)} className="w-full h-auto inline-flex items-center justify-center gap-3 font-body font-bold text-sm tracking-[0.1em] uppercase transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] whitespace-nowrap bg-transparent text-[#f5f5f5] border border-[#2a2a2a] rounded-sm px-8 py-5 hover:bg-[#d4af37] hover:text-[#080808] hover:border-transparent hover:shadow-[0_0_24px_-4px_#d4af3766] hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37] focus-visible:border-transparent disabled:opacity-50 disabled:pointer-events-none group" data-api-unique-id="customerbookingdetailview-r90748d35b07ec4e7-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">
                      <Ban className="size-4 group-hover:scale-110 transition-transform" data-api-unique-id="customerbookingdetailview-rf28a3bcf67b17cdf-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView" />
                      Cancel Booking
                    </Button>
                    
                    <Dialog open={isCancelDialogOpen} onOpenChange={setIsCancelDialogOpen} data-api-unique-id="customerbookingdetailview-rc610c1938737d31a-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">
                      <DialogContent className="bg-[#111111] border border-[#2a2a2a] text-[#f5f5f5] shadow-[0_32px_64px_-16px_#000000cc] sm:rounded-lg overflow-hidden p-0 max-w-md" data-api-unique-id="customerbookingdetailview-rd4dd6ab79bbe6597-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">
                        <div className="p-8 pb-6" data-api-unique-id="customerbookingdetailview-r16eb83ff7916bdd2-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">
                          <DialogHeader className="space-y-4" data-api-unique-id="customerbookingdetailview-reaedce0067757513-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">
                            <div className="size-12 rounded-full bg-[#8c1c13]/10 flex items-center justify-center border border-[#8c1c13]/30 mx-auto sm:mx-0" data-api-unique-id="customerbookingdetailview-raca73158c441dfb6-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">
                              <AlertCircle className="size-6 text-[#8c1c13]" data-api-unique-id="customerbookingdetailview-r8a5fa2fc3fd2ca39-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView" />
                            </div>
                            <DialogTitle className="font-header text-2xl font-bold tracking-tight text-[#f5f5f5]" data-api-unique-id="customerbookingdetailview-ra9b4d91c0efcea2b-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">Confirm Cancellation</DialogTitle>
                            <DialogDescription className="font-body text-base text-[#888888] leading-relaxed" data-api-unique-id="customerbookingdetailview-rfe660dabd085af06-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">
                              Are you absolutely sure you want to cancel this booking? This action is permanent and will release your reserved vehicle immediately.
                            </DialogDescription>
                          </DialogHeader>
                        </div>
                        <DialogFooter className="bg-[#080808] border-t border-[#2a2a2a] p-6 flex flex-col sm:flex-row gap-3" data-api-unique-id="customerbookingdetailview-rd72d4cb574da0fcb-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">
                          <Button className="w-full sm:w-auto bg-transparent text-[#f5f5f5] border border-[#2a2a2a] rounded-sm hover:bg-[#1a1a1a] hover:text-[#f5f5f5] font-body font-bold tracking-wide uppercase text-xs py-5" onClick={() => setIsCancelDialogOpen(false)} disabled={isCancelling} data-api-unique-id="customerbookingdetailview-reee1007db994c61f-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">
                            Keep Booking
                          </Button>
                          <Button className="w-full sm:w-auto bg-[#d4af37] text-[#080808] border-none rounded-sm hover:bg-[#b8860b] hover:shadow-[0_0_24px_-4px_#d4af3766] font-body font-bold tracking-wide uppercase text-xs py-5" onClick={handleConfirmCancel} disabled={isCancelling} data-api-unique-id="customerbookingdetailview-r656c1a5369d2ff07-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">
                            {isCancelling ? <Loader2 className="size-4 animate-spin mr-2" data-api-unique-id="customerbookingdetailview-rbd1283642c128e02-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView" /> : null}
                            Confirm Cancellation
                          </Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                  </> : <div className="bg-[#050505] border border-[#1a1a1a] rounded-sm p-6 flex items-start gap-4 shadow-inner" data-api-unique-id="customerbookingdetailview-r4940b1eb6309be83-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">
                    <Lock className="size-5 text-[#888888] shrink-0 mt-0.5" data-api-unique-id="customerbookingdetailview-rc18dd13fc6d495c0-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView" />
                    <p className="font-body text-sm text-[#888888] leading-relaxed" data-api-unique-id="customerbookingdetailview-r4d70bf1966a930e2-s626449569" data-api-unique-page-name="src/frontend/components/CustomerBookingDetailView">
                      {data.booking_status === 'CANCELLED' ? 'This booking record has been successfully cancelled and archived.' : 'This booking is currently active and securely locked from further modification.'}
                    </p>
                  </div>}
              </div>

            </aside>
          </div>
        </div>
      </section>
    </main>;
};