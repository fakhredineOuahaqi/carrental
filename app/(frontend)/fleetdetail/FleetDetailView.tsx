'use client'

import React from 'react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Skeleton } from '@/components/ui/skeleton'
import EditableImg from "@/@base/EditableImg"
import { 
  ChevronRight, 
  Users, 
  DoorOpen, 
  Cog, 
  Fuel, 
  Briefcase, 
  CheckCircle2, 
  Info,
  Calendar,
  MapPin,
  ShieldCheck,
  ChevronLeft,
  ArrowRight
} from 'lucide-react'
import type { FleetDetailState, FleetDetailHandlers } from '@/frontend/hooks/useFleetDetail'

interface Props {
  state: FleetDetailState
  handlers: FleetDetailHandlers
}

export const FleetDetailView = ({ state, handlers }: Props) => {
  const {
    initLoading,
    car,
    relatedCars,
    locations,
    activeImageUrl,
    bookingForm,
    priceEst,
    calculatingPrice,
    submitting,
    isAvailable,
    labels
  } = state

  if (initLoading) {
    return (
      <main className="min-h-screen bg-[#080808] text-[#f5f5f5]">
        <section className="w-full bg-[#080808] relative overflow-hidden h-[70vh]">
          <Skeleton className="w-full h-full bg-[#111111]" />
        </section>
        <section className="w-full bg-[#080808]">
          <div className="container mx-auto px-8 py-20 grid grid-cols-12 gap-8">
            <div className="col-span-12 lg:col-span-8 space-y-12">
              <Skeleton className="h-24 w-full bg-[#111111] rounded-lg" />
              <Skeleton className="h-64 w-full bg-[#111111] rounded-lg" />
              <Skeleton className="h-48 w-full bg-[#111111] rounded-lg" />
            </div>
            <div className="col-span-12 lg:col-span-4">
              <Skeleton className="h-[600px] w-full bg-[#111111] rounded-lg" />
            </div>
          </div>
        </section>
      </main>
    )
  }

  if (!car) {
    return (
      <main className="min-h-screen bg-[#080808] flex items-center justify-center text-[#f5f5f5]">
        <section className="w-full bg-[#080808]">
          <div className="container mx-auto px-8 py-24 text-center flex flex-col items-center">
            <div className="size-24 rounded-full bg-[#111111] flex items-center justify-center mb-8 shadow-[0_24px_48px_-12px_#00000099]">
              <Info className="size-10 text-[#888888]" />
            </div>
            <h1 className="font-header text-4xl font-bold tracking-tight mb-4 truncate w-full">Vehicle Not Found</h1>
            <p className="font-body text-[#888888] text-lg max-w-[600px] mx-auto truncate w-full">
              The requested vehicle is currently unavailable or does not exist in our premium fleet.
            </p>
          </div>
        </section>
      </main>
    )
  }

  const currentDisplayImage = activeImageUrl || car.primary_image_url;

  return (
    <main className="min-h-screen bg-[#080808] text-[#f5f5f5] selection:bg-[#d4af37] selection:text-[#080808]">
      
      {/* Decorative Cinematic Grain */}
      <div 
        className="fixed inset-0 pointer-events-none opacity-[0.03] mix-blend-overlay z-50"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
        }}
      />

      {/* Section 1: Cinematic Gallery & Identity Layer */}
      <section className="w-full bg-[#080808] relative overflow-hidden h-[75vh] min-h-[600px] flex flex-col" data-controller-name="Vehicle Presentation">
        {/* Background Layer */}
        <div className="absolute inset-0 z-0">
          <EditableImg
            propKey={`hero-img-${car.car_id}`}
            needLargeImage={true}
            description={`High resolution cinematic shot of ${car.model_name} parked in a luxurious dark setting, dramatic lighting highlighting the vehicle contours.`}
            keywords={currentDisplayImage}
            className="w-full h-full object-cover"
          />
          {/* Heavy dark-tinted background gradient blending to obsidian */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/50 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#080808]/80 via-transparent to-transparent h-48" />
        </div>

        {/* Content Layer */}
        <div className="container mx-auto px-8 relative z-10 flex flex-col h-full justify-between py-12">
          
          {/* Breadcrumb Navigation */}
          <nav className="flex items-center gap-2 font-body text-xs font-semibold tracking-[0.2em] uppercase text-[#888888] mt-4">
            <span className="hover:text-[#f5f5f5] transition-colors cursor-pointer truncate">Home</span>
            <ChevronRight className="size-3 shrink-0" />
            <span className="hover:text-[#f5f5f5] transition-colors cursor-pointer truncate">Fleet</span>
            <ChevronRight className="size-3 shrink-0" />
            <span className="hover:text-[#f5f5f5] transition-colors cursor-pointer truncate">{car.category_name}</span>
            <ChevronRight className="size-3 shrink-0 text-[#d4af37]" />
            <span className="text-[#f5f5f5] truncate max-w-[150px] md:max-w-[300px]">{car.model_name}</span>
          </nav>

          {/* Hero Identity Block */}
          <div className="space-y-6 pb-8">
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center font-body text-xs font-bold tracking-[0.2em] uppercase bg-[#1a1a1a]/80 backdrop-blur-md px-4 py-1.5 rounded-sm border border-[#2a2a2a] text-[#f5f5f5] shrink-0 truncate">
                {car.category_name}
              </span>
              <span className={`inline-flex items-center font-body text-xs font-bold tracking-[0.1em] uppercase px-3 py-1.5 rounded-sm shrink-0 truncate ${car.status === 'AVAILABLE' ? 'bg-[#d4af37]/10 text-[#d4af37] border border-[#d4af37]/30 shadow-[0_0_12px_-2px_#d4af3740]' : 'bg-[#222222] text-[#888888] border border-[#2a2a2a]'}`}>
                <div className={`size-1.5 rounded-full mr-2 shrink-0 ${car.status === 'AVAILABLE' ? 'bg-[#d4af37] shadow-[0_0_8px_#d4af37]' : 'bg-[#888888]'}`} />
                {labels.status[car.status] || car.status}
              </span>
            </div>
            
            <h1 className="font-display text-5xl md:text-7xl font-extrabold tracking-tight uppercase text-[#f5f5f5] drop-shadow-[0_4px_12px_rgba(0,0,0,0.6)] truncate w-full">
              {car.model_name}
            </h1>
            
            <p className="font-body text-xl text-[#e0e0e0] max-w-3xl truncate w-full drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
              {car.short_description}
            </p>
          </div>
        </div>
      </section>

      {/* Thumbnail Rail (Gallery) */}
      <section className="w-full bg-[#080808] border-b border-[#2a2a2a]" data-controller-name="Vehicle Gallery">
        <div className="container mx-auto px-8 py-6">
          <div className="flex gap-4 overflow-x-auto pb-4 hide-scrollbar snap-x">
            <button 
              onClick={() => handlers.setActiveImageUrl(car.primary_image_url)}
              className={`relative size-24 shrink-0 rounded-sm overflow-hidden snap-start transition-all duration-300 ${currentDisplayImage === car.primary_image_url ? 'ring-2 ring-[#d4af37] ring-offset-2 ring-offset-[#080808] brightness-110 shadow-[0_0_24px_-4px_#d4af3740]' : 'opacity-60 hover:opacity-100 hover:ring-1 hover:ring-[#2a2a2a]'}`}
            >
              <EditableImg
                propKey={`thumb-primary-${car.car_id}`}
                keywords={car.primary_image_url}
                className="w-full h-full object-cover"
              />
            </button>
            {car.gallery?.map((img) => (
              <button
                key={img.image_id}
                onClick={() => handlers.setActiveImageUrl(img.image_url)}
                className={`relative size-24 shrink-0 rounded-sm overflow-hidden snap-start transition-all duration-300 ${currentDisplayImage === img.image_url ? 'ring-2 ring-[#d4af37] ring-offset-2 ring-offset-[#080808] brightness-110 shadow-[0_0_24px_-4px_#d4af3740]' : 'opacity-60 hover:opacity-100 hover:ring-1 hover:ring-[#2a2a2a]'}`}
              >
                <EditableImg
                  propKey={`thumb-${img.image_id}`}
                  keywords={img.image_url}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Core Details & Booking Interface */}
      <section className="w-full bg-[#080808]" data-controller-name="Vehicle Details and Booking">
        <div className="container mx-auto px-8 py-20 flex flex-col xl:flex-row gap-12 items-start">
          
          {/* Left Column: Vehicle Intelligence */}
          <div className="w-full xl:flex-1 space-y-16 min-w-0">
            
            {/* Quick Dashboard Specs */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {[
                { icon: Users, label: 'Seats', value: car.seats },
                { icon: DoorOpen, label: 'Doors', value: car.doors },
                { icon: Cog, label: 'Trans', value: labels.transmission[car.transmission] || car.transmission },
                { icon: Fuel, label: 'Fuel', value: labels.fuel[car.fuel_type] || car.fuel_type },
                { icon: Briefcase, label: 'Luggage', value: car.luggage }
              ].map((spec, idx) => (
                <div key={idx} className="bg-[#111111] rounded-lg p-5 flex flex-col items-center justify-center text-center shadow-[0_10px_15px_-3px_rgba(0,0,0,0.6)]">
                  <spec.icon className="size-6 text-[#d4af37] mb-3 shrink-0" />
                  <span className="font-body text-xs font-semibold tracking-[0.2em] uppercase text-[#888888] mb-1 truncate w-full">{spec.label}</span>
                  <span className="font-header text-lg font-bold text-[#f5f5f5] truncate w-full">{spec.value}</span>
                </div>
              ))}
            </div>

            {/* Deep Specifications Grid */}
            <div className="space-y-8">
              <h2 className="font-header text-3xl font-bold tracking-tight uppercase text-[#f5f5f5] flex items-center gap-4">
                Technical Specifications
                <div className="h-px bg-[#2a2a2a] flex-1" />
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { label: 'Engine', value: car.engine || 'N/A' },
                  { label: 'Year', value: car.year || 'N/A' },
                  { label: 'Color', value: car.color || 'N/A' },
                  { label: 'Category', value: car.category_name }
                ].map((spec, idx) => (
                  <div key={idx} className="flex justify-between items-center bg-[#111111]/50 p-4 rounded-sm">
                    <span className="font-body text-sm font-semibold tracking-[0.1em] uppercase text-[#888888] shrink-0">{spec.label}</span>
                    <span className="font-body text-base font-medium text-[#f5f5f5] truncate ml-4 text-right">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Features & Amenities Panel */}
            <div className="space-y-8">
              <h2 className="font-header text-3xl font-bold tracking-tight uppercase text-[#f5f5f5] flex items-center gap-4">
                Premium Configurations
                <div className="h-px bg-[#2a2a2a] flex-1" />
              </h2>
              {car.amenities?.items && car.amenities.items.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-y-6 gap-x-4">
                  {car.amenities.items.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="size-6 rounded-full bg-[#1a1a1a] flex items-center justify-center shrink-0 border border-[#2a2a2a]">
                        <CheckCircle2 className="size-3.5 text-[#d4af37]" />
                      </div>
                      <span className="font-body text-base text-[#e0e0e0] leading-snug truncate w-full" title={item}>{item}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="font-body text-[#888888] italic">No specific configurations listed.</p>
              )}
            </div>

            {/* Rental Terms & Policies Block */}
            <div className="space-y-8">
              <h2 className="font-header text-3xl font-bold tracking-tight uppercase text-[#f5f5f5] flex items-center gap-4">
                Rental Conditions
                <div className="h-px bg-[#2a2a2a] flex-1" />
              </h2>
              <div className="bg-[#111111] rounded-lg p-6 space-y-6 shadow-[0_24px_48px_-12px_rgba(0,0,0,0.6)]">
                <div className="flex items-start gap-4">
                  <ShieldCheck className="size-6 text-[#888888] shrink-0 mt-0.5" />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-body text-sm font-bold tracking-[0.1em] uppercase text-[#f5f5f5] mb-1 truncate">Mileage & Fuel Policy</h4>
                    <p className="font-body text-[#888888] text-sm line-clamp-2">{car.mileage_policy_text || 'Standard Policy'} • {car.fuel_policy_text || 'Standard Policy'}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Users className="size-6 text-[#888888] shrink-0 mt-0.5" />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-body text-sm font-bold tracking-[0.1em] uppercase text-[#f5f5f5] mb-1 truncate">Driver Requirements</h4>
                    <p className="font-body text-[#888888] text-sm line-clamp-2">Minimum Age: {car.minimum_age} years • License: {car.driver_license_requirement || 'Valid Standard License'}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Info className="size-6 text-[#888888] shrink-0 mt-0.5" />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-body text-sm font-bold tracking-[0.1em] uppercase text-[#f5f5f5] mb-1 truncate">Insurance Coverage</h4>
                    <p className="font-body text-[#888888] text-sm line-clamp-2">{car.insurance_note || 'Standard Comprehensive Insurance Included'}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Detailed Description */}
            {car.description && (
              <div className="space-y-6 pt-4 border-t border-[#2a2a2a]">
                <p className="font-body text-lg text-[#b0b0b0] leading-relaxed whitespace-pre-wrap break-words">
                  {car.description}
                </p>
              </div>
            )}
          </div>

          {/* Right Column: Booking Command Center */}
          <aside className="w-full xl:w-[420px] shrink-0">
            <div className="sticky top-24 bg-[#0a0a0a99] backdrop-blur-[16px] shadow-[0_32px_64px_-16px_#000000cc,inset_0_1px_0_0_#ffffff1a,inset_1px_0_0_0_#ffffff0d] rounded-lg p-8 flex flex-col space-y-8 z-20 border border-[#2a2a2a]/50">
              
              {/* Pricing Display Header */}
              <div className="space-y-6">
                <Tabs defaultValue="DAILY" className="w-full">
                  <TabsList className="w-full grid grid-cols-3 bg-[#161616] rounded-sm p-1">
                    <TabsTrigger value="DAILY" className="font-body text-xs font-bold tracking-[0.1em] rounded-sm data-[state=active]:bg-[#1a1a1a] data-[state=active]:text-[#d4af37] data-[state=active]:shadow-sm">DAILY</TabsTrigger>
                    <TabsTrigger value="WEEKLY" className="font-body text-xs font-bold tracking-[0.1em] rounded-sm data-[state=active]:bg-[#1a1a1a] data-[state=active]:text-[#d4af37] data-[state=active]:shadow-sm">WEEKLY</TabsTrigger>
                    <TabsTrigger value="MONTHLY" className="font-body text-xs font-bold tracking-[0.1em] rounded-sm data-[state=active]:bg-[#1a1a1a] data-[state=active]:text-[#d4af37] data-[state=active]:shadow-sm">MONTHLY</TabsTrigger>
                  </TabsList>
                  
                  <div className="mt-6 flex flex-col items-center text-center">
                    <TabsContent value="DAILY" className="mt-0">
                      <div className="flex items-baseline justify-center gap-2">
                        <span className="font-body text-3xl font-extrabold text-[#d4af37] shrink-0">€</span>
                        <span className="font-header text-6xl font-black text-[#f5f5f5] tracking-tight truncate max-w-[200px]">{car.daily_rate}</span>
                        <span className="font-body text-sm font-semibold uppercase text-[#888888] tracking-[0.1em] shrink-0">/ Day</span>
                      </div>
                    </TabsContent>
                    <TabsContent value="WEEKLY" className="mt-0">
                      <div className="flex items-baseline justify-center gap-2">
                        <span className="font-body text-3xl font-extrabold text-[#d4af37] shrink-0">€</span>
                        <span className="font-header text-6xl font-black text-[#f5f5f5] tracking-tight truncate max-w-[200px]">{car.weekly_rate !== null ? car.weekly_rate : car.daily_rate * 7}</span>
                        <span className="font-body text-sm font-semibold uppercase text-[#888888] tracking-[0.1em] shrink-0">/ Week</span>
                      </div>
                    </TabsContent>
                    <TabsContent value="MONTHLY" className="mt-0">
                      <div className="flex items-baseline justify-center gap-2">
                        <span className="font-body text-3xl font-extrabold text-[#d4af37] shrink-0">€</span>
                        <span className="font-header text-6xl font-black text-[#f5f5f5] tracking-tight truncate max-w-[200px]">{car.monthly_rate !== null ? car.monthly_rate : car.daily_rate * 30}</span>
                        <span className="font-body text-sm font-semibold uppercase text-[#888888] tracking-[0.1em] shrink-0">/ Mth</span>
                      </div>
                    </TabsContent>
                  </div>
                </Tabs>
                
                <div className="bg-[#1a1a1a]/50 rounded-sm py-3 px-4 border border-[#2a2a2a] text-center">
                  <p className="font-body text-xs font-semibold tracking-[0.1em] uppercase text-[#b0b0b0] truncate">
                    Security Deposit Required: <span className="text-[#f5f5f5]">€{car.deposit_amount}</span>
                  </p>
                </div>
              </div>

              <div className="h-px w-full bg-gradient-to-r from-transparent via-[#2a2a2a] to-transparent" />

              {/* Inline Booking Form */}
              <form onSubmit={e => e.preventDefault()} className="space-y-5">
                
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="font-body text-xs font-bold tracking-[0.2em] uppercase text-[#888888] flex items-center gap-2">
                      <MapPin className="size-3.5 text-[#d4af37]" /> Pickup
                    </label>
                    <Select value={bookingForm.pickupLocationId} onValueChange={(v) => handlers.handleFormChange('pickupLocationId', v)}>
                      <SelectTrigger className="w-full h-14 bg-[#161616] border-[#2a2a2a] text-[#f5f5f5] rounded-sm focus:ring-2 focus:ring-[#d4af37] focus:ring-offset-0 focus:border-transparent">
                        <SelectValue placeholder="Select location" />
                      </SelectTrigger>
                      <SelectContent className="bg-[#141414] border-[#2a2a2a] text-[#f5f5f5] rounded-sm">
                        {locations.map(loc => (
                          <SelectItem key={loc.location_id} value={loc.location_id} className="focus:bg-[#1a1a1a] focus:text-[#d4af37]">
                            {loc.name} {loc.is_airport && `(${loc.airport_code})`}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <label className="font-body text-xs font-bold tracking-[0.2em] uppercase text-[#888888] flex items-center gap-2">
                      <MapPin className="size-3.5 text-[#888888]" /> Drop-off
                    </label>
                    <Select value={bookingForm.dropoffLocationId} onValueChange={(v) => handlers.handleFormChange('dropoffLocationId', v)}>
                      <SelectTrigger className="w-full h-14 bg-[#161616] border-[#2a2a2a] text-[#f5f5f5] rounded-sm focus:ring-2 focus:ring-[#d4af37] focus:ring-offset-0 focus:border-transparent">
                        <SelectValue placeholder="Select location" />
                      </SelectTrigger>
                      <SelectContent className="bg-[#141414] border-[#2a2a2a] text-[#f5f5f5] rounded-sm">
                        {locations.map(loc => (
                          <SelectItem key={loc.location_id} value={loc.location_id} className="focus:bg-[#1a1a1a] focus:text-[#d4af37]">
                            {loc.name} {loc.is_airport && `(${loc.airport_code})`}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="font-body text-xs font-bold tracking-[0.2em] uppercase text-[#888888] flex items-center gap-2 truncate">
                      <Calendar className="size-3.5 text-[#d4af37]" /> Start
                    </label>
                    <Input
                      type="datetime-local"
                      value={bookingForm.pickupDate}
                      onChange={(e) => handlers.handleInputChange('pickupDate', e)}
                      onCompositionStart={handlers.handleInputCompositionStart}
                      onCompositionEnd={(e: any) => handlers.handleInputCompositionEnd('pickupDate', e)}
                      className="w-full h-14 bg-[#161616] border-[#2a2a2a] text-[#f5f5f5] rounded-sm px-4 focus-visible:ring-2 focus-visible:ring-[#d4af37] focus-visible:border-transparent [color-scheme:dark]"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="font-body text-xs font-bold tracking-[0.2em] uppercase text-[#888888] flex items-center gap-2 truncate">
                      <Calendar className="size-3.5 text-[#888888]" /> End
                    </label>
                    <Input
                      type="datetime-local"
                      value={bookingForm.returnDate}
                      onChange={(e) => handlers.handleInputChange('returnDate', e)}
                      onCompositionStart={handlers.handleInputCompositionStart}
                      onCompositionEnd={(e: any) => handlers.handleInputCompositionEnd('returnDate', e)}
                      className="w-full h-14 bg-[#161616] border-[#2a2a2a] text-[#f5f5f5] rounded-sm px-4 focus-visible:ring-2 focus-visible:ring-[#d4af37] focus-visible:border-transparent [color-scheme:dark]"
                    />
                  </div>
                </div>

                {/* Dynamic Price Calculator */}
                <div className="min-h-[100px] flex flex-col justify-end pt-4">
                  {calculatingPrice ? (
                    <div className="bg-[#000000]/80 border border-[#ffffff]/5 rounded-sm p-5 flex flex-col items-center justify-center space-y-3 animate-pulse">
                      <div className="h-4 w-3/4 bg-[#2a2a2a] rounded"></div>
                      <div className="h-8 w-1/2 bg-[#3a3a3a] rounded"></div>
                    </div>
                  ) : priceEst ? (
                    <div className="bg-[#000000]/80 border border-[#ffffff]/5 rounded-sm p-5 space-y-4 shadow-inner">
                      <div className="space-y-2">
                        <div className="flex justify-between items-center text-sm font-body">
                          <span className="text-[#888888] truncate mr-2">Rate ({labels.rateType[priceEst.rate_type] || priceEst.rate_type})</span>
                          <span className="text-[#e0e0e0] shrink-0 font-medium">€ {priceEst.rate_amount}</span>
                        </div>
                        <div className="flex justify-between items-center text-sm font-body">
                          <span className="text-[#888888] truncate mr-2">Duration</span>
                          <span className="text-[#e0e0e0] shrink-0 font-medium">{priceEst.total_days} Days</span>
                        </div>
                      </div>
                      <div className="h-px w-full bg-[#2a2a2a]" />
                      <div className="flex justify-between items-end">
                        <span className="font-body text-xs font-bold tracking-[0.1em] uppercase text-[#f5f5f5]">Est. Total</span>
                        <div className="flex items-baseline gap-1.5">
                          <span className="font-body text-lg font-bold text-[#d4af37]">€</span>
                          <span className="font-header text-3xl font-black text-[#f5f5f5] truncate max-w-[150px]">{priceEst.total_price}</span>
                        </div>
                      </div>
                    </div>
                  ) : null}
                </div>

                {/* Primary Action Area */}
                <Button
                  disabled={!isAvailable || submitting || (!!bookingForm.pickupDate && !!bookingForm.returnDate && !priceEst)}
                  onClick={handlers.submitBookingForm}
                  className={`w-full h-16 text-sm font-bold tracking-[0.15em] uppercase rounded-sm transition-all duration-500 ${
                    !isAvailable 
                      ? 'bg-[#222222] text-[#888888] hover:bg-[#222222]' 
                      : 'bg-[#d4af37] text-[#080808] hover:bg-[#b8860b] hover:shadow-[0_0_24px_-4px_#d4af3766] hover:scale-[1.02] active:scale-[0.98]'
                  }`}
                >
                  {!isAvailable ? 'Currently Unavailable' : submitting ? 'Processing Authorization...' : 'Reserve This Vehicle'}
                </Button>
              </form>
            </div>
          </aside>
        </div>
      </section>

      {/* Section 3: Fleet Continuation (Related Vehicles) */}
      <section className="w-full bg-[#0a0a0a] border-t border-[#1a1a1a]" data-controller-name="Related Vehicles">
        <div className="container mx-auto px-8 py-24 space-y-12">
          
          {/* Section Header Row */}
          <header className="flex justify-between items-end">
            <div>
              <h3 className="font-body text-xs font-bold tracking-[0.2em] uppercase text-[#d4af37] mb-3">Continue Exploring</h3>
              <h2 className="font-header text-4xl font-extrabold tracking-tight uppercase text-[#f5f5f5]">Explore Similar Vehicles</h2>
            </div>
            <div className="hidden md:flex gap-3">
              <button className="size-12 rounded-full border border-[#2a2a2a] flex items-center justify-center text-[#f5f5f5] hover:bg-[#1a1a1a] hover:border-[#d4af37] transition-all duration-300">
                <ChevronLeft className="size-5" />
              </button>
              <button className="size-12 rounded-full border border-[#2a2a2a] flex items-center justify-center text-[#f5f5f5] hover:bg-[#1a1a1a] hover:border-[#d4af37] transition-all duration-300">
                <ChevronRight className="size-5" />
              </button>
            </div>
          </header>

          {/* Strict Vehicle Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {relatedCars.length > 0 ? (
              relatedCars.slice(0, 3).map(rc => (
                <div 
                  key={rc.car_id}
                  className="bg-[#111111] rounded-lg relative overflow-hidden group shadow-[0_24px_48px_-12px_#00000099] hover:shadow-[0_32px_64px_-16px_#000000cc] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] flex flex-col cursor-pointer border border-transparent hover:border-[#ffffff1a]"
                  onClick={() => handlers.navigateToCar(rc.car_slug)}
                >
                  {/* Image Container (Top 60%) */}
                  <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#080808]">
                    <div className="absolute inset-0 group-hover:scale-[1.05] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]">
                      <EditableImg
                        propKey={`related-${rc.car_id}`}
                        keywords={rc.primary_image_url}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    {/* Shadow overlay to ground the image into the card */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent opacity-80" />
                    
                    {/* Top Badges */}
                    <div className="absolute top-4 left-4">
                      <span className="inline-flex items-center font-body text-[10px] font-bold tracking-[0.2em] uppercase bg-[#080808]/60 backdrop-blur-md px-3 py-1 rounded-sm text-[#f5f5f5]">
                        {rc.category_name}
                      </span>
                    </div>
                  </div>

                  {/* Details Container (Bottom 40%) */}
                  <div className="p-6 flex flex-col flex-1 z-10 bg-[#111111] -mt-4 rounded-t-lg">
                    <h3 className="font-header text-2xl font-bold uppercase text-[#f5f5f5] truncate w-full mb-4 group-hover:text-[#d4af37] transition-colors duration-300">
                      {rc.model_name}
                    </h3>
                    
                    {/* 3 Quick Icons */}
                    <div className="grid grid-cols-3 gap-2 mb-6">
                      <div className="flex flex-col items-center bg-[#1a1a1a] rounded-sm py-2 px-1">
                        <Users className="size-4 text-[#888888] mb-1" />
                        <span className="font-body text-[10px] font-semibold text-[#f5f5f5] uppercase truncate w-full text-center">{rc.seats} Sts</span>
                      </div>
                      <div className="flex flex-col items-center bg-[#1a1a1a] rounded-sm py-2 px-1">
                        <Cog className="size-4 text-[#888888] mb-1" />
                        <span className="font-body text-[10px] font-semibold text-[#f5f5f5] uppercase truncate w-full text-center">{labels.transmission[rc.transmission]?.substring(0,4) || rc.transmission.substring(0,4)}</span>
                      </div>
                      <div className="flex flex-col items-center bg-[#1a1a1a] rounded-sm py-2 px-1">
                        <Fuel className="size-4 text-[#888888] mb-1" />
                        <span className="font-body text-[10px] font-semibold text-[#f5f5f5] uppercase truncate w-full text-center">{labels.fuel[rc.fuel_type]?.substring(0,4) || rc.fuel_type.substring(0,4)}</span>
                      </div>
                    </div>

                    <div className="mt-auto flex items-end justify-between border-t border-[#2a2a2a] pt-4">
                      <div className="flex flex-col">
                        <span className="font-body text-[10px] font-bold tracking-[0.2em] uppercase text-[#888888] mb-0.5">Starting From</span>
                        <div className="flex items-baseline gap-1">
                          <span className="font-body text-sm font-bold text-[#d4af37]">€</span>
                          <span className="font-header text-xl font-bold text-[#f5f5f5]">{rc.daily_rate}</span>
                          <span className="font-body text-xs text-[#888888] uppercase">/ Day</span>
                        </div>
                      </div>
                      <div className="size-10 rounded-full bg-[#1a1a1a] flex items-center justify-center group-hover:bg-[#d4af37] group-hover:text-[#080808] transition-colors duration-300">
                        <ArrowRight className="size-4" />
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full py-12 flex flex-col items-center justify-center text-center bg-[#111111] rounded-lg border border-[#2a2a2a] border-dashed">
                <CarFront className="size-12 text-[#2a2a2a] mb-4" />
                <p className="font-body text-[#888888] uppercase tracking-[0.1em] text-sm">No related vehicles currently available in this category.</p>
              </div>
            )}
          </div>
        </div>
      </section>

    </main>
  )
}

// Fallback icon import not available in lucide list above
import { CarFront } from 'lucide-react'
