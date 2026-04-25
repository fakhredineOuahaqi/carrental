'use client'

import React from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination";
import EditableImg from "@/@base/EditableImg";
import { MapPin, Calendar, Search, Gauge, Fuel, Users, Briefcase, Car, X } from 'lucide-react';
import type { FleetState, FleetHandlers } from '@/frontend/hooks/useFleet';

interface Props {
  state: FleetState;
  handlers: FleetHandlers;
}

export const FleetView = ({ state, handlers }: Props) => {
  return (
    <main className="min-h-screen bg-[#080808] text-[#f5f5f5] selection:bg-[#d4af37] selection:text-[#080808] font-body">
      
      {/* Hero Section (Cinematic Showcase) */}
      <section className="w-full relative bg-[#080808] min-h-[85vh] flex items-center justify-center overflow-hidden" data-controller-name="Hero Cinematic Showcase">
        <div className="absolute inset-0 w-full h-full">
          <EditableImg 
            propKey="fleet-hero-bg" 
            needLargeImage={true} 
            description="Cinematic wide shot of a luxury dark vehicle on a dramatic Moroccan midnight road, cinematic lighting, ultra high resolution, photorealistic" 
            keywords="dark luxury car morocco night landscape" 
            className="w-full h-full object-cover" 
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#080808]/80 via-[#080808]/50 to-[#080808]" />
        </div>
        <div className="container mx-auto px-8 py-24 relative z-10 flex flex-col items-center text-center mt-12">
          <div className="inline-flex items-center gap-2 mb-8 px-4 py-1.5 rounded-full bg-[#111111]/80 backdrop-blur-md border border-[#2a2a2a] shadow-lg">
            <span className="font-body text-xs font-semibold tracking-[0.2em] uppercase text-muted-foreground truncate">Home</span>
            <span className="text-[#2a2a2a]">/</span>
            <span className="font-body text-xs font-semibold tracking-[0.2em] uppercase text-[#f5f5f5] truncate">Our Fleet</span>
          </div>
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight uppercase text-[#f5f5f5] drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)] mb-6 truncate w-full px-4">
            The Moroccan Collection
          </h1>
          <p className="font-body text-lg md:text-xl text-[#a0a0a0] max-w-3xl mx-auto leading-relaxed line-clamp-3">
            Command the landscape in absolute luxury. Select your vehicle for the ultimate driving experience.
          </p>
        </div>
      </section>

      {/* The Booking & Filter Console (Glassmorphism Dashboard) */}
      <section className="w-full relative z-20 -mt-24 md:-mt-32" data-controller-name="Booking Search Console">
        <div className="container mx-auto px-8">
          <div className="bg-[#0a0a0a99] backdrop-blur-[16px] shadow-[inset_0_1px_0_0_#ffffff1a,inset_1px_0_0_0_#ffffff0d,0_32px_64px_-16px_rgba(0,0,0,0.9)] rounded-xl p-6 md:p-8 flex flex-col gap-8 relative overflow-hidden">
            
            {/* Subtle Texture Overlay */}
            <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E\")"}} />

            {state.loadingFilters ? (
              <div className="flex items-center justify-center h-40">
                <div className="flex flex-col items-center gap-4">
                  <div className="size-8 rounded-full border-2 border-[#d4af37] border-t-transparent animate-spin" />
                  <p className="font-body text-sm font-semibold tracking-[0.1em] uppercase text-muted-foreground truncate">Initializing Console...</p>
                </div>
              </div>
            ) : (
              <div className="relative z-10 flex flex-col gap-8">
                {/* Upper Tier: Booking Context */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-end">
                  <div className="flex flex-col gap-3 min-w-0">
                    <label className="font-body text-xs font-semibold tracking-[0.2em] uppercase text-[#a0a0a0] truncate">Pickup Location</label>
                    <Select value={state.localForm.pickupLocationId} onValueChange={(val) => handlers.handleFormFieldChange('pickupLocationId', val)}>
                      <SelectTrigger className="h-14 bg-[#161616] border-[#2a2a2a] text-[#f5f5f5] font-body rounded-sm focus:ring-[#d4af37] hover:border-[#a0a0a0]/50 transition-colors w-full flex items-center justify-between px-4">
                        <div className="flex items-center gap-3 overflow-hidden">
                          <MapPin className="size-4 text-[#d4af37] shrink-0" />
                          <SelectValue placeholder="Select Pickup" className="truncate" />
                        </div>
                      </SelectTrigger>
                      <SelectContent className="bg-[#141414] border-[#2a2a2a] text-[#f5f5f5]">
                        {state.filterOptions?.locations.map(loc => (
                          <SelectItem key={loc.location_id} value={loc.location_id} className="focus:bg-[#2a2a2a] focus:text-[#f5f5f5] cursor-pointer">
                            {loc.location_name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex flex-col gap-3 min-w-0">
                    <label className="font-body text-xs font-semibold tracking-[0.2em] uppercase text-[#a0a0a0] truncate">Drop-off Location</label>
                    <Select value={state.localForm.dropoffLocationId} onValueChange={(val) => handlers.handleFormFieldChange('dropoffLocationId', val)}>
                      <SelectTrigger className="h-14 bg-[#161616] border-[#2a2a2a] text-[#f5f5f5] font-body rounded-sm focus:ring-[#d4af37] hover:border-[#a0a0a0]/50 transition-colors w-full flex items-center justify-between px-4">
                        <div className="flex items-center gap-3 overflow-hidden">
                          <MapPin className="size-4 text-[#d4af37] shrink-0" />
                          <SelectValue placeholder="Select Drop-off" className="truncate" />
                        </div>
                      </SelectTrigger>
                      <SelectContent className="bg-[#141414] border-[#2a2a2a] text-[#f5f5f5]">
                        {state.filterOptions?.locations.map(loc => (
                          <SelectItem key={loc.location_id} value={loc.location_id} className="focus:bg-[#2a2a2a] focus:text-[#f5f5f5] cursor-pointer">
                            {loc.location_name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex flex-col gap-3 min-w-0">
                    <label className="font-body text-xs font-semibold tracking-[0.2em] uppercase text-[#a0a0a0] truncate">Rental Period</label>
                    <div className="flex items-center gap-2 w-full">
                      <div className="relative w-full flex-1">
                        <Input 
                          type="date" 
                          value={state.localForm.pickupDate} 
                          onChange={(e) => handlers.handleFormFieldChange('pickupDate', e.target.value)} 
                          className="h-14 bg-[#161616] border-[#2a2a2a] text-[#f5f5f5] font-body rounded-sm focus-visible:ring-[#d4af37] w-full px-3 [color-scheme:dark]"
                        />
                      </div>
                      <span className="text-[#2a2a2a] font-bold shrink-0">-</span>
                      <div className="relative w-full flex-1">
                        <Input 
                          type="date" 
                          value={state.localForm.returnDate} 
                          onChange={(e) => handlers.handleFormFieldChange('returnDate', e.target.value)} 
                          className="h-14 bg-[#161616] border-[#2a2a2a] text-[#f5f5f5] font-body rounded-sm focus-visible:ring-[#d4af37] w-full px-3 [color-scheme:dark]"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col justify-end w-full">
                    <Button 
                      onClick={handlers.handleUpdateSearch}
                      className="h-14 w-full bg-[#d4af37] text-[#080808] border-none rounded-sm px-8 font-body font-bold tracking-[0.1em] uppercase hover:bg-[#b8860b] hover:shadow-[0_0_24px_-4px_#d4af3766] transition-all duration-500 hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap flex items-center justify-center gap-2"
                    >
                      <Search className="size-5 shrink-0" />
                      <span className="truncate">Update Search</span>
                    </Button>
                  </div>
                </div>

                <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-[#2a2a2a] to-transparent" />

                {/* Lower Tier: Vehicle Specifications */}
                <div className="flex flex-col xl:flex-row gap-8 xl:items-center">
                  
                  {/* Left: Category Tabs */}
                  <div className="w-full xl:w-auto overflow-hidden">
                    <Tabs value={state.localForm.categoryId || 'all'} onValueChange={handlers.handleCategoryTabChange} className="w-full">
                      <TabsList className="bg-[#161616] border border-[#2a2a2a] p-1 h-16 w-full flex justify-start overflow-x-auto rounded-sm no-scrollbar">
                        <TabsTrigger 
                          value="all" 
                          className="font-body text-xs md:text-sm font-bold uppercase tracking-[0.1em] h-full px-6 rounded-sm whitespace-nowrap data-[state=active]:bg-[#2a2a2a] data-[state=active]:text-[#f5f5f5] text-[#a0a0a0] transition-colors shrink-0"
                        >
                          All Collection
                        </TabsTrigger>
                        {state.filterOptions?.categories.map(cat => (
                          <TabsTrigger 
                            key={cat.category_id} 
                            value={cat.category_id}
                            className="font-body text-xs md:text-sm font-bold uppercase tracking-[0.1em] h-full px-6 rounded-sm whitespace-nowrap data-[state=active]:bg-[#2a2a2a] data-[state=active]:text-[#f5f5f5] text-[#a0a0a0] transition-colors shrink-0"
                          >
                            {cat.category_name}
                          </TabsTrigger>
                        ))}
                      </TabsList>
                    </Tabs>
                  </div>

                  {/* Right: Specs Dropdowns */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full flex-1">
                    
                    {/* Price Range */}
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="relative w-full">
                         <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#a0a0a0] font-body text-sm">€</span>
                         <Input 
                            type="number" 
                            placeholder="Min"
                            min={state.filterOptions?.priceRange.min}
                            max={state.filterOptions?.priceRange.max}
                            value={state.localForm.minPrice} 
                            onChange={(e) => handlers.handleFormFieldChange('minPrice', e.target.value)} 
                            className="h-14 bg-[#161616] border-[#2a2a2a] text-[#f5f5f5] font-body rounded-sm focus-visible:ring-[#d4af37] w-full pl-8 pr-3"
                          />
                      </div>
                      <span className="text-[#2a2a2a] font-bold shrink-0">-</span>
                      <div className="relative w-full">
                         <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#a0a0a0] font-body text-sm">€</span>
                         <Input 
                            type="number" 
                            placeholder="Max"
                            min={state.filterOptions?.priceRange.min}
                            max={state.filterOptions?.priceRange.max}
                            value={state.localForm.maxPrice} 
                            onChange={(e) => handlers.handleFormFieldChange('maxPrice', e.target.value)} 
                            className="h-14 bg-[#161616] border-[#2a2a2a] text-[#f5f5f5] font-body rounded-sm focus-visible:ring-[#d4af37] w-full pl-8 pr-3"
                          />
                      </div>
                    </div>

                    <div className="min-w-0">
                      <Select value={state.localForm.transmission} onValueChange={(val) => handlers.handleFormFieldChange('transmission', val)}>
                        <SelectTrigger className="h-14 bg-[#161616] border-[#2a2a2a] text-[#f5f5f5] font-body rounded-sm focus:ring-[#d4af37] hover:border-[#a0a0a0]/50 transition-colors w-full flex items-center justify-between px-4">
                          <div className="flex items-center gap-3 overflow-hidden">
                            <Gauge className="size-4 text-[#a0a0a0] shrink-0" />
                            <SelectValue placeholder="Transmission" className="truncate" />
                          </div>
                        </SelectTrigger>
                        <SelectContent className="bg-[#141414] border-[#2a2a2a] text-[#f5f5f5]">
                          <SelectItem value="MANUAL" className="focus:bg-[#2a2a2a] focus:text-[#f5f5f5]">{state.TRANSMISSION_LABELS.MANUAL}</SelectItem>
                          <SelectItem value="AUTOMATIC" className="focus:bg-[#2a2a2a] focus:text-[#f5f5f5]">{state.TRANSMISSION_LABELS.AUTOMATIC}</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="min-w-0">
                      <Select value={state.localForm.fuelType} onValueChange={(val) => handlers.handleFormFieldChange('fuelType', val)}>
                        <SelectTrigger className="h-14 bg-[#161616] border-[#2a2a2a] text-[#f5f5f5] font-body rounded-sm focus:ring-[#d4af37] hover:border-[#a0a0a0]/50 transition-colors w-full flex items-center justify-between px-4">
                          <div className="flex items-center gap-3 overflow-hidden">
                            <Fuel className="size-4 text-[#a0a0a0] shrink-0" />
                            <SelectValue placeholder="Fuel Type" className="truncate" />
                          </div>
                        </SelectTrigger>
                        <SelectContent className="bg-[#141414] border-[#2a2a2a] text-[#f5f5f5]">
                          <SelectItem value="PETROL" className="focus:bg-[#2a2a2a] focus:text-[#f5f5f5]">{state.FUEL_LABELS.PETROL}</SelectItem>
                          <SelectItem value="DIESEL" className="focus:bg-[#2a2a2a] focus:text-[#f5f5f5]">{state.FUEL_LABELS.DIESEL}</SelectItem>
                          <SelectItem value="HYBRID" className="focus:bg-[#2a2a2a] focus:text-[#f5f5f5]">{state.FUEL_LABELS.HYBRID}</SelectItem>
                          <SelectItem value="ELECTRIC" className="focus:bg-[#2a2a2a] focus:text-[#f5f5f5]">{state.FUEL_LABELS.ELECTRIC}</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="min-w-0">
                      <Select value={state.localForm.seats} onValueChange={(val) => handlers.handleFormFieldChange('seats', val)}>
                        <SelectTrigger className="h-14 bg-[#161616] border-[#2a2a2a] text-[#f5f5f5] font-body rounded-sm focus:ring-[#d4af37] hover:border-[#a0a0a0]/50 transition-colors w-full flex items-center justify-between px-4">
                          <div className="flex items-center gap-3 overflow-hidden">
                            <Users className="size-4 text-[#a0a0a0] shrink-0" />
                            <SelectValue placeholder="Seat Capacity" className="truncate" />
                          </div>
                        </SelectTrigger>
                        <SelectContent className="bg-[#141414] border-[#2a2a2a] text-[#f5f5f5]">
                          {state.filterOptions?.seatsOptions.map(seatCount => (
                            <SelectItem key={seatCount} value={seatCount.toString()} className="focus:bg-[#2a2a2a] focus:text-[#f5f5f5]">
                              {seatCount} Seats
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Active Filters Bar */}
      <section className="w-full bg-[#080808] relative border-b border-[#111111]" data-controller-name="Active Filters Context">
        <div className="container mx-auto px-8 py-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <div className="size-2 bg-[#d4af37] rounded-full shrink-0 animate-pulse" />
              <span className="font-body text-sm font-semibold tracking-[0.1em] uppercase text-[#a0a0a0] truncate">
                Showing <strong className="text-[#f5f5f5] font-extrabold">{state.totalCars}</strong> exceptional vehicles
              </span>
            </div>
            
            <div className="flex items-center gap-6 min-w-0">
              {state.activeFiltersCount > 0 && (
                <div className="flex items-center gap-2 shrink-0">
                  <span className="font-body text-xs font-bold tracking-[0.2em] uppercase text-[#d4af37] bg-[#d4af37]/10 px-3 py-1.5 rounded-sm border border-[#d4af37]/20">
                    {state.activeFiltersCount} Filters Active
                  </span>
                </div>
              )}
              {(state.activeFiltersCount > 0 || state.localForm.pickupLocationId || state.localForm.pickupDate) && (
                <Button 
                  variant="link" 
                  onClick={handlers.handleClearFilters}
                  className="font-body text-xs font-bold tracking-[0.1em] uppercase text-[#a0a0a0] hover:text-[#f5f5f5] p-0 h-auto flex items-center gap-2 shrink-0 transition-colors"
                >
                  <X className="size-4 shrink-0" />
                  <span>Reset Configuration</span>
                </Button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Fleet Grid / Empty State */}
      <section className="w-full bg-[#080808] relative overflow-hidden" data-controller-name="Fleet Inventory View">
        <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E\")"}} />
        
        <div className="container mx-auto px-8 py-20 relative z-10">
          {state.loadingCars ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-[500px] bg-[#111111] rounded-lg animate-pulse" />
              ))}
            </div>
          ) : state.carsList.length === 0 ? (
            <div className="flex flex-col items-center justify-center text-center max-w-2xl mx-auto py-24 gap-8">
              <div className="size-32 rounded-full bg-[#111111] shadow-[inset_0_0_40px_rgba(0,0,0,0.8)] flex items-center justify-center text-[#2a2a2a]">
                <Car className="size-16" strokeWidth={1} />
              </div>
              <div className="flex flex-col gap-4">
                <h2 className="font-header text-3xl md:text-4xl font-bold tracking-tight text-[#f5f5f5] truncate w-full px-4">
                  No vehicles currently match your exact criteria.
                </h2>
                <p className="font-body text-[#a0a0a0] text-lg leading-relaxed line-clamp-3">
                  Availability in key Moroccan locations changes rapidly. Try adjusting your dates, removing specific filters, or exploring different vehicle categories for the ultimate drive.
                </p>
              </div>
              <Button 
                onClick={handlers.handleClearFilters}
                className="bg-transparent text-[#f5f5f5] border border-[#2a2a2a] font-body font-bold tracking-[0.1em] uppercase rounded-sm px-10 py-6 hover:bg-[#111111] transition-all duration-500 whitespace-nowrap mt-4"
              >
                Reset All Filters
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {state.carsList.map(car => (
                <Card 
                  key={car.car_id}
                  className="bg-[#111111] border-none rounded-lg p-0 relative overflow-hidden group shadow-[0_24px_48px_-12px_rgba(0,0,0,0.8)] hover:shadow-[0_32px_64px_-16px_rgba(0,0,0,0.95)] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] flex flex-col h-full"
                >
                  {/* Top Area (Visuals) */}
                  <div className="relative w-full h-64 overflow-hidden bg-[#080808] shrink-0">
                    <EditableImg 
                      keywords={car.car_primaryImageUrl} 
                      propKey={`fleet-img-${car.car_id}`} 
                      className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]" 
                    />
                    <div className="absolute top-4 left-4 bg-[#0a0a0a99] backdrop-blur-md px-3 py-1.5 rounded-sm shadow-sm border border-white/5 flex items-center justify-center max-w-[80%]">
                      <span className="font-body text-[10px] font-bold tracking-[0.2em] uppercase text-[#f5f5f5] truncate">
                        {car.category_name}
                      </span>
                    </div>
                  </div>

                  {/* Content Area */}
                  <div className="p-6 md:p-8 flex flex-col flex-1 gap-8">
                    
                    {/* Middle Area (Identification) */}
                    <div className="flex flex-col gap-2 min-w-0">
                      <h3 className="font-header text-2xl font-bold tracking-tight text-[#f5f5f5] truncate w-full" title={car.car_modelName}>
                        {car.car_modelName}
                      </h3>
                      <div className="flex items-center gap-2">
                        <span className="font-body text-sm font-semibold tracking-wide text-[#a0a0a0] truncate">{car.car_year}</span>
                        <span className="size-1 rounded-full bg-[#2a2a2a] shrink-0" />
                        <span className="font-body text-sm font-semibold tracking-wide text-[#a0a0a0] truncate">{car.car_color || 'Premium Standard'}</span>
                      </div>
                    </div>

                    {/* Data Readout (The Specs Board) */}
                    <div className="grid grid-cols-2 gap-x-4 gap-y-6">
                      <div className="flex items-center gap-4 min-w-0">
                        <div className="size-10 rounded-full bg-[#1a1a1a] flex items-center justify-center text-[#d4af37] shrink-0">
                          <Gauge className="size-4" />
                        </div>
                        <div className="flex flex-col min-w-0">
                          <span className="font-body text-[10px] font-bold tracking-[0.2em] uppercase text-[#666666] truncate">Trans</span>
                          <span className="font-body text-sm font-bold text-[#f5f5f5] truncate">{state.TRANSMISSION_LABELS[car.car_transmission]}</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-4 min-w-0">
                        <div className="size-10 rounded-full bg-[#1a1a1a] flex items-center justify-center text-[#d4af37] shrink-0">
                          <Fuel className="size-4" />
                        </div>
                        <div className="flex flex-col min-w-0">
                          <span className="font-body text-[10px] font-bold tracking-[0.2em] uppercase text-[#666666] truncate">Fuel</span>
                          <span className="font-body text-sm font-bold text-[#f5f5f5] truncate">{state.FUEL_LABELS[car.car_fuelType]}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-4 min-w-0">
                        <div className="size-10 rounded-full bg-[#1a1a1a] flex items-center justify-center text-[#d4af37] shrink-0">
                          <Users className="size-4" />
                        </div>
                        <div className="flex flex-col min-w-0">
                          <span className="font-body text-[10px] font-bold tracking-[0.2em] uppercase text-[#666666] truncate">Capacity</span>
                          <span className="font-body text-sm font-bold text-[#f5f5f5] truncate">{car.car_seats} Seats</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-4 min-w-0">
                        <div className="size-10 rounded-full bg-[#1a1a1a] flex items-center justify-center text-[#d4af37] shrink-0">
                          <Briefcase className="size-4" />
                        </div>
                        <div className="flex flex-col min-w-0">
                          <span className="font-body text-[10px] font-bold tracking-[0.2em] uppercase text-[#666666] truncate">Luggage</span>
                          <span className="font-body text-sm font-bold text-[#f5f5f5] truncate">{car.car_luggage} Bags</span>
                        </div>
                      </div>
                    </div>

                    {/* Bottom Area (Conversion) */}
                    <div className="mt-auto pt-6 border-t border-[#2a2a2a] flex flex-col gap-6">
                      <div className="flex items-end gap-2 min-w-0">
                        <span className="font-body text-3xl font-extrabold text-[#d4af37] shrink-0 leading-none">€</span>
                        <span className="font-body text-5xl font-extrabold tracking-tight text-[#f5f5f5] truncate leading-none">{car.car_dailyRate.toFixed(0)}</span>
                        <span className="font-body text-sm font-bold tracking-widest uppercase text-[#666666] shrink-0 mb-1 ml-1">/ day</span>
                      </div>
                      
                      <div className="flex flex-col sm:flex-row gap-3 w-full">
                        <Button 
                          variant="outline" 
                          onClick={() => handlers.handleViewDetails(car.car_slug)}
                          className="flex-1 bg-transparent text-[#f5f5f5] border-[#2a2a2a] rounded-sm px-6 py-6 font-body font-bold tracking-[0.1em] uppercase hover:bg-[#1a1a1a] hover:border-transparent transition-all duration-500 whitespace-nowrap h-14"
                        >
                          View Details
                        </Button>
                        <Button 
                          onClick={() => handlers.handleBookNow(car.car_slug)}
                          className="flex-1 bg-[#d4af37] text-[#080808] border-none rounded-sm px-6 py-6 font-body font-bold tracking-[0.1em] uppercase hover:bg-[#b8860b] hover:shadow-[0_0_24px_-4px_#d4af3766] transition-all duration-500 hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap h-14"
                        >
                          Book Now
                        </Button>
                      </div>
                    </div>

                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Pagination Section */}
      {!state.loadingCars && state.totalPages > 1 && (
        <section className="w-full bg-[#080808] relative pb-32" data-controller-name="Fleet Pagination Control">
          <div className="container mx-auto px-8 py-12 border-t border-[#111111]">
            <Pagination>
              <PaginationContent className="gap-2">
                <PaginationItem>
                  <PaginationPrevious 
                    onClick={() => state.page > 1 && handlers.handlePageChange(state.page - 1)}
                    className={`font-body text-xs font-bold uppercase tracking-[0.1em] h-12 px-4 rounded-sm border border-[#2a2a2a] bg-transparent text-[#f5f5f5] hover:bg-[#1a1a1a] transition-colors ${state.page === 1 ? "pointer-events-none opacity-30" : "cursor-pointer"}`}
                  />
                </PaginationItem>
                
                <div className="hidden sm:flex items-center gap-2">
                  {Array.from({ length: state.totalPages }).map((_, i) => {
                    const pageNum = i + 1;
                    const isActive = state.page === pageNum;
                    return (
                      <PaginationItem key={i}>
                        <PaginationLink 
                          isActive={isActive}
                          onClick={() => handlers.handlePageChange(pageNum)}
                          className={`font-body text-sm font-bold h-12 w-12 rounded-sm border transition-all duration-300 ${isActive ? 'bg-[#d4af37] text-[#080808] border-[#d4af37] hover:bg-[#b8860b]' : 'bg-transparent text-[#a0a0a0] border-[#2a2a2a] hover:bg-[#1a1a1a] hover:text-[#f5f5f5]'} cursor-pointer flex items-center justify-center`}
                        >
                          {pageNum}
                        </PaginationLink>
                      </PaginationItem>
                    );
                  })}
                </div>

                <PaginationItem>
                  <PaginationNext 
                    onClick={() => state.page < state.totalPages && handlers.handlePageChange(state.page + 1)}
                    className={`font-body text-xs font-bold uppercase tracking-[0.1em] h-12 px-4 rounded-sm border border-[#2a2a2a] bg-transparent text-[#f5f5f5] hover:bg-[#1a1a1a] transition-colors ${state.page === state.totalPages ? "pointer-events-none opacity-30" : "cursor-pointer"}`}
                  />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          </div>
        </section>
      )}

    </main>
  );
}
