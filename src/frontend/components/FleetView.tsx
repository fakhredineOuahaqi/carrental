'use client';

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
export const FleetView = ({
  state,
  handlers
}: Props) => {
  return <main className="min-h-screen bg-[#fafafa] text-[#0a0a0a] selection:bg-[#d4af37] selection:text-[#080808] font-body" data-api-unique-id='fleetview-r371293552a9e9152-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
      
      {/* Hero Section (Cinematic Showcase) */}
      <section className="w-full relative bg-[#fafafa] min-h-[85vh] flex items-center justify-center overflow-hidden" data-controller-name="Hero Cinematic Showcase" data-api-unique-id='fleetview-rb8d011ffad83ae3e-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
        <div className="absolute inset-0 w-full h-full" data-api-unique-id='fleetview-r297759d94d2d15fe-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
          <EditableImg propKey="fleet-hero-bg" needLargeImage={true} description="Cinematic wide shot of a luxury dark vehicle on a dramatic Moroccan midnight road, cinematic lighting, ultra high resolution, photorealistic" keywords="dark luxury car morocco night landscape" className="w-full h-full object-cover" data-api-unique-id='fleetview-r091a9ee029d86b0d-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' />
          <div className="absolute inset-0 bg-gradient-to-b from-[#fafafa]/60 via-[#fafafa]/40 to-[#fafafa]" data-api-unique-id='fleetview-r13d3a03f17334fe0-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' />
        </div>
        <div className="container mx-auto px-8 py-24 relative z-10 flex flex-col items-center text-center mt-12" data-api-unique-id='fleetview-rd2ae167c0df08198-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
          <div className="inline-flex items-center gap-2 mb-8 px-4 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-[#e5e5e5] shadow-lg" data-api-unique-id='fleetview-r97f93d3c155fc3e4-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
            <span className="font-body text-xs font-semibold tracking-[0.2em] uppercase text-muted-foreground truncate" data-api-unique-id='fleetview-rbbc49f93ada9cb70-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>Home</span>
            <span className="text-[#2a2a2a]" data-api-unique-id='fleetview-r738c52279db8cbdc-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>/</span>
            <span className="font-body text-xs font-semibold tracking-[0.2em] uppercase text-[#0a0a0a] truncate" data-api-unique-id='fleetview-r0f0f33c6fb393839-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>Our Fleet</span>
          </div>
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight uppercase text-[#0a0a0a] drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)] mb-6 truncate w-full px-4" data-api-unique-id='fleetview-rf2214236a37a458c-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
            The Moroccan Collection
          </h1>
          <p className="font-body text-lg md:text-xl text-[#71717a] max-w-3xl mx-auto leading-relaxed line-clamp-3" data-api-unique-id='fleetview-rd457ed57d54e193a-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
            Command the landscape in absolute luxury. Select your vehicle for the ultimate driving experience.
          </p>
        </div>
      </section>

      {/* The Booking & Filter Console (Glassmorphism Dashboard) */}
      <section className="w-full relative z-20 -mt-24 md:-mt-32" data-controller-name="Booking Search Console" data-api-unique-id='fleetview-r93af8d18c264dbc6-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
        <div className="container mx-auto px-8" data-api-unique-id='fleetview-ra4351d6e5aa71e59-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
          <div className="bg-white/80 backdrop-blur-[16px] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] border border-[#e5e5e5] rounded-xl p-6 md:p-8 flex flex-col gap-8 relative overflow-hidden" data-api-unique-id='fleetview-rcac4946dddde65a6-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
            
            {/* Subtle Texture Overlay */}
            <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{
            backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E\")"
          }} data-api-unique-id='fleetview-raf8499b00f7e5103-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' />

            {state.loadingFilters ? <div className="flex items-center justify-center h-40" data-api-unique-id='fleetview-rb5118d3accc825e2-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
                <div className="flex flex-col items-center gap-4" data-api-unique-id='fleetview-r8a6f443c6751f170-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
                  <div className="size-8 rounded-full border-2 border-[#d4af37] border-t-transparent animate-spin" data-api-unique-id='fleetview-r76e36eddafe2ab28-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' />
                  <p className="font-body text-sm font-semibold tracking-[0.1em] uppercase text-muted-foreground truncate" data-api-unique-id='fleetview-r949f158f5257cc8f-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>Initializing Console...</p>
                </div>
              </div> : <div className="relative z-10 flex flex-col gap-8" data-api-unique-id='fleetview-rccfaf61bfe3bdb54-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
                {/* Upper Tier: Booking Context */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-end" data-api-unique-id='fleetview-r561850dc326cbfe3-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
                  <div className="flex flex-col gap-3 min-w-0" data-api-unique-id='fleetview-r93d0e71ab086c612-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
                    <label className="font-body text-xs font-semibold tracking-[0.2em] uppercase text-[#71717a] truncate" data-api-unique-id='fleetview-rbc2784f7cc8468ac-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>Pickup Location</label>
                    
                    <Select value={state.localForm.pickupLocationId} onValueChange={val => handlers.handleFormFieldChange('pickupLocationId', val)} data-api-unique-id='fleetview-rc89b7c0753eaf8b3-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
                      <SelectTrigger className="h-14 bg-white border-[#e5e5e5] text-[#0a0a0a] font-body rounded-sm focus:ring-[#d4af37] hover:border-[#a0a0a0]/50 transition-colors w-full flex items-center justify-between px-4" data-api-unique-id='fleetview-rcbe7a2d4509ad8ce-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
                        <div className="flex items-center gap-3 overflow-hidden" data-api-unique-id='fleetview-r9d0248c8360e1304-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
                          <MapPin className="size-4 text-[#d4af37] shrink-0" data-api-unique-id='fleetview-r246faf1593d6f2d3-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' />
                          <SelectValue placeholder="Select Pickup" className="truncate" data-api-unique-id='fleetview-r6e7a68a18c91d30b-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' />
                        </div>
                      </SelectTrigger>
                      <SelectContent className="bg-[#141414] border-[#e5e5e5] text-[#0a0a0a]" data-api-unique-id='fleetview-r86e5c3e39b3a8714-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
                        {state.filterOptions?.locations.map(loc => <SelectItem key={loc.location_id} value={loc.location_id} className="focus:bg-[#2a2a2a] focus:text-[#0a0a0a] cursor-pointer" data-api-unique-id='fleetview-r633b58d7e300aa4c-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
                            {loc.location_name}
                          </SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex flex-col gap-3 min-w-0" data-api-unique-id='fleetview-rcffa481955007fc7-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
                    <label className="font-body text-xs font-semibold tracking-[0.2em] uppercase text-[#71717a] truncate" data-api-unique-id='fleetview-r6c8fec8c43ba0e70-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>Drop-off Location</label>
                    <Select value={state.localForm.dropoffLocationId} onValueChange={val => handlers.handleFormFieldChange('dropoffLocationId', val)} data-api-unique-id='fleetview-re95bed27ca0c1e4c-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
                      <SelectTrigger className="h-14 bg-white border-[#e5e5e5] text-[#0a0a0a] font-body rounded-sm focus:ring-[#d4af37] hover:border-[#a0a0a0]/50 transition-colors w-full flex items-center justify-between px-4" data-api-unique-id='fleetview-re88dcfa2061973c2-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
                        <div className="flex items-center gap-3 overflow-hidden" data-api-unique-id='fleetview-r96332c0c8e2c0ba9-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
                          <MapPin className="size-4 text-[#d4af37] shrink-0" data-api-unique-id='fleetview-r89c6a3d201b156d8-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' />
                          <SelectValue placeholder="Select Drop-off" className="truncate" data-api-unique-id='fleetview-r0bf03d5742f723b3-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' />
                        </div>
                      </SelectTrigger>
                      <SelectContent className="bg-[#141414] border-[#e5e5e5] text-[#0a0a0a]" data-api-unique-id='fleetview-r32c5f4006f556ac5-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
                        {state.filterOptions?.locations.map(loc => <SelectItem key={loc.location_id} value={loc.location_id} className="focus:bg-[#2a2a2a] focus:text-[#0a0a0a] cursor-pointer" data-api-unique-id='fleetview-r99bb5235244877f8-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
                            {loc.location_name}
                          </SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex flex-col gap-3 min-w-0" data-api-unique-id='fleetview-r62c5d11e1a108436-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
                    <label className="font-body text-xs font-semibold tracking-[0.2em] uppercase text-[#71717a] truncate" data-api-unique-id='fleetview-rd435930e05cbb1d2-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>Rental Period</label>
                    <div className="flex items-center gap-2 w-full" data-api-unique-id='fleetview-r811cd959739432c0-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
                      <div className="relative w-full flex-1" data-api-unique-id='fleetview-r85c5a1ff6a97fec8-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
                        <Input type="date" value={state.localForm.pickupDate} onChange={e => handlers.handleFormFieldChange('pickupDate', e.target.value)} className="h-14 bg-white border-[#e5e5e5] text-[#0a0a0a] font-body rounded-sm focus-visible:ring-[#d4af37] w-full px-3 [color-scheme:dark]" data-api-unique-id='fleetview-r011d2517977adecd-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' />
                      </div>
                      <span className="text-[#2a2a2a] font-bold shrink-0" data-api-unique-id='fleetview-r58e8b5036cb18acd-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>-</span>
                      <div className="relative w-full flex-1" data-api-unique-id='fleetview-rf0acc95ff616643f-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
                        <Input type="date" value={state.localForm.returnDate} onChange={e => handlers.handleFormFieldChange('returnDate', e.target.value)} className="h-14 bg-white border-[#e5e5e5] text-[#0a0a0a] font-body rounded-sm focus-visible:ring-[#d4af37] w-full px-3 [color-scheme:dark]" data-api-unique-id='fleetview-r5af0f2f7292d0126-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' />
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col justify-end w-full" data-api-unique-id='fleetview-r4947157568d4c938-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
                    <Button onClick={handlers.handleUpdateSearch} className="h-14 w-full bg-[#d4af37] text-[#080808] border-none rounded-sm px-8 font-body font-bold tracking-[0.1em] uppercase hover:bg-[#b8860b] hover:shadow-[0_0_24px_-4px_#d4af3766] transition-all duration-500 hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap flex items-center justify-center gap-2" data-api-unique-id='fleetview-ref88380013fe28a6-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
                      <Search className="size-5 shrink-0" data-api-unique-id='fleetview-r244bb67139128926-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' />
                      <span className="truncate" data-api-unique-id='fleetview-r605d054f5ff693ae-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>Update Search</span>
                    </Button>
                  </div>
                </div>

                <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-[#2a2a2a] to-transparent" data-api-unique-id='fleetview-rca33845fd1f844d3-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' />

                {/* Lower Tier: Vehicle Specifications */}
                <div className="flex flex-col xl:flex-row gap-8 xl:items-center" data-api-unique-id='fleetview-ree686d221e5b06c3-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
                  
                  {/* Left: Category Tabs */}
                  <div className="w-full xl:w-auto overflow-hidden" data-api-unique-id='fleetview-r8952f3c056f9f4bb-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
                    <Tabs value={state.localForm.categoryId || 'all'} onValueChange={handlers.handleCategoryTabChange} className="w-full" data-api-unique-id='fleetview-r546df2dc963afb26-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
                      <TabsList className="bg-white border border-[#e5e5e5] p-1 h-16 w-full flex justify-start overflow-x-auto rounded-sm no-scrollbar" data-api-unique-id='fleetview-re504149e17b31ea1-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
                        <TabsTrigger value="all" className="font-body text-xs md:text-sm font-bold uppercase tracking-[0.1em] h-full px-6 rounded-sm whitespace-nowrap data-[state=active]:bg-[#2a2a2a] data-[state=active]:text-[#0a0a0a] text-[#71717a] transition-colors shrink-0" data-api-unique-id='fleetview-r31a7bf18c463ceb6-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
                          All Collection
                        </TabsTrigger>
                        {state.filterOptions?.categories.map(cat => <TabsTrigger key={cat.category_id} value={cat.category_id} className="font-body text-xs md:text-sm font-bold uppercase tracking-[0.1em] h-full px-6 rounded-sm whitespace-nowrap data-[state=active]:bg-[#2a2a2a] data-[state=active]:text-[#0a0a0a] text-[#71717a] transition-colors shrink-0" data-api-unique-id='fleetview-ra85606579f7943b3-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
                            {cat.category_name}
                          </TabsTrigger>)}
                      </TabsList>
                    </Tabs>
                  </div>

                  {/* Right: Specs Dropdowns */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full flex-1" data-api-unique-id='fleetview-r1e782e952d3b4bb6-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
                    
                    {/* Price Range */}
                    <div className="flex items-center gap-2 min-w-0" data-api-unique-id='fleetview-r33b84b02d1212607-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
                      <div className="relative w-full" data-api-unique-id='fleetview-rdd2899d51e89d6fb-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
                         <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#71717a] font-body text-sm" data-api-unique-id='fleetview-rbf6132827e4e0978-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>€</span>
                         <Input type="number" placeholder="Min" min={state.filterOptions?.priceRange.min} max={state.filterOptions?.priceRange.max} value={state.localForm.minPrice} onChange={e => handlers.handleFormFieldChange('minPrice', e.target.value)} className="h-14 bg-white border-[#e5e5e5] text-[#0a0a0a] font-body rounded-sm focus-visible:ring-[#d4af37] w-full pl-8 pr-3" data-api-unique-id='fleetview-r7938e6d3be8babae-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' />
                      </div>
                      <span className="text-[#2a2a2a] font-bold shrink-0" data-api-unique-id='fleetview-re67234a814e46c82-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>-</span>
                      <div className="relative w-full" data-api-unique-id='fleetview-r93a2485d98b7d7f9-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
                         <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#71717a] font-body text-sm" data-api-unique-id='fleetview-r887f56283e2cc382-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>€</span>
                         <Input type="number" placeholder="Max" min={state.filterOptions?.priceRange.min} max={state.filterOptions?.priceRange.max} value={state.localForm.maxPrice} onChange={e => handlers.handleFormFieldChange('maxPrice', e.target.value)} className="h-14 bg-white border-[#e5e5e5] text-[#0a0a0a] font-body rounded-sm focus-visible:ring-[#d4af37] w-full pl-8 pr-3" data-api-unique-id='fleetview-rb03ac148af7f1180-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' />
                      </div>
                    </div>

                    <div className="min-w-0" data-api-unique-id='fleetview-r8af79336f7e814ac-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
                      <Select value={state.localForm.transmission} onValueChange={val => handlers.handleFormFieldChange('transmission', val)} data-api-unique-id='fleetview-r8a4a82b261d4ad5a-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
                        <SelectTrigger className="h-14 bg-white border-[#e5e5e5] text-[#0a0a0a] font-body rounded-sm focus:ring-[#d4af37] hover:border-[#a0a0a0]/50 transition-colors w-full flex items-center justify-between px-4" data-api-unique-id='fleetview-r02311444218eb75a-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
                          <div className="flex items-center gap-3 overflow-hidden" data-api-unique-id='fleetview-r81d83f47b422652f-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
                            <Gauge className="size-4 text-[#71717a] shrink-0" data-api-unique-id='fleetview-ra434365ba8767b44-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' />
                            <SelectValue placeholder="Transmission" className="truncate" data-api-unique-id='fleetview-rf7ab0120442335e0-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' />
                          </div>
                        </SelectTrigger>
                        <SelectContent className="bg-[#141414] border-[#e5e5e5] text-[#0a0a0a]" data-api-unique-id='fleetview-r60872e22936d006b-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
                          <SelectItem value="MANUAL" className="focus:bg-[#2a2a2a] focus:text-[#0a0a0a]" data-api-unique-id='fleetview-rf827ef4465eadebb-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>{state.TRANSMISSION_LABELS.MANUAL}</SelectItem>
                          <SelectItem value="AUTOMATIC" className="focus:bg-[#2a2a2a] focus:text-[#0a0a0a]" data-api-unique-id='fleetview-rc54fbd125985030b-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>{state.TRANSMISSION_LABELS.AUTOMATIC}</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="min-w-0" data-api-unique-id='fleetview-r92a13b789c49c7b9-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
                      <Select value={state.localForm.fuelType} onValueChange={val => handlers.handleFormFieldChange('fuelType', val)} data-api-unique-id='fleetview-re165a2cebd99bbbc-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
                        <SelectTrigger className="h-14 bg-white border-[#e5e5e5] text-[#0a0a0a] font-body rounded-sm focus:ring-[#d4af37] hover:border-[#a0a0a0]/50 transition-colors w-full flex items-center justify-between px-4" data-api-unique-id='fleetview-re8f08191b349826c-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
                          <div className="flex items-center gap-3 overflow-hidden" data-api-unique-id='fleetview-rd6fe6ba8c44aa6cd-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
                            <Fuel className="size-4 text-[#71717a] shrink-0" data-api-unique-id='fleetview-r8bb1efdf11f0f5c2-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' />
                            <SelectValue placeholder="Fuel Type" className="truncate" data-api-unique-id='fleetview-r77149a3044d21f2a-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' />
                          </div>
                        </SelectTrigger>
                        <SelectContent className="bg-[#141414] border-[#e5e5e5] text-[#0a0a0a]" data-api-unique-id='fleetview-rfb4662dad5137f4a-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
                          <SelectItem value="PETROL" className="focus:bg-[#2a2a2a] focus:text-[#0a0a0a]" data-api-unique-id='fleetview-r323101b6ee63610c-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>{state.FUEL_LABELS.PETROL}</SelectItem>
                          <SelectItem value="DIESEL" className="focus:bg-[#2a2a2a] focus:text-[#0a0a0a]" data-api-unique-id='fleetview-re339eebbd7057339-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>{state.FUEL_LABELS.DIESEL}</SelectItem>
                          <SelectItem value="HYBRID" className="focus:bg-[#2a2a2a] focus:text-[#0a0a0a]" data-api-unique-id='fleetview-r621b29b46c1de4db-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>{state.FUEL_LABELS.HYBRID}</SelectItem>
                          <SelectItem value="ELECTRIC" className="focus:bg-[#2a2a2a] focus:text-[#0a0a0a]" data-api-unique-id='fleetview-rc025b6938172ba8f-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>{state.FUEL_LABELS.ELECTRIC}</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="min-w-0" data-api-unique-id='fleetview-r317575acef893659-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
                      <Select value={state.localForm.seats} onValueChange={val => handlers.handleFormFieldChange('seats', val)} data-api-unique-id='fleetview-r769fb039423a66b7-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
                        <SelectTrigger className="h-14 bg-white border-[#e5e5e5] text-[#0a0a0a] font-body rounded-sm focus:ring-[#d4af37] hover:border-[#a0a0a0]/50 transition-colors w-full flex items-center justify-between px-4" data-api-unique-id='fleetview-r18c8f8f6ea688785-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
                          <div className="flex items-center gap-3 overflow-hidden" data-api-unique-id='fleetview-rb7f1174021f06af7-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
                            <Users className="size-4 text-[#71717a] shrink-0" data-api-unique-id='fleetview-rb3824c004c506027-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' />
                            <SelectValue placeholder="Seat Capacity" className="truncate" data-api-unique-id='fleetview-r43201f86c749f272-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' />
                          </div>
                        </SelectTrigger>
                        <SelectContent className="bg-[#141414] border-[#e5e5e5] text-[#0a0a0a]" data-api-unique-id='fleetview-rb2d62a4958b83068-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
                          {state.filterOptions?.seatsOptions.map(seatCount => <SelectItem key={seatCount} value={seatCount.toString()} className="focus:bg-[#2a2a2a] focus:text-[#0a0a0a]" data-api-unique-id='fleetview-rca0a4c2d1bf28a47-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
                              {seatCount} Seats
                            </SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>

                  </div>
                </div>
              </div>}
          </div>
        </div>
      </section>

      {/* Active Filters Bar */}
      <section className="w-full bg-[#fafafa] relative border-b border-[#111111]" data-controller-name="Active Filters Context" data-api-unique-id='fleetview-rd39dbeaeb29b1880-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
        <div className="container mx-auto px-8 py-6" data-api-unique-id='fleetview-rd0394808d917c963-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4" data-api-unique-id='fleetview-r4822c5c8c2f7122b-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
            <div className="flex items-center gap-3 min-w-0" data-api-unique-id='fleetview-ra2477c34192da92d-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
              <div className="size-2 bg-[#d4af37] rounded-full shrink-0 animate-pulse" data-api-unique-id='fleetview-r50c9395d830ede1d-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' />
              <span className="font-body text-sm font-semibold tracking-[0.1em] uppercase text-[#71717a] truncate" data-api-unique-id='fleetview-r1251d8be4dcbf50e-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
                Showing <strong className="text-[#0a0a0a] font-extrabold" data-api-unique-id='fleetview-r3e0bcfe4764d4cee-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>{state.totalCars}</strong> exceptional vehicles
              </span>
            </div>
            
            <div className="flex items-center gap-6 min-w-0" data-api-unique-id='fleetview-rd2262404514d80ef-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
              {state.activeFiltersCount > 0 && <div className="flex items-center gap-2 shrink-0" data-api-unique-id='fleetview-rbee7c729b928818d-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
                  <span className="font-body text-xs font-bold tracking-[0.2em] uppercase text-[#d4af37] bg-[#d4af37]/10 px-3 py-1.5 rounded-sm border border-[#d4af37]/20" data-api-unique-id='fleetview-ra72c234f7bfa241f-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
                    {state.activeFiltersCount} Filters Active
                  </span>
                </div>}
              {(state.activeFiltersCount > 0 || state.localForm.pickupLocationId || state.localForm.pickupDate) && <Button variant="link" onClick={handlers.handleClearFilters} className="font-body text-xs font-bold tracking-[0.1em] uppercase text-[#71717a] hover:text-[#0a0a0a] p-0 h-auto flex items-center gap-2 shrink-0 transition-colors" data-api-unique-id='fleetview-rd6f5e09f4048877d-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
                  <X className="size-4 shrink-0" data-api-unique-id='fleetview-r8f18bdabb63a7a32-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' />
                  <span data-api-unique-id='fleetview-r376b139e05559a1f-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>Reset Configuration</span>
                </Button>}
            </div>
          </div>
        </div>
      </section>

      {/* Fleet Grid / Empty State */}
      <section className="w-full bg-[#fafafa] relative overflow-hidden" data-controller-name="Fleet Inventory View" data-api-unique-id='fleetview-r981818d95b28c40a-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
        <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{
        backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E\")"
      }} data-api-unique-id='fleetview-r26c3ef4151df9bfc-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' />
        
        <div className="container mx-auto px-8 py-20 relative z-10" data-api-unique-id='fleetview-r1d2cd5cb2d47c626-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
          {state.loadingCars ? <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" data-api-unique-id='fleetview-ra9918f909e1d5861-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
              {[...Array(6)].map((_, index) => <div key={index} className="h-[500px] bg-white rounded-lg animate-pulse" data-api-unique-id='fleetview-rf6806b7e9ea9de3e-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' data-api-in-loop='1' />)}
            </div> : state.carsList.length === 0 ? <div className="flex flex-col items-center justify-center text-center max-w-2xl mx-auto py-24 gap-8" data-api-unique-id='fleetview-r29647bee70184e0f-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
              <div className="size-32 rounded-full bg-white shadow-[inset_0_0_40px_rgba(0,0,0,0.8)] flex items-center justify-center text-[#2a2a2a]" data-api-unique-id='fleetview-r341f97f48b918a3d-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
                <Car className="size-16" strokeWidth={1} data-api-unique-id='fleetview-r63de6eb4585a2efe-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' />
              </div>
              <div className="flex flex-col gap-4" data-api-unique-id='fleetview-rd1e083f96353900b-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
                <h2 className="font-header text-3xl md:text-4xl font-bold tracking-tight text-[#0a0a0a] truncate w-full px-4" data-api-unique-id='fleetview-r133bd8300acebc39-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
                  No vehicles currently match your exact criteria.
                </h2>
                <p className="font-body text-[#71717a] text-lg leading-relaxed line-clamp-3" data-api-unique-id='fleetview-r8d2ebc212c4987d8-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
                  Availability in key Moroccan locations changes rapidly. Try adjusting your dates, removing specific filters, or exploring different vehicle categories for the ultimate drive.
                </p>
              </div>
              <Button onClick={handlers.handleClearFilters} className="bg-transparent text-[#0a0a0a] border border-[#e5e5e5] font-body font-bold tracking-[0.1em] uppercase rounded-sm px-10 py-6 hover:bg-white transition-all duration-500 whitespace-nowrap mt-4" data-api-unique-id='fleetview-rc3f3d0a9272ccd14-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
                Reset All Filters
              </Button>
            </div> : <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" data-api-unique-id='fleetview-rfcc5dc5cdf2642a2-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
              {state.carsList.map((car, index) => <Card key={car.car_id} className="bg-white border-none rounded-lg p-0 relative overflow-hidden group shadow-[0_24px_48px_-12px_rgba(0,0,0,0.8)] hover:shadow-[0_32px_64px_-16px_rgba(0,0,0,0.95)] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] flex flex-col h-full" data-api-unique-id='fleetview-rde06372f19c71a13-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' data-api-in-loop='1'>
                  {/* Top Area (Visuals) */}
                  <div className="relative w-full h-64 overflow-hidden bg-[#fafafa] shrink-0" data-api-unique-id='fleetview-ra3e46f785c0ab2fd-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' data-api-in-loop='1'>
                    <EditableImg keywords={car.car_primaryImageUrl} propKey={`fleet-img-${car.car_id}`} className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]" data-api-unique-id='fleetview-r578b7210bd1da856-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' data-api-in-loop='1' />
                    <div className="absolute top-4 left-4 bg-white/80 backdrop-blur-md px-3 py-1.5 rounded-sm shadow-sm border border-[#e5e5e5] flex items-center justify-center max-w-[80%]" data-api-unique-id='fleetview-re305c26ed3e664ab-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' data-api-in-loop='1'>
                      <span className="font-body text-[10px] font-bold tracking-[0.2em] uppercase text-[#0a0a0a] truncate" data-api-unique-id='fleetview-r569552b741b234a5-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' data-api-in-loop='1'>
                        {car.category_name}
                      </span>
                    </div>
                  </div>

                  {/* Content Area */}
                  <div className="p-6 md:p-8 flex flex-col flex-1 gap-8" data-api-unique-id='fleetview-r9d8576ff83a49134-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' data-api-in-loop='1'>
                    
                    {/* Middle Area (Identification) */}
                    <div className="flex flex-col gap-2 min-w-0" data-api-unique-id='fleetview-r65563bb9ff08d4ff-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' data-api-in-loop='1'>
                      <h3 className="font-header text-2xl font-bold tracking-tight text-[#0a0a0a] truncate w-full" title={car.car_modelName} data-api-unique-id='fleetview-r4350dd8024f25785-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' data-api-in-loop='1'>
                        {car.car_modelName}
                      </h3>
                      <div className="flex items-center gap-2" data-api-unique-id='fleetview-r102b8643ed9f742e-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' data-api-in-loop='1'>
                        <span className="font-body text-sm font-semibold tracking-wide text-[#71717a] truncate" data-api-unique-id='fleetview-r0ef07539756c684f-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' data-api-in-loop='1'>{car.car_year}</span>
                        <span className="size-1 rounded-full bg-[#2a2a2a] shrink-0" data-api-unique-id='fleetview-rc608bcc0e46dab50-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' data-api-in-loop='1' />
                        <span className="font-body text-sm font-semibold tracking-wide text-[#71717a] truncate" data-api-unique-id='fleetview-rce38835266b4fec6-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' data-api-in-loop='1'>{car.car_color || 'Premium Standard'}</span>
                      </div>
                    </div>

                    {/* Data Readout (The Specs Board) */}
                    <div className="grid grid-cols-2 gap-x-4 gap-y-6" data-api-unique-id='fleetview-rf125184372105c70-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' data-api-in-loop='1'>
                      <div className="flex items-center gap-4 min-w-0" data-api-unique-id='fleetview-rb326c7c1aedc8030-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' data-api-in-loop='1'>
                        <div className="size-10 rounded-full bg-[#fafafa] flex items-center justify-center text-[#d4af37] shrink-0" data-api-unique-id='fleetview-r2cf6c17629fe538c-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' data-api-in-loop='1'>
                          <Gauge className="size-4" data-api-unique-id='fleetview-rf02609c2dcdda226-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' data-api-in-loop='1' />
                        </div>
                        <div className="flex flex-col min-w-0" data-api-unique-id='fleetview-r3f1f054274bb92ce-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' data-api-in-loop='1'>
                          <span className="font-body text-[10px] font-bold tracking-[0.2em] uppercase text-[#666666] truncate" data-api-unique-id='fleetview-rd84e53fe2725a126-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' data-api-in-loop='1'>Trans</span>
                          <span className="font-body text-sm font-bold text-[#0a0a0a] truncate" data-api-unique-id='fleetview-r61e6473e29269a66-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' data-api-in-loop='1'>{state.TRANSMISSION_LABELS[car.car_transmission]}</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-4 min-w-0" data-api-unique-id='fleetview-r7c290b068cd0d87f-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' data-api-in-loop='1'>
                        <div className="size-10 rounded-full bg-[#fafafa] flex items-center justify-center text-[#d4af37] shrink-0" data-api-unique-id='fleetview-r67ab80e5864977ef-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' data-api-in-loop='1'>
                          <Fuel className="size-4" data-api-unique-id='fleetview-rfef2c784065ca24a-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' data-api-in-loop='1' />
                        </div>
                        <div className="flex flex-col min-w-0" data-api-unique-id='fleetview-raef680dc08cdd6b9-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' data-api-in-loop='1'>
                          <span className="font-body text-[10px] font-bold tracking-[0.2em] uppercase text-[#666666] truncate" data-api-unique-id='fleetview-r287d932c641e3ffb-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' data-api-in-loop='1'>Fuel</span>
                          <span className="font-body text-sm font-bold text-[#0a0a0a] truncate" data-api-unique-id='fleetview-r95c85368a40ebf11-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' data-api-in-loop='1'>{state.FUEL_LABELS[car.car_fuelType]}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-4 min-w-0" data-api-unique-id='fleetview-r795d97959142efc8-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' data-api-in-loop='1'>
                        <div className="size-10 rounded-full bg-[#fafafa] flex items-center justify-center text-[#d4af37] shrink-0" data-api-unique-id='fleetview-r309cbacd3440db0a-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' data-api-in-loop='1'>
                          <Users className="size-4" data-api-unique-id='fleetview-r7c5276886bca64e9-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' data-api-in-loop='1' />
                        </div>
                        <div className="flex flex-col min-w-0" data-api-unique-id='fleetview-rdbbccbf128a2357b-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' data-api-in-loop='1'>
                          <span className="font-body text-[10px] font-bold tracking-[0.2em] uppercase text-[#666666] truncate" data-api-unique-id='fleetview-rcbd61d8ba216610b-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' data-api-in-loop='1'>Capacity</span>
                          <span className="font-body text-sm font-bold text-[#0a0a0a] truncate" data-api-unique-id='fleetview-r72a600befae26764-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' data-api-in-loop='1'>{car.car_seats} Seats</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-4 min-w-0" data-api-unique-id='fleetview-rf8aeb59d155ed32d-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' data-api-in-loop='1'>
                        <div className="size-10 rounded-full bg-[#fafafa] flex items-center justify-center text-[#d4af37] shrink-0" data-api-unique-id='fleetview-r676f8853f32d2631-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' data-api-in-loop='1'>
                          <Briefcase className="size-4" data-api-unique-id='fleetview-rbbbe1755c690f0c1-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' data-api-in-loop='1' />
                        </div>
                        <div className="flex flex-col min-w-0" data-api-unique-id='fleetview-r7d0b68ecad7d9ecd-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' data-api-in-loop='1'>
                          <span className="font-body text-[10px] font-bold tracking-[0.2em] uppercase text-[#666666] truncate" data-api-unique-id='fleetview-rff278407701ea9a0-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' data-api-in-loop='1'>Luggage</span>
                          <span className="font-body text-sm font-bold text-[#0a0a0a] truncate" data-api-unique-id='fleetview-r15d9b9d71f4a33a6-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' data-api-in-loop='1'>{car.car_luggage} Bags</span>
                        </div>
                      </div>
                    </div>

                    {/* Bottom Area (Conversion) */}
                    <div className="mt-auto pt-6 border-t border-[#e5e5e5] flex flex-col gap-6" data-api-unique-id='fleetview-r44c8f378d9be7120-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' data-api-in-loop='1'>
                      <div className="flex items-end gap-2 min-w-0" data-api-unique-id='fleetview-r11e7850c2e5625f7-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' data-api-in-loop='1'>
                        <span className="font-body text-3xl font-extrabold text-[#d4af37] shrink-0 leading-none" data-api-unique-id='fleetview-ra476a379bdd014e1-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' data-api-in-loop='1'>€</span>
                        <span className="font-body text-5xl font-extrabold tracking-tight text-[#0a0a0a] truncate leading-none" data-api-unique-id='fleetview-r98e8069cf5e20183-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' data-api-in-loop='1'>{car.car_dailyRate.toFixed(0)}</span>
                        <span className="font-body text-sm font-bold tracking-widest uppercase text-[#666666] shrink-0 mb-1 ml-1" data-api-unique-id='fleetview-rfea1af2f49cba44c-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' data-api-in-loop='1'>/ day</span>
                      </div>
                      
                      <div className="flex flex-col sm:flex-row gap-3 w-full" data-api-unique-id='fleetview-r5d6b24257bba58ae-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' data-api-in-loop='1'>
                        <Button variant="outline" onClick={() => handlers.handleViewDetails(car.car_slug)} className="flex-1 bg-transparent text-[#0a0a0a] border-[#e5e5e5] rounded-sm px-6 py-6 font-body font-bold tracking-[0.1em] uppercase hover:bg-[#fafafa] hover:border-transparent transition-all duration-500 whitespace-nowrap h-14" data-api-unique-id='fleetview-r124c6c8f5cf76a6c-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' data-api-in-loop='1'>
                          View Details
                        </Button>
                        <Button onClick={() => handlers.handleBookNow(car.car_slug)} className="flex-1 bg-[#d4af37] text-[#080808] border-none rounded-sm px-6 py-6 font-body font-bold tracking-[0.1em] uppercase hover:bg-[#b8860b] hover:shadow-[0_0_24px_-4px_#d4af3766] transition-all duration-500 hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap h-14" data-api-unique-id='fleetview-rd13c066a87f12fb0-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' data-api-in-loop='1'>
                          Book Now
                        </Button>
                      </div>
                    </div>

                  </div>
                </Card>)}
            </div>}
        </div>
      </section>

      {/* Pagination Section */}
      {!state.loadingCars && state.totalPages > 1 && <section className="w-full bg-[#fafafa] relative pb-32" data-controller-name="Fleet Pagination Control" data-api-unique-id='fleetview-r0c7bd8090c0549ad-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
          <div className="container mx-auto px-8 py-12 border-t border-[#111111]" data-api-unique-id='fleetview-rf658c24cfcf4fdc8-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
            <Pagination data-api-unique-id='fleetview-r719a88bd4aae9678-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
              <PaginationContent className="gap-2" data-api-unique-id='fleetview-r9dcf8976afa1750a-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
                <PaginationItem data-api-unique-id='fleetview-r61e86964f6a79d6f-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
                  <PaginationPrevious onClick={() => state.page > 1 && handlers.handlePageChange(state.page - 1)} className={`font-body text-xs font-bold uppercase tracking-[0.1em] h-12 px-4 rounded-sm border border-[#e5e5e5] bg-transparent text-[#0a0a0a] hover:bg-[#fafafa] transition-colors ${state.page === 1 ? "pointer-events-none opacity-30" : "cursor-pointer"}`} data-api-unique-id='fleetview-redc071062a7e12e5-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' />
                </PaginationItem>
                
                <div className="hidden sm:flex items-center gap-2" data-api-unique-id='fleetview-r7480e538cda73dda-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
                  {Array.from({
                length: state.totalPages
              }).map((_, index) => {
                const pageNum = index + 1;
                const isActive = state.page === pageNum;
                return <PaginationItem key={index} data-api-unique-id='fleetview-rf947ad4aee75dd9b-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' data-api-in-loop='1'>
                        <PaginationLink isActive={isActive} onClick={() => handlers.handlePageChange(pageNum)} className={`font-body text-sm font-bold h-12 w-12 rounded-sm border transition-all duration-300 ${isActive ? 'bg-[#d4af37] text-[#080808] border-[#d4af37] hover:bg-[#b8860b]' : 'bg-transparent text-[#71717a] border-[#e5e5e5] hover:bg-[#fafafa] hover:text-[#0a0a0a]'} cursor-pointer flex items-center justify-center`} data-api-unique-id='fleetview-r30745d48347c5e93-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' data-api-in-loop='1'>
                          {pageNum}
                        </PaginationLink>
                      </PaginationItem>;
              })}
                </div>

                <PaginationItem data-api-unique-id='fleetview-ra1a98655bcff4deb-s895229698' data-api-unique-page-name='src/frontend/components/FleetView'>
                  <PaginationNext onClick={() => state.page < state.totalPages && handlers.handlePageChange(state.page + 1)} className={`font-body text-xs font-bold uppercase tracking-[0.1em] h-12 px-4 rounded-sm border border-[#e5e5e5] bg-transparent text-[#0a0a0a] hover:bg-[#fafafa] transition-colors ${state.page === state.totalPages ? "pointer-events-none opacity-30" : "cursor-pointer"}`} data-api-unique-id='fleetview-r5333b7d004599649-s895229698' data-api-unique-page-name='src/frontend/components/FleetView' />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          </div>
        </section>}

    </main>;
};