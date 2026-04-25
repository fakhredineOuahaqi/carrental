'use client';

import React from 'react';
import { format } from "date-fns";
import type { TransmissionType, FuelType, ArticleCategory } from '@/frontend/actions/Home';
import type { HomeState, HomeHandlers } from '@/frontend/hooks/useHome';
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import EditableImg from "@/@base/EditableImg";
import { MapPin, Calendar as CalendarIcon, Search, Users, Car, Map, Clock, Navigation, ShieldCheck, RefreshCcw, PlayCircle, Eye, Shield, PhoneCall, Award, Plane, Star, User, ChevronLeft, ChevronRight, ArrowRight, Settings, Zap, Gauge } from 'lucide-react';
const TRANSMISSION_LABELS: Record<TransmissionType, string> = {
  MANUAL: 'Manual',
  AUTOMATIC: 'Automatic'
};
const FUEL_LABELS: Record<FuelType, string> = {
  PETROL: 'Petrol',
  DIESEL: 'Diesel',
  HYBRID: 'Hybrid',
  ELECTRIC: 'Electric'
};
const ARTICLE_CATEGORY_LABELS: Record<ArticleCategory, string> = {
  DRIVING_GUIDE: 'Driving Guide',
  AIRPORT_RENTAL: 'Airport Rental',
  ROAD_TRIP: 'Road Trip',
  TRAVEL_TIPS: 'Travel Tips',
  BUSINESS_TRAVEL: 'Business Travel'
};

// Common class utility strings for design tokens
const tokenClasses = {
  primaryBtn: "bg-[#d4af37] text-[#080808] border-none rounded-[2px] px-8 py-4 hover:bg-[#b8860b] hover:shadow-[0_0_24px_-4px_#d4af3766] hover:scale-[1.02] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] font-body font-bold tracking-[0.1em] uppercase whitespace-nowrap focus-visible:ring-[#d4af37]",
  ghostBtn: "bg-transparent text-[#f5f5f5] border border-[#2a2a2a] rounded-[2px] px-8 py-4 hover:bg-[#1a1a1a] hover:border-transparent transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] font-body font-bold tracking-[0.1em] uppercase whitespace-nowrap focus-visible:ring-[#d4af37]",
  secondaryBtn: "bg-[#1a1a1a] text-[#e0e0e0] border border-[#2a2a2a] rounded-[2px] px-8 py-4 hover:bg-[#222222] hover:border-[#888888]/30 transition-all duration-500 font-body font-bold tracking-[0.1em] uppercase whitespace-nowrap",
  cardSurface: "bg-[#111111] border-none rounded-[8px] shadow-[0_24px_48px_-12px_#00000099]",
  cardHover: "hover:shadow-[0_32px_64px_-16px_#000000cc] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:brightness-110",
  inputBase: "bg-[#161616] border border-[#2a2a2a] rounded-[2px] px-5 py-4 text-[#f5f5f5] placeholder:text-[#888888] font-body text-base h-[56px] transition-all duration-300 focus-visible:ring-2 focus-visible:ring-[#d4af37] focus-visible:border-transparent hover:border-[#888888]/50",
  eyebrow: "font-body text-xs font-semibold tracking-[0.2em] uppercase text-[#888888]"
};
interface Props {
  state: HomeState;
  handlers: HomeHandlers;
}
export const HomeView = ({
  state,
  handlers
}: Props) => {
  if (state.loading) {
    return <div className="w-full min-h-screen bg-[#080808] flex items-center justify-center" data-api-unique-id="homeview-r1c50f3df474076c2-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
        <div className="flex flex-col items-center space-y-4" data-api-unique-id="homeview-r20784006de510e69-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
          <Car className="size-8 text-[#d4af37] animate-pulse" data-api-unique-id="homeview-rceaf5b6fe429c0f5-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" />
          <p className="font-body text-[#f5f5f5] tracking-widest uppercase text-sm" data-api-unique-id="homeview-r4f95f528393df61b-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">Loading premium experience...</p>
        </div>
      </div>;
  }
  return <main className="w-full bg-[#080808] text-[#f5f5f5] selection:bg-[#d4af37] selection:text-[#080808]" data-api-unique-id="homeview-r1a21ea70c29f547e-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
      
      {/* Section 1: Cinematic Hero & Dashboard Booking */}
      <section className="w-full relative min-h-screen flex items-center justify-center overflow-hidden" data-controller-name="Hero Section with Booking Dashboard" data-api-unique-id="homeview-r01c95e1398b60e95-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
        {/* Cinematic Background */}
        <div className="absolute inset-0 z-0" data-api-unique-id="homeview-r1dd8be2736aeb6a5-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
          <EditableImg propKey="hero-bg" keywords="midnight luxury car morocco desert landscape" needLargeImage={true} description="A sleek, top-tier luxury sedan parked in a majestic midnight Moroccan desert landscape with a starry sky. Cinematic lighting, deep charcoal tones, highly professional photography." className="w-full h-full object-cover" data-api-unique-id="homeview-rf651e7f212bcf93c-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#080808]/70 via-[#080808]/40 to-[#080808] pointer-events-none" data-api-unique-id="homeview-rb6fd0fbc1824049e-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" />
          <div className="absolute inset-0 shadow-[inset_0_0_200px_rgba(8,8,8,1)] pointer-events-none" data-api-unique-id="homeview-rd0a5b838e239251b-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" />
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{
          backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E\")"
        }} data-api-unique-id="homeview-r6dee97636a86bde4-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" />
        </div>

        <div className="container mx-auto px-8 py-24 relative z-10 flex flex-col items-center justify-start mt-20 lg:mt-0 h-full" data-api-unique-id="homeview-ra233dac3176aa9f1-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
          {/* Hero Content Block */}
          <div className="text-center flex flex-col items-center space-y-6 w-full mt-12 lg:mt-24" data-api-unique-id="homeview-ra5432de9951c39f7-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
            <div className="flex items-center space-x-4" data-api-unique-id="homeview-r46d6e7473f34c1b4-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
              <div className="h-[1px] w-8 bg-[#f5f5f5]/30" data-api-unique-id="homeview-re187d3532d5237d1-s709950756" data-api-unique-page-name="src/frontend/components/HomeView"></div>
              <span className={`text-[#d4af37] ${tokenClasses.eyebrow}`} data-api-unique-id="homeview-refee55d4ddbe1604-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">PREMIUM MOROCCAN RENTALS</span>
              <div className="h-[1px] w-8 bg-[#f5f5f5]/30" data-api-unique-id="homeview-r867da1e21ed04d1c-s709950756" data-api-unique-page-name="src/frontend/components/HomeView"></div>
            </div>
            <h1 className="font-display text-5xl lg:text-7xl font-extrabold tracking-tight uppercase text-transparent bg-clip-text bg-gradient-to-b from-[#f5f5f5] to-[#888888] drop-shadow-[0_4px_12px_rgba(0,0,0,0.6)] leading-tight text-center" data-api-unique-id="homeview-rfa0015c4d4a002ef-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
              Drive the<br className="hidden md:block" data-api-unique-id="homeview-r0c6217b71861a1ce-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" /> Midnight Horizon.
            </h1>
            <p className="font-body text-[#e0e0e0] text-lg lg:text-xl leading-relaxed w-full md:w-[600px] text-center drop-shadow-md" data-api-unique-id="homeview-rab8351f4fb25bc6b-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
              Experience Morocco in absolute luxury. Seamless airport pickups, elite fleet, and uncompromised cinematic journeys.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-6" data-api-unique-id="homeview-rc1a0172df8440403-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
              <button onClick={() => window.scrollTo({
              top: document.getElementById('booking-dashboard')?.offsetTop,
              behavior: 'smooth'
            })} className={tokenClasses.primaryBtn} data-api-unique-id="homeview-rebe61ff5e2416b83-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
                Book a Rental
              </button>
              <button onClick={handlers.handleExploreFleet} className={tokenClasses.ghostBtn} data-api-unique-id="homeview-r56d3ce4e41d061d2-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
                Explore Fleet
              </button>
            </div>
          </div>

          {/* Hero Booking Card (Dashboard) */}
          <div id="booking-dashboard" className="w-full mt-auto pt-32 pb-8" data-api-unique-id="homeview-r291148bbb59b9aab-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
            <div className="w-full rounded-[8px] bg-[#0a0a0a99] backdrop-blur-[16px] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.8),inset_0_1px_0_0_rgba(255,255,255,0.1),inset_1px_0_0_0_rgba(255,255,255,0.05)] p-6 md:p-8" data-api-unique-id="homeview-r391afb4c20c6a33d-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
              
              <div className="flex items-center space-x-3 mb-6" data-api-unique-id="homeview-r71b764a30286365b-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
                <Switch id="one-way-toggle" checked={state.isOneWay} onCheckedChange={handlers.setIsOneWay} className="data-[state=checked]:bg-[#d4af37] data-[state=unchecked]:bg-[#2a2a2a]" data-api-unique-id="homeview-rf0252e73446815c4-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" />
                <Label htmlFor="one-way-toggle" className="font-body text-sm font-semibold tracking-wider text-[#e0e0e0] uppercase cursor-pointer" data-api-unique-id="homeview-rfeccf50c46aec657-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
                  One-way rental
                </Label>
              </div>

              <div className="flex flex-col lg:flex-row gap-4 items-end w-full" data-api-unique-id="homeview-r50507db32af53c25-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
                {/* Col 1: Pickup Location */}
                <div className="flex-1 min-w-0 w-full flex flex-col space-y-2" data-api-unique-id="homeview-r9d2200691dbcf055-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
                  <Label className={tokenClasses.eyebrow} data-api-unique-id="homeview-r427f64d34ef79a23-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">Pickup Location</Label>
                  <Select value={state.pickupLocationId} onValueChange={handlers.setPickupLocationId} data-api-unique-id="homeview-r2600c9ce6241c05e-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
                    <SelectTrigger className={tokenClasses.inputBase} data-api-unique-id="homeview-ra075c139a079c984-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
                      <MapPin className="size-4 mr-2 text-[#888888] flex-shrink-0" data-api-unique-id="homeview-rb47bc83952a29888-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" />
                      <SelectValue placeholder="Select Location" data-api-unique-id="homeview-rc2a56dd6b4d1f57f-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" />
                    </SelectTrigger>
                    <SelectContent className="bg-[#141414] border-[#2a2a2a] text-[#f5f5f5] font-body rounded-[2px]" data-api-unique-id="homeview-rf4d25e45bc366a46-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
                      {state.locations.map((loc, index) => <SelectItem key={loc.location_id} value={loc.location_id} className="focus:bg-[#1a1a1a] focus:text-[#d4af37] py-3 cursor-pointer" data-api-unique-id="homeview-r38754c3f3c6dfd4a-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1">
                          <span className="truncate pr-4" data-api-unique-id="homeview-r74d4b502f06cb068-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1">{loc.location_name}</span>
                          {loc.location_isAirport && <Plane className="inline-block size-3 ml-2 text-[#888888]" data-api-unique-id="homeview-r963f52b8e7c29990-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1" />}
                        </SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>

                {/* Col 2: Dropoff Location (Conditional) */}
                {state.isOneWay && <div className="flex-1 min-w-0 w-full flex flex-col space-y-2" data-api-unique-id="homeview-ra4313e8335a89ce3-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
                    <Label className={tokenClasses.eyebrow} data-api-unique-id="homeview-r61a72d5f78b4d370-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">Dropoff Location</Label>
                    <Select value={state.dropoffLocationId} onValueChange={handlers.setDropoffLocationId} data-api-unique-id="homeview-r63e57a6d8484ad2f-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
                      <SelectTrigger className={tokenClasses.inputBase} data-api-unique-id="homeview-r04aa7f7de75da116-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
                        <MapPin className="size-4 mr-2 text-[#888888] flex-shrink-0" data-api-unique-id="homeview-r2c75e225d34ebc3f-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" />
                        <SelectValue placeholder="Select Location" data-api-unique-id="homeview-ra92ce131ba17f12c-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" />
                      </SelectTrigger>
                      <SelectContent className="bg-[#141414] border-[#2a2a2a] text-[#f5f5f5] font-body rounded-[2px]" data-api-unique-id="homeview-r25f1b7cfa276c004-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
                        {state.locations.map((loc, index) => <SelectItem key={loc.location_id} value={loc.location_id} className="focus:bg-[#1a1a1a] focus:text-[#d4af37] py-3 cursor-pointer" data-api-unique-id="homeview-r7897a1862e884ba1-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1">
                            <span className="truncate pr-4" data-api-unique-id="homeview-reb67dc99c8a3b7ee-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1">{loc.location_name}</span>
                            {loc.location_isAirport && <Plane className="inline-block size-3 ml-2 text-[#888888]" data-api-unique-id="homeview-re9faf3d181ca2e24-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1" />}
                          </SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>}

                {/* Col 3: Pickup Date */}
                <div className="flex-1 min-w-0 w-full flex flex-col space-y-2" data-api-unique-id="homeview-rb2f711361eeaf222-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
                  <Label className={tokenClasses.eyebrow} data-api-unique-id="homeview-r9745612d6c432b9c-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">Pickup Date</Label>
                  <Popover data-api-unique-id="homeview-rae68e87085ae1c04-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
                    <PopoverTrigger asChild data-api-unique-id="homeview-r9ea991352506c1e4-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
                      <Button variant="outline" className={`${tokenClasses.inputBase} w-full justify-start text-left font-body hover:bg-transparent hover:text-[#f5f5f5]`} data-api-unique-id="homeview-r3d19f849f2809dc7-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
                        <CalendarIcon className="size-4 mr-2 text-[#888888] flex-shrink-0" data-api-unique-id="homeview-r1659180e0cb286da-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" />
                        <span className="truncate" data-api-unique-id="homeview-r81bfb7fcc669fa2a-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">{state.pickupDate ? format(state.pickupDate, 'MMM dd, yyyy') : 'Pick a date'}</span>
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0 bg-[#141414] border-[#2a2a2a] text-[#f5f5f5]" align="start" data-api-unique-id="homeview-rc09b5cabda135635-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
                      <Calendar mode="single" selected={state.pickupDate} onSelect={handlers.setPickupDate} disabled={date => date < new Date()} className="font-body pointer-events-auto" data-api-unique-id="homeview-r3908abfdb8ea97e0-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" />
                    </PopoverContent>
                  </Popover>
                </div>

                {/* Col 4: Return Date */}
                <div className="flex-1 min-w-0 w-full flex flex-col space-y-2" data-api-unique-id="homeview-rb1081ea36783e8d6-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
                  <Label className={tokenClasses.eyebrow} data-api-unique-id="homeview-r817ba31d27eace2f-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">Return Date</Label>
                  <Popover data-api-unique-id="homeview-r6929a9656015afad-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
                    <PopoverTrigger asChild data-api-unique-id="homeview-rad0bec445ec7c345-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
                      <Button variant="outline" className={`${tokenClasses.inputBase} w-full justify-start text-left font-body hover:bg-transparent hover:text-[#f5f5f5]`} data-api-unique-id="homeview-r1e16a45bebfaed96-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
                        <CalendarIcon className="size-4 mr-2 text-[#888888] flex-shrink-0" data-api-unique-id="homeview-rdbd47926d85e149a-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" />
                        <span className="truncate" data-api-unique-id="homeview-r184c5bf880cb7371-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">{state.returnDate ? format(state.returnDate, 'MMM dd, yyyy') : 'Pick a date'}</span>
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0 bg-[#141414] border-[#2a2a2a] text-[#f5f5f5]" align="start" data-api-unique-id="homeview-rcc9d9b6b11b8cc7e-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
                      <Calendar mode="single" selected={state.returnDate} onSelect={handlers.setReturnDate} disabled={date => state.pickupDate ? date <= state.pickupDate : date < new Date()} className="font-body pointer-events-auto" data-api-unique-id="homeview-r06195fcfa5e9c399-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" />
                    </PopoverContent>
                  </Popover>
                </div>

                {/* Col 5: Search Button */}
                <div className="flex-shrink-0 w-full lg:w-auto flex flex-col justify-end" data-api-unique-id="homeview-r4010cec579be2497-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
                  <button onClick={handlers.handleSearchSubmit} className={`${tokenClasses.primaryBtn} w-full h-[56px] flex items-center justify-center px-10`} data-api-unique-id="homeview-r8b000ed87cd30a2f-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
                    <Search className="size-5 mr-2" data-api-unique-id="homeview-rce729cd58fc7f3aa-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" />
                    <span data-api-unique-id="homeview-r26b88ed80bff596f-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">Search</span>
                  </button>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Trust Metrics Strip */}
      <section className="w-full bg-[#1a1a1a] relative overflow-hidden" data-controller-name="Trust Metrics and Key Statistics" data-api-unique-id="homeview-r643a988ea1cd9d90-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
        <div className="container mx-auto px-8 py-16" data-api-unique-id="homeview-rb6d23dc340c14fa8-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-12 gap-x-8" data-api-unique-id="homeview-r6a4804974baf211b-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
            <div className="flex flex-col items-center justify-center text-center space-y-4 lg:border-r border-[#2a2a2a]" data-api-unique-id="homeview-r4d616b390162fa99-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
              <Users className="size-6 text-[#d4af37]" data-api-unique-id="homeview-r71706442f2f47890-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" />
              <div className="font-body text-4xl font-bold tracking-tight text-[#f5f5f5]" data-api-unique-id="homeview-rfe730f9da65b2f85-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">{state.metrics?.metrics_clients || '0'}</div>
              <div className={tokenClasses.eyebrow} data-api-unique-id="homeview-r0127b52af7ac5b0d-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">Clients Served</div>
            </div>
            <div className="flex flex-col items-center justify-center text-center space-y-4 lg:border-r border-[#2a2a2a]" data-api-unique-id="homeview-r7b26e721b1193c0a-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
              <Car className="size-6 text-[#d4af37]" data-api-unique-id="homeview-r0c7fc1fd075c3868-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" />
              <div className="font-body text-4xl font-bold tracking-tight text-[#f5f5f5]" data-api-unique-id="homeview-red57c7678857e7db-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">{state.metrics?.metrics_cars || '0'}</div>
              <div className={tokenClasses.eyebrow} data-api-unique-id="homeview-rbb5e41292b273363-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">Premium Cars</div>
            </div>
            <div className="flex flex-col items-center justify-center text-center space-y-4 lg:border-r border-[#2a2a2a]" data-api-unique-id="homeview-r3b0663d8683d4af1-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
              <Map className="size-6 text-[#d4af37]" data-api-unique-id="homeview-r6557e62aa34eaed6-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" />
              <div className="font-body text-4xl font-bold tracking-tight text-[#f5f5f5]" data-api-unique-id="homeview-rb398fb00089044b6-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">{state.metrics?.metrics_locations || '0'}</div>
              <div className={tokenClasses.eyebrow} data-api-unique-id="homeview-r5cf21be9270559ca-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">Pickup Points</div>
            </div>
            <div className="flex flex-col items-center justify-center text-center space-y-4" data-api-unique-id="homeview-r8f95b919fe4fd5de-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
              <Clock className="size-6 text-[#d4af37]" data-api-unique-id="homeview-r451cb49027345c3b-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" />
              <div className="font-body text-4xl font-bold tracking-tight text-[#f5f5f5]" data-api-unique-id="homeview-r23ed85b7e8361f22-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">24/7</div>
              <div className={tokenClasses.eyebrow} data-api-unique-id="homeview-r3c4a308772e3a664-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">Elite Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: The Moroccan Experience */}
      <section className="w-full bg-[#080808] relative overflow-hidden" data-controller-name="About Moroccan Rental Experience" data-api-unique-id="homeview-r34b6b3aa4a42bc3a-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
        <div className="container mx-auto px-8 py-24" data-api-unique-id="homeview-ra93e7b403eb6c05f-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center" data-api-unique-id="homeview-r53c0e23bd20bcdff-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
            
            {/* Left: Visual Plate */}
            <div className="relative w-full aspect-[3/4] lg:h-[700px] flex items-center justify-center" data-api-unique-id="homeview-r98a54b8a836e082c-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
              <div className="absolute left-0 top-0 w-[80%] h-[90%] rounded-[4px] overflow-hidden shadow-[0_32px_64px_-16px_rgba(0,0,0,0.9)]" data-api-unique-id="homeview-r60b034e188c4ef1b-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
                <EditableImg propKey="about-primary" keywords="luxury car front view dark" className="w-full h-full object-cover" data-api-unique-id="homeview-r77a40081112ee9a2-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" />
              </div>
              <div className="absolute right-0 bottom-0 w-[55%] aspect-square rounded-[4px] overflow-hidden shadow-[0_24px_48px_-12px_rgba(0,0,0,0.9)] border border-white/5 backdrop-blur-sm z-10" data-api-unique-id="homeview-r96ab075b54f6c688-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
                <EditableImg propKey="about-secondary" keywords="morocco desert sand close up" className="w-full h-full object-cover" data-api-unique-id="homeview-r4563d111fedcf3af-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" />
              </div>
            </div>

            {/* Right: Content Block */}
            <div className="flex flex-col space-y-12" data-api-unique-id="homeview-rd5150b8d75c08986-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
              <div className="space-y-4" data-api-unique-id="homeview-rc98f84e1fd88385e-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
                <span className={tokenClasses.eyebrow} data-api-unique-id="homeview-rf6e0d74ac8fcd046-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">THE EXPERIENCE</span>
                <h2 className="font-header text-4xl lg:text-5xl font-bold tracking-tight uppercase leading-tight text-[#f5f5f5]" data-api-unique-id="homeview-r4cdeb465ea0a8735-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
                  Absolute Luxury,<br data-api-unique-id="homeview-r1ab61f11a19acf85-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" />
                  <span className="text-[#888888]" data-api-unique-id="homeview-r80b9738fd62d590a-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">Without Compromise.</span>
                </h2>
              </div>

              <div className="flex flex-col space-y-8" data-api-unique-id="homeview-r25e7366a6fc21296-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
                <div className="flex items-start space-x-6" data-api-unique-id="homeview-r121d163727c8f85a-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
                  <div className="size-14 rounded-full bg-[#1a1a1a]/80 flex items-center justify-center text-[#d4af37] flex-shrink-0 backdrop-blur-md shadow-[0_8px_16px_-4px_rgba(0,0,0,0.5)]" data-api-unique-id="homeview-rffc870fda4a4813d-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
                    <Navigation className="size-6" data-api-unique-id="homeview-r96a68b0aa9c40374-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" />
                  </div>
                  <div className="space-y-2 pt-1 flex-1 min-w-0" data-api-unique-id="homeview-r545653fdc700f79b-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
                    <h3 className="font-header text-xl font-bold text-[#f5f5f5] truncate" data-api-unique-id="homeview-rbfe0e57a923d1ceb-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">Local Morocco Positioning</h3>
                    <p className="font-body text-[#888888] leading-relaxed line-clamp-2" data-api-unique-id="homeview-r0a29ea5671858ca5-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">Deep expertise in navigating Moroccan landscapes, ensuring your journey is seamless from arrival.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-6" data-api-unique-id="homeview-r4867bb7ff72b409b-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
                  <div className="size-14 rounded-full bg-[#1a1a1a]/80 flex items-center justify-center text-[#d4af37] flex-shrink-0 backdrop-blur-md shadow-[0_8px_16px_-4px_rgba(0,0,0,0.5)]" data-api-unique-id="homeview-r312ef6b526e8f7e4-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
                    <ShieldCheck className="size-6" data-api-unique-id="homeview-rb63b961256fd4878-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" />
                  </div>
                  <div className="space-y-2 pt-1 flex-1 min-w-0" data-api-unique-id="homeview-r55126b6bd618290b-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
                    <h3 className="font-header text-xl font-bold text-[#f5f5f5] truncate" data-api-unique-id="homeview-r94a38bc5dfc6e624-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">Premium Vehicle Care</h3>
                    <p className="font-body text-[#888888] leading-relaxed line-clamp-2" data-api-unique-id="homeview-r68dd5cf8c96c2ca6-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">Impeccably maintained fleet, rigorously inspected for your safety and ultimate driving pleasure.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-6" data-api-unique-id="homeview-re9096055a68a4c86-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
                  <div className="size-14 rounded-full bg-[#1a1a1a]/80 flex items-center justify-center text-[#d4af37] flex-shrink-0 backdrop-blur-md shadow-[0_8px_16px_-4px_rgba(0,0,0,0.5)]" data-api-unique-id="homeview-rc8825a646bf0c597-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
                    <RefreshCcw className="size-6" data-api-unique-id="homeview-r3ca05a879d2971f4-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" />
                  </div>
                  <div className="space-y-2 pt-1 flex-1 min-w-0" data-api-unique-id="homeview-r28774b650a82db91-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
                    <h3 className="font-header text-xl font-bold text-[#f5f5f5] truncate" data-api-unique-id="homeview-r32f6102ecb0ead28-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">Flexible Pickup & Return</h3>
                    <p className="font-body text-[#888888] leading-relaxed line-clamp-2" data-api-unique-id="homeview-r88f1876e8914affb-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">Designed entirely around your exclusive itinerary with 24/7 concierge delivery options.</p>
                  </div>
                </div>
              </div>

              <div data-api-unique-id="homeview-r69711944ade9fdbd-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
                <button onClick={handlers.handleExploreFleet} className={tokenClasses.primaryBtn} data-api-unique-id="homeview-rcd5901485f56571e-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
                  Discover More
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Section 4: Elite Services Showcase */}
      <section className="w-full bg-[#080808] relative overflow-hidden" data-controller-name="Elite Services Showcase Offerings" data-api-unique-id="homeview-r59fd224328ceeadf-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
        <div className="absolute inset-0 bg-gradient-to-b from-[#080808] via-[#0f0f0f] to-[#080808] pointer-events-none" data-api-unique-id="homeview-rfb25604533dda05d-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" />
        <div className="container mx-auto px-8 py-24 relative z-10" data-api-unique-id="homeview-r90bcd854598d3a7d-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
          
          <div className="text-center space-y-4 mb-16 flex flex-col items-center" data-api-unique-id="homeview-r0774d88bae284a28-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
            <span className={tokenClasses.eyebrow} data-api-unique-id="homeview-rff2cf9544d114bc8-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">SERVICES</span>
            <h2 className="font-header text-4xl lg:text-5xl font-bold tracking-tight uppercase text-[#f5f5f5]" data-api-unique-id="homeview-r47b93e7f58c29cad-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
              Elite Services Showcase
            </h2>
          </div>

          {state.services.length === 0 ? <div className="text-center py-20 bg-[#111111] rounded-[8px]" data-api-unique-id="homeview-r686a5ae6da5307cf-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
              <p className="font-body text-[#888888]" data-api-unique-id="homeview-r2b237e68d51c83ba-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">Curating our premium service portfolio...</p>
            </div> : <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" data-api-unique-id="homeview-r661de1f30db45a02-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
              {state.services.map((svc, index) => <article key={svc.service_id} className={`${tokenClasses.cardSurface} ${tokenClasses.cardHover} p-8 flex flex-col h-full group`} data-api-unique-id="homeview-r5c0fa66a2a316527-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1">
                  <div className="size-16 mb-8 text-[#d4af37] relative rounded-full bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] flex items-center justify-center shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] border border-[#2a2a2a]/50" data-api-unique-id="homeview-r2b54998277507afd-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1">
                    {svc.service_iconUrl ? <div className="w-8 h-8 rounded-full overflow-hidden" data-api-unique-id="homeview-r8938ec0447add268-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1">
                          <EditableImg propKey={`service-icon-${svc.service_id}`} keywords={svc.service_iconUrl} className="w-full h-full object-cover" data-api-unique-id="homeview-r51b03aecf7f6f89e-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1" />
                       </div> : <Award className="size-7" data-api-unique-id="homeview-rb9cf8d23522d5cde-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1" />}
                  </div>
                  <h3 className="font-header text-2xl font-bold text-[#f5f5f5] mb-4 truncate" data-api-unique-id="homeview-r8fe088a4595a5ac6-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1">{svc.service_title}</h3>
                  <p className="font-body text-[#888888] leading-relaxed line-clamp-3 mb-8 flex-1" data-api-unique-id="homeview-r972feae9c1123e90-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1">
                    {svc.service_description}
                  </p>
                  
                  {svc.service_benefits?.items && svc.service_benefits.items.length > 0 && <ul className="space-y-3 mt-auto pt-6 border-t border-[#2a2a2a] opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-100" data-api-unique-id="homeview-r29e4488ae6c8fa7c-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1">
                      {svc.service_benefits.items.slice(0, 2).map((benefit, index1) => <li key={index1} className="flex items-start text-[#e0e0e0] font-body text-sm" data-api-unique-id="homeview-ra7bfb845da02b31a-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37] mt-1.5 mr-3 flex-shrink-0" data-api-unique-id="homeview-radc056d338864cb9-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1" />
                          <span className="line-clamp-1 break-words" data-api-unique-id="homeview-r915424c1b1d78e27-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1" data-api-bind-info={`svc.service_benefits.items-${index1}-$item`} data-api-map-var-name='benefit'>{benefit}</span>
                        </li>)}
                    </ul>}
                </article>)}
            </div>}
        </div>
      </section>

      {/* Section 5: Featured Fleet */}
      <section className="w-full bg-[#080808] relative overflow-hidden" data-controller-name="Featured Vehicle Fleet Catalog" data-api-unique-id="homeview-r4fd0d79bb8da3fa5-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
        <div className="container mx-auto px-8 py-24" data-api-unique-id="homeview-r7596a7a1d3e140a3-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
          
          <div className="text-center space-y-4 mb-12 flex flex-col items-center" data-api-unique-id="homeview-r1f035ed890d7170f-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
            <span className={tokenClasses.eyebrow} data-api-unique-id="homeview-rdc6298e6f5b5f6d8-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">THE SHOWROOM</span>
            <h2 className="font-header text-4xl lg:text-5xl font-bold tracking-tight uppercase text-[#f5f5f5]" data-api-unique-id="homeview-r2d9e40cadd19afb2-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
              Featured Fleet
            </h2>
          </div>

          <div className="flex flex-wrap justify-center gap-4 mb-16" data-api-unique-id="homeview-r4ae46beb9288601c-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
            <button className={state.selectedCategoryId === 'all' ? tokenClasses.primaryBtn : tokenClasses.secondaryBtn} onClick={() => handlers.setSelectedCategoryId('all')} data-api-unique-id="homeview-r126f72c167a8c001-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
              All Models
            </button>
            {state.categories.map((cat, index) => <button key={cat.category_id} className={state.selectedCategoryId === cat.category_id ? tokenClasses.primaryBtn : tokenClasses.secondaryBtn} onClick={() => handlers.setSelectedCategoryId(cat.category_id)} data-api-unique-id="homeview-r519954592af13486-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1">
                <span className="truncate max-w-[150px]" data-api-unique-id="homeview-rbb3e8e8f8e8d27df-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1">{cat.category_name}</span>
              </button>)}
          </div>

          {state.filteredCars.length === 0 ? <div className="text-center py-24 bg-[#111111] rounded-[8px] flex flex-col items-center justify-center space-y-4" data-api-unique-id="homeview-rf8e922c8932d050a-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
              <Car className="size-12 text-[#2a2a2a]" data-api-unique-id="homeview-rd2cb8045c2db5eb4-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" />
              <p className="font-body text-[#888888] uppercase tracking-widest text-sm" data-api-unique-id="homeview-r5fdebcf3c04f72cb-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">No vehicles match the selected tier.</p>
            </div> : <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" data-api-unique-id="homeview-rc5360a8cbc0a67e0-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
              {state.filteredCars.map((car, index) => <article key={car.car_id} className={`${tokenClasses.cardSurface} ${tokenClasses.cardHover} flex flex-col overflow-hidden group border border-transparent hover:border-white/5`} data-api-unique-id="homeview-r4fe7ff7883f5eec4-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1">
                  
                  {/* Vehicle Image Container */}
                  <div className="relative h-64 w-full bg-gradient-to-b from-[#1a1a1a] to-[#111111] flex items-center justify-center p-6 overflow-hidden" data-api-unique-id="homeview-r1848fa4e93df5ad3-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1">
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" data-api-unique-id="homeview-r90edc1e302632efc-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1" />
                    <EditableImg propKey={`car-${car.car_id}`} keywords={car.car_primaryImageUrl} className="w-full h-full object-contain drop-shadow-[0_20px_20px_rgba(0,0,0,0.8)] group-hover:scale-[1.08] group-hover:-translate-y-2 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]" data-api-unique-id="homeview-r5cf0022603cd60f3-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1" />
                  </div>
                  
                  <div className="p-8 flex flex-col flex-1 bg-[#111111] relative z-10 border-t border-[#1a1a1a]" data-api-unique-id="homeview-r95a27209b505178e-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1">
                    <div className="flex justify-between items-start mb-6" data-api-unique-id="homeview-r19f51c7c4cbc513f-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1">
                      <div className="flex-1 min-w-0 pr-4" data-api-unique-id="homeview-r6eb1341cc96084f0-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1">
                        <h3 className="font-header text-2xl font-bold text-[#f5f5f5] truncate tracking-tight" data-api-unique-id="homeview-r72d19d805c3f74ec-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1">{car.car_modelName}</h3>
                        <p className={tokenClasses.eyebrow} data-api-unique-id="homeview-r4ce246abb7b9e93b-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1">{car.category_name}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4 mb-8" data-api-unique-id="homeview-rb3752f8512336fcb-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1">
                      <div className="flex flex-col items-center justify-center space-y-2 p-3 bg-[#161616] rounded-[2px] border border-[#2a2a2a]" data-api-unique-id="homeview-r2e065ea5e97aca52-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1">
                        <Settings className="size-4 text-[#888888]" data-api-unique-id="homeview-r9228e365d0855290-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1" />
                        <span className="font-body text-[10px] uppercase tracking-wider text-[#e0e0e0] truncate w-full text-center" data-api-unique-id="homeview-r182c985d8fc14185-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1">{TRANSMISSION_LABELS[car.car_transmission]}</span>
                      </div>
                      <div className="flex flex-col items-center justify-center space-y-2 p-3 bg-[#161616] rounded-[2px] border border-[#2a2a2a]" data-api-unique-id="homeview-rd82a614c7a430728-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1">
                        <Zap className="size-4 text-[#888888]" data-api-unique-id="homeview-r947f49a309aeb6e5-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1" />
                        <span className="font-body text-[10px] uppercase tracking-wider text-[#e0e0e0] truncate w-full text-center" data-api-unique-id="homeview-re01fe838aff33c0c-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1">{FUEL_LABELS[car.car_fuelType]}</span>
                      </div>
                      <div className="flex flex-col items-center justify-center space-y-2 p-3 bg-[#161616] rounded-[2px] border border-[#2a2a2a]" data-api-unique-id="homeview-r92d580358e65c2e1-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1">
                        <Users className="size-4 text-[#888888]" data-api-unique-id="homeview-rb9f66493e288f406-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1" />
                        <span className="font-body text-[10px] uppercase tracking-wider text-[#e0e0e0] truncate w-full text-center" data-api-unique-id="homeview-r4605e2accbab27d4-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1">{car.car_seats} SEATS</span>
                      </div>
                    </div>

                    <div className="mt-auto flex items-end justify-between pt-6 border-t border-[#2a2a2a]" data-api-unique-id="homeview-rd2383dafa956185d-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1">
                      <div className="flex flex-col" data-api-unique-id="homeview-r9df62773146710ce-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1">
                        <span className="font-body text-xs text-[#888888] uppercase tracking-widest mb-1" data-api-unique-id="homeview-r92c2c8ad126dce67-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1">Daily Rate</span>
                        <div className="flex items-baseline space-x-1" data-api-unique-id="homeview-r425e1ae1c014be4a-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1">
                          <span className="font-body text-3xl font-extrabold text-[#d4af37]" data-api-unique-id="homeview-rf1c86cac2b5bcc61-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1">€</span>
                          <span className="font-body text-3xl font-extrabold text-[#f5f5f5] tracking-tight" data-api-unique-id="homeview-r146037afeb34f51b-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1">{car.car_dailyRate.toFixed(2)}</span>
                        </div>
                      </div>
                      <button onClick={() => handlers.navigateToCarDetail(car.car_slug)} className="bg-[#1a1a1a] text-[#d4af37] px-6 py-3 rounded-[2px] font-body text-sm font-bold uppercase tracking-wider hover:bg-[#d4af37] hover:text-[#080808] transition-colors duration-300" data-api-unique-id="homeview-r7023f1412e8ee7a3-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1">
                        Reserve
                      </button>
                    </div>
                  </div>

                </article>)}
            </div>}
        </div>
      </section>

      {/* Section 6: How It Works */}
      <section className="w-full bg-[#0a0a0a] relative overflow-hidden" data-controller-name="How It Works Process Flow" data-api-unique-id="homeview-rb39e783deeb9f72b-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
        <div className="container mx-auto px-8 py-24" data-api-unique-id="homeview-r5c52bea018d1cac3-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
          <div className="text-center mb-20 flex flex-col items-center" data-api-unique-id="homeview-re1cafac60d190c6c-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
            <span className={tokenClasses.eyebrow} data-api-unique-id="homeview-r188b4d81ee8d2de2-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">SEAMLESS PROCESS</span>
            <h2 className="font-header text-4xl lg:text-5xl font-bold tracking-tight uppercase text-[#f5f5f5] mt-4" data-api-unique-id="homeview-r3b6c4d77963ae5de-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
              How It Works
            </h2>
          </div>

          <div className="relative" data-api-unique-id="homeview-r2153d724ad804cd6-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
            {/* Connecting Line */}
            <div className="hidden lg:block absolute top-6 left-[15%] right-[15%] h-[1px] bg-gradient-to-r from-transparent via-[#2a2a2a] to-transparent z-0" data-api-unique-id="homeview-r0563cdfd523ce669-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 lg:gap-8 relative z-10" data-api-unique-id="homeview-rc075bfa16e7a8d0e-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
              
              <article className="flex flex-col items-center text-center space-y-6" data-api-unique-id="homeview-ra484f172b173442f-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
                <div className="bg-[#0a0a0a] px-6" data-api-unique-id="homeview-rc70856139bb48844-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
                  <span className="font-display text-4xl font-extrabold text-[#d4af37]" data-api-unique-id="homeview-rffdfdc78a7b2b630-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">01</span>
                </div>
                <div className="size-16 rounded-full bg-[#111111] border border-[#2a2a2a] flex items-center justify-center text-[#f5f5f5] shadow-lg" data-api-unique-id="homeview-re2c9f2dd95ebdeb8-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
                  <Car className="size-6" data-api-unique-id="homeview-racc165dacce23bd6-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" />
                </div>
                <div className="space-y-3 px-4" data-api-unique-id="homeview-r9abf3a117f897150-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
                  <h3 className="font-header text-2xl font-bold text-[#f5f5f5] truncate" data-api-unique-id="homeview-r4a66a14dfe389fc3-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">Select Vehicle</h3>
                  <p className="font-body text-[#888888] leading-relaxed line-clamp-3" data-api-unique-id="homeview-r3e41613d9c2baff5-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">Browse our premium fleet and find your perfect match, engineered for the Moroccan landscape.</p>
                </div>
              </article>

              <article className="flex flex-col items-center text-center space-y-6" data-api-unique-id="homeview-r0f355220163a36d8-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
                <div className="bg-[#0a0a0a] px-6" data-api-unique-id="homeview-r919cbbccb99a49c0-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
                  <span className="font-display text-4xl font-extrabold text-[#d4af37]" data-api-unique-id="homeview-re6a1414946b453db-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">02</span>
                </div>
                <div className="size-16 rounded-full bg-[#111111] border border-[#2a2a2a] flex items-center justify-center text-[#f5f5f5] shadow-lg" data-api-unique-id="homeview-re46280015bc9032b-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
                  <Shield className="size-6" data-api-unique-id="homeview-raaad7ac84f8dd7ef-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" />
                </div>
                <div className="space-y-3 px-4" data-api-unique-id="homeview-rbd1cccb0c9152842-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
                  <h3 className="font-header text-2xl font-bold text-[#f5f5f5] truncate" data-api-unique-id="homeview-ra8f7421e8453869c-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">Book & Confirm</h3>
                  <p className="font-body text-[#888888] leading-relaxed line-clamp-3" data-api-unique-id="homeview-r3c212b3ae97811ea-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">Reserve securely through our encrypted portal with instant confirmation and flexible dates.</p>
                </div>
              </article>

              <article className="flex flex-col items-center text-center space-y-6" data-api-unique-id="homeview-rf0722d249e7b6429-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
                <div className="bg-[#0a0a0a] px-6" data-api-unique-id="homeview-rdd9b1eaac8d15aa4-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
                  <span className="font-display text-4xl font-extrabold text-[#d4af37]" data-api-unique-id="homeview-rbb8ad926d114ce39-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">03</span>
                </div>
                <div className="size-16 rounded-full bg-[#111111] border border-[#2a2a2a] flex items-center justify-center text-[#f5f5f5] shadow-lg" data-api-unique-id="homeview-r67bb8f685d5d6b8f-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
                  <Gauge className="size-6" data-api-unique-id="homeview-rf3b278ef1c937b0c-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" />
                </div>
                <div className="space-y-3 px-4" data-api-unique-id="homeview-rb93d333300ce7ec7-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
                  <h3 className="font-header text-2xl font-bold text-[#f5f5f5] truncate" data-api-unique-id="homeview-r0959cb4f4c6034da-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">Drive Morocco</h3>
                  <p className="font-body text-[#888888] leading-relaxed line-clamp-3" data-api-unique-id="homeview-r4a689dd38328c19c-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">Pick up your keys effortlessly and embark on an uncompromised cinematic journey.</p>
                </div>
              </article>

            </div>
          </div>
        </div>
      </section>

      {/* Section 7: Cinematic Experience Visual */}
      <section className="w-full relative h-[600px] lg:h-[800px] flex items-center justify-center overflow-hidden" data-controller-name="Cinematic Brand Video Cover" data-api-unique-id="homeview-rc78397e72a615ec3-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
        <div className="absolute inset-0 z-0" data-api-unique-id="homeview-rc19493463ad48608-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
          <EditableImg propKey="cinematic-video-bg" keywords="morocco atlas mountains driving luxury car" className="w-full h-full object-cover" data-api-unique-id="homeview-rf0cb749a23cee068-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" />
          <div className="absolute inset-0 bg-[#080808]/60" data-api-unique-id="homeview-rd264c31c216da65f-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-[#080808]" data-api-unique-id="homeview-r8a59df2e1d07c2a7-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" />
        </div>
        
        <div className="relative z-10 flex flex-col items-center text-center space-y-10 px-8 w-full max-w-[800px] mx-auto" data-api-unique-id="homeview-r0a1dd30ae2e91006-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
          <button className="size-24 lg:size-32 rounded-full border border-white/20 bg-white/5 backdrop-blur-md flex items-center justify-center group hover:bg-white/10 transition-all duration-500 hover:scale-105 hover:border-[#d4af37]/50" data-api-unique-id="homeview-r56fa9fa20a802fd1-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
            <PlayCircle className="size-10 lg:size-12 text-[#f5f5f5] group-hover:text-[#d4af37] transition-colors" data-api-unique-id="homeview-r3dde65796c375ff7-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" />
          </button>
          <h2 className="font-display text-4xl lg:text-6xl font-extrabold tracking-tight uppercase text-[#f5f5f5] drop-shadow-xl text-center leading-tight" data-api-unique-id="homeview-rb63ed7923e3b20bc-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
            Uncompromised<br data-api-unique-id="homeview-raf49fec3a1e0be36-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" /> Cinematic Journeys
          </h2>
        </div>
      </section>

      {/* Section 8: Why Choose Us */}
      <section className="w-full bg-[#080808] relative overflow-hidden" data-controller-name="Value Proposition Core Benefits" data-api-unique-id="homeview-r7ea70aec610d7be2-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
        <div className="container mx-auto px-8 py-20" data-api-unique-id="homeview-r882063c8cedb89b4-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" data-api-unique-id="homeview-re7027e8b0525f201-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
            
            <article className="bg-[#111111] p-10 flex flex-col items-center text-center space-y-6 rounded-[4px] border-t border-transparent hover:border-[#d4af37] transition-colors duration-500" data-api-unique-id="homeview-r99b6b0a1f2699442-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
              <Eye className="size-8 text-[#888888]" data-api-unique-id="homeview-r945f62494d86b026-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" />
              <h3 className="font-header text-xl font-bold text-[#f5f5f5] truncate w-full" data-api-unique-id="homeview-r22f0e3c5ae79eb2b-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">Transparency</h3>
              <p className="font-body text-[#888888] text-sm leading-relaxed line-clamp-3" data-api-unique-id="homeview-rd8d983d809235e95-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">No hidden fees. Crystal clear pricing structures mapped directly to your itinerary.</p>
            </article>

            <article className="bg-[#111111] p-10 flex flex-col items-center text-center space-y-6 rounded-[4px] border-t border-transparent hover:border-[#d4af37] transition-colors duration-500" data-api-unique-id="homeview-rb38880198b2cec5a-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
              <ShieldCheck className="size-8 text-[#888888]" data-api-unique-id="homeview-r202e8d6b4ee3eaab-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" />
              <h3 className="font-header text-xl font-bold text-[#f5f5f5] truncate w-full" data-api-unique-id="homeview-r3d0e5be4707aa4e4-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">Coverage</h3>
              <p className="font-body text-[#888888] text-sm leading-relaxed line-clamp-3" data-api-unique-id="homeview-r82658ff8145181a4-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">Comprehensive protection plans designed for absolute peace of mind across diverse terrains.</p>
            </article>

            <article className="bg-[#111111] p-10 flex flex-col items-center text-center space-y-6 rounded-[4px] border-t border-transparent hover:border-[#d4af37] transition-colors duration-500" data-api-unique-id="homeview-r70bc5289984b6b94-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
              <PhoneCall className="size-8 text-[#888888]" data-api-unique-id="homeview-r9d0a79576cd80407-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" />
              <h3 className="font-header text-xl font-bold text-[#f5f5f5] truncate w-full" data-api-unique-id="homeview-r2839dd24740b3e2e-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">Reliability</h3>
              <p className="font-body text-[#888888] text-sm leading-relaxed line-clamp-3" data-api-unique-id="homeview-r399e2bb69c18aaaf-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">24/7 immediate roadside assistance wherever you are located within Morocco.</p>
            </article>

            <article className="bg-[#111111] p-10 flex flex-col items-center text-center space-y-6 rounded-[4px] border-t border-transparent hover:border-[#d4af37] transition-colors duration-500" data-api-unique-id="homeview-r877251ab615ea532-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
              <Award className="size-8 text-[#888888]" data-api-unique-id="homeview-rbceb3a08c527f367-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" />
              <h3 className="font-header text-xl font-bold text-[#f5f5f5] truncate w-full" data-api-unique-id="homeview-r4bdb719d1f313067-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">Premium</h3>
              <p className="font-body text-[#888888] text-sm leading-relaxed line-clamp-3" data-api-unique-id="homeview-rb0cdabf23d1dc492-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">Only the highest caliber, low-mileage vehicles are inducted into our strict fleet portfolio.</p>
            </article>

          </div>
        </div>
      </section>

      {/* Section 9: Morocco Access Locations */}
      <section className="w-full bg-[#111111] relative overflow-hidden" data-controller-name="Morocco Pickup Locations Portal" data-api-unique-id="homeview-rf8f41fd8e320f542-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
        <div className="container mx-auto px-8 py-24" data-api-unique-id="homeview-re2e6b0be7aaa8669-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 space-y-6 md:space-y-0" data-api-unique-id="homeview-ra171dd5d76a531ab-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
            <div className="space-y-4" data-api-unique-id="homeview-r14da40c9358c745c-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
              <span className={tokenClasses.eyebrow} data-api-unique-id="homeview-rbc9cb7b41895c16e-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">ACCESS POINTS</span>
              <h2 className="font-header text-4xl lg:text-5xl font-bold tracking-tight uppercase text-[#f5f5f5]" data-api-unique-id="homeview-r7c05d5c5b84a1a9b-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
                Morocco Locations
              </h2>
            </div>
            <button onClick={handlers.handleExploreFleet} className="text-[#d4af37] font-body text-sm font-bold uppercase tracking-widest flex items-center group" data-api-unique-id="homeview-r8d7b52c6659c86a6-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
              View All Locations
              <ArrowRight className="ml-2 size-4 group-hover:translate-x-2 transition-transform" data-api-unique-id="homeview-r765011cde1315861-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" />
            </button>
          </div>

          {state.locations.length === 0 ? <div className="text-center py-20 bg-[#1a1a1a] rounded-[8px]" data-api-unique-id="homeview-rebafd31fe10bc763-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
              <p className="font-body text-[#888888]" data-api-unique-id="homeview-r40ed42945f38b085-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">Mapping elite access points...</p>
            </div> : <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" data-api-unique-id="homeview-rf91913c180dda00f-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
              {state.locations.map((loc, index) => <article key={loc.location_id} className="relative h-[400px] rounded-[4px] overflow-hidden group cursor-pointer shadow-[0_12px_24px_-6px_rgba(0,0,0,0.8)] hover:shadow-[0_24px_48px_-12px_rgba(0,0,0,0.9)] transition-all duration-700" data-api-unique-id="homeview-r6a6820d04dd83e0b-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1">
                  <div className="absolute inset-0 bg-[#1a1a1a]" data-api-unique-id="homeview-r7a648f0aa8cdd236-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1">
                    {loc.location_imageUrl ? <EditableImg propKey={`location-${loc.location_id}`} keywords={loc.location_imageUrl} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1.5s] ease-[cubic-bezier(0.16,1,0.3,1)]" data-api-unique-id="homeview-r8211937b4291ee0e-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1" /> : <div className="w-full h-full flex items-center justify-center" data-api-unique-id="homeview-r0a8d4c9090936b21-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1"><MapPin className="size-8 text-[#2a2a2a]" data-api-unique-id="homeview-r3e614fd2551fc86d-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1" /></div>}
                  </div>
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" data-api-unique-id="homeview-rece6282f000cccd2-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1" />
                  
                  {loc.location_isAirport && <div className="absolute top-6 right-6 bg-black/40 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-full flex items-center space-x-2" data-api-unique-id="homeview-r2bc2bc354e0c03e8-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1">
                      <Plane className="size-3 text-[#d4af37]" data-api-unique-id="homeview-ra26a970877b7e3d2-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1" />
                      <span className="font-body text-[10px] uppercase tracking-widest text-[#f5f5f5]" data-api-unique-id="homeview-rfd95d6ec9b4aeff9-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1">Airport</span>
                    </div>}

                  <div className="absolute bottom-8 left-8 right-8" data-api-unique-id="homeview-re615b568d41a4b52-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1">
                    <h3 className="font-header text-2xl font-bold text-[#f5f5f5] tracking-tight truncate drop-shadow-md" data-api-unique-id="homeview-rbef1054860850974-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1">
                      {loc.location_cityName}
                    </h3>
                  </div>
                </article>)}
            </div>}
        </div>
      </section>

      {/* Section 10: Client Testimonials */}
      <section className="w-full bg-[#080808] relative overflow-hidden" data-controller-name="Client Testimonials and Reviews" data-api-unique-id="homeview-r2c260a1957b24648-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#2a2a2a] to-transparent" data-api-unique-id="homeview-r61a99dd412b45577-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" />
        <div className="container mx-auto px-8 py-24" data-api-unique-id="homeview-r0d84d4eb1d3165d9-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
          
          <div className="text-center mb-16 space-y-4 flex flex-col items-center" data-api-unique-id="homeview-r155edc17093b532e-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
            <span className={tokenClasses.eyebrow} data-api-unique-id="homeview-re10a69c7500b35c7-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">EXCLUSIVITY VALIDATED</span>
            <h2 className="font-header text-4xl lg:text-5xl font-bold tracking-tight uppercase text-[#f5f5f5]" data-api-unique-id="homeview-rfbd5be81e917429d-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
              Client Testimonials
            </h2>
            <p className="font-body text-[#888888] max-w-[500px] text-center" data-api-unique-id="homeview-rb3a22b6015c33f41-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">Verified 5-star premium experiences from our distinguished clientele.</p>
          </div>

          {state.testimonials.length === 0 ? <div className="text-center py-20 bg-[#111111] rounded-[8px]" data-api-unique-id="homeview-r641a5a0a15e6a68f-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
              <p className="font-body text-[#888888]" data-api-unique-id="homeview-r50ddea29d058f390-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">Curating elite feedback...</p>
            </div> : <div className="grid grid-cols-1 md:grid-cols-3 gap-8" data-api-unique-id="homeview-r73b85ff1327e5bf4-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
              {state.testimonials.slice(0, 3).map((test, index) => <article key={test.testimonial_id} className="bg-[#111111]/80 backdrop-blur-sm border border-[#2a2a2a]/50 rounded-[4px] p-10 flex flex-col h-full shadow-[0_24px_48px_-12px_rgba(0,0,0,0.6)] hover:border-[#2a2a2a] transition-colors duration-500" data-api-unique-id="homeview-rfa9129655d76252d-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1">
                  <div className="flex space-x-1 mb-8" data-api-unique-id="homeview-r9f3efeed849fbee2-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1">
                    {Array.from({
                length: test.testimonial_rating || 5
              }).map((_, index1) => <Star key={index1} className="size-4 text-[#d4af37] fill-[#d4af37]" data-api-unique-id="homeview-r84a51b9601b3b7a0-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1" />)}
                  </div>
                  
                  <p className="font-body text-[#e0e0e0] leading-loose line-clamp-4 flex-1 text-lg italic tracking-wide mb-10" data-api-unique-id="homeview-r7d598d32e33f0fdb-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1">
                    "{test.testimonial_quote}"
                  </p>
                  
                  <div className="flex items-center space-x-4 pt-6 border-t border-[#2a2a2a]/50 mt-auto" data-api-unique-id="homeview-r2e48168bf2f40eb7-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1">
                    <div className="size-12 rounded-full overflow-hidden bg-[#1a1a1a] flex-shrink-0 border border-[#2a2a2a]" data-api-unique-id="homeview-r7f7bdc9b4811fdcb-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1">
                      {test.testimonial_photoUrl ? <EditableImg propKey={`testimonial-${test.testimonial_id}`} keywords={test.testimonial_photoUrl} className="w-full h-full object-cover grayscale opacity-80" data-api-unique-id="homeview-r3af5d86cb6c8e980-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1" /> : <User className="size-full p-2 text-[#888888]" data-api-unique-id="homeview-rc8c4c843498db129-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1" />}
                    </div>
                    <div className="flex flex-col min-w-0" data-api-unique-id="homeview-r9818fa8df81ae6c6-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1">
                      <strong className="font-header text-base font-bold text-[#f5f5f5] truncate" data-api-unique-id="homeview-r1b6863c4bd035e3a-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1">{test.testimonial_customerName}</strong>
                      <span className="font-body text-xs text-[#888888] uppercase tracking-wider truncate mt-0.5" data-api-unique-id="homeview-r3acd2d0f1e263278-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1">{test.testimonial_travelerType}</span>
                    </div>
                  </div>
                </article>)}
            </div>}

          {/* Decorative Carousel Controls */}
          {state.testimonials.length > 3 && <div className="flex justify-center space-x-6 mt-16" data-api-unique-id="homeview-rf951d373917e92f9-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
               <button className="size-12 rounded-full border border-[#2a2a2a] flex items-center justify-center hover:bg-[#111111] hover:border-[#f5f5f5] transition-all text-[#888888] hover:text-[#f5f5f5]" data-api-unique-id="homeview-rbf184c44a37c3368-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
                 <ChevronLeft className="size-5" data-api-unique-id="homeview-rb8651247cfbc78b7-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" />
               </button>
               <button className="size-12 rounded-full border border-[#2a2a2a] flex items-center justify-center hover:bg-[#111111] hover:border-[#f5f5f5] transition-all text-[#888888] hover:text-[#f5f5f5]" data-api-unique-id="homeview-r0d8a005333cd7dfa-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
                 <ChevronRight className="size-5" data-api-unique-id="homeview-r25961835f6306b7a-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" />
               </button>
             </div>}

        </div>
      </section>

      {/* Section 11: Editorial & Journals */}
      <section className="w-full bg-[#111111] relative overflow-hidden" data-controller-name="Editorial and Journal Articles" data-api-unique-id="homeview-r59622aac8154cec8-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
        <div className="container mx-auto px-8 py-24" data-api-unique-id="homeview-r9d0a727ff60dbd4c-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
          
          <div className="text-center mb-20 space-y-4 flex flex-col items-center" data-api-unique-id="homeview-r269b7cc31fc55984-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
            <span className={tokenClasses.eyebrow} data-api-unique-id="homeview-r6f27c504e3a7df77-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">THE JOURNAL</span>
            <h2 className="font-header text-4xl lg:text-5xl font-bold tracking-tight uppercase text-[#f5f5f5]" data-api-unique-id="homeview-r9f8c2141f5fd909e-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
              Editorial & Journals
            </h2>
          </div>

          {state.articles.length === 0 ? <div className="text-center py-20 bg-[#080808] rounded-[8px]" data-api-unique-id="homeview-re7ceeaf23a537577-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
              <p className="font-body text-[#888888]" data-api-unique-id="homeview-r908934642bdaaff0-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">Publishing the latest dispatches...</p>
            </div> : <div className="grid grid-cols-1 md:grid-cols-3 gap-8" data-api-unique-id="homeview-r2735411375931b7d-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
              {state.articles.slice(0, 3).map((art, index) => <article key={art.article_id} className="flex flex-col group cursor-pointer shadow-[0_24px_48px_-12px_rgba(0,0,0,0.8)] hover:shadow-[0_32px_64px_-16px_rgba(0,0,0,0.95)] transition-all duration-700 bg-[#080808]" data-api-unique-id="homeview-r99dcad468d161f74-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1">
                  
                  <div className="relative h-64 w-full overflow-hidden bg-[#1a1a1a]" data-api-unique-id="homeview-ra270dea7d9bd05a0-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1">
                    {art.article_featuredImageUrl && <EditableImg propKey={`article-${art.article_id}`} keywords={art.article_featuredImageUrl} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1.5s] ease-[cubic-bezier(0.16,1,0.3,1)]" data-api-unique-id="homeview-r590d8712f7497836-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1" />}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#080808] to-transparent opacity-60" data-api-unique-id="homeview-rfd4988920691db89-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1" />
                    <div className="absolute -bottom-4 left-6 z-10 px-4 py-2 bg-[#d4af37] text-[#080808] text-[10px] font-bold uppercase tracking-widest shadow-lg" data-api-unique-id="homeview-rfcd5ca5bcd2b2624-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1">
                      {ARTICLE_CATEGORY_LABELS[art.article_category]}
                    </div>
                  </div>
                  
                  <div className="p-8 pt-10 flex flex-col flex-1 border-t-0" data-api-unique-id="homeview-r2ecc11a22848afcf-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1">
                    <h3 className="font-header text-2xl font-bold text-[#f5f5f5] mb-4 line-clamp-2 leading-tight group-hover:text-[#d4af37] transition-colors" data-api-unique-id="homeview-r9c3cd0034d3399f2-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1">{art.article_title}</h3>
                    <p className="font-body text-[#888888] leading-relaxed line-clamp-3 mb-8 flex-1 text-sm" data-api-unique-id="homeview-rf365a49d9fa25c42-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1">
                      {art.article_excerpt}
                    </p>
                    
                    <div className="flex items-center justify-between pt-6 border-t border-[#1a1a1a] mt-auto" data-api-unique-id="homeview-r12f6d7e74c9b0716-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1">
                      <span className="font-body text-xs text-[#666666] tracking-wider uppercase flex items-center" data-api-unique-id="homeview-r012e85acc50319c0-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1">
                        <Clock className="size-3 mr-2" data-api-unique-id="homeview-rcafe994085994d58-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1" />
                        {art.article_estimatedReadTime} min read
                      </span>
                      <button onClick={() => handlers.navigateToBlogDetail(art.article_slug)} className="text-[#f5f5f5] font-body text-xs font-bold uppercase tracking-widest group-hover:text-[#d4af37] transition-colors flex items-center" data-api-unique-id="homeview-r30f657e48cc8cb46-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1">
                        Read Article
                        <ArrowRight className="size-3 ml-2" data-api-unique-id="homeview-re5cd89182136f306-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" data-api-in-loop="1" />
                      </button>
                    </div>
                  </div>

                </article>)}
            </div>}
        </div>
      </section>

      {/* Section 12: Final Conversion Block */}
      <section className="w-full bg-[#040404] relative overflow-hidden flex items-center justify-center py-32 lg:py-48" data-controller-name="Final Call to Action Block" data-api-unique-id="homeview-ra1836e0cc62aa7a4-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
        <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{
        backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E\")"
      }} data-api-unique-id="homeview-rcb2b3121d4c0aaee-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" />
        <div className="absolute top-0 left-[20%] right-[20%] h-[1px] bg-gradient-to-r from-transparent via-[#f5f5f5]/10 to-transparent" data-api-unique-id="homeview-r8dd54ed055a9830c-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" />
        
        <div className="container mx-auto px-8 relative z-10" data-api-unique-id="homeview-r6b1940c3b4e7e2c0-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
          <div className="w-full max-w-4xl mx-auto bg-[#0a0a0a]/80 backdrop-blur-2xl border border-white/5 shadow-[0_48px_100px_-24px_rgba(0,0,0,0.9)] rounded-[8px] p-12 lg:p-24 flex flex-col items-center text-center" data-api-unique-id="homeview-r4a651ff853eee6d3-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
            
            <Shield className="size-12 text-[#d4af37] mb-8" data-api-unique-id="homeview-reae70c8e4715faf7-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" />
            
            <h2 className="font-display text-5xl lg:text-6xl font-extrabold tracking-tight uppercase text-[#f5f5f5] mb-6 leading-tight" data-api-unique-id="homeview-r8cccc39f0d9429d6-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
              Begin Your<br data-api-unique-id="homeview-r82cd8d5732850787-s709950756" data-api-unique-page-name="src/frontend/components/HomeView" /> Journey Today
            </h2>
            
            <p className="font-body text-[#888888] text-lg lg:text-xl max-w-2xl mx-auto leading-relaxed mb-12" data-api-unique-id="homeview-r65d22cfbc6f8c280-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
              Experience the ultimate luxury car rental service in Morocco. Discretion, absolute quality, and available 24/7.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 w-full" data-api-unique-id="homeview-rc34c8151c9c4f92f-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
              <button onClick={() => window.scrollTo({
              top: document.getElementById('booking-dashboard')?.offsetTop,
              behavior: 'smooth'
            })} className={`${tokenClasses.primaryBtn} w-full sm:w-auto h-[64px] px-12 text-lg`} data-api-unique-id="homeview-ra4b76db966e2595f-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
                Book Your Car
              </button>
              <button className={`${tokenClasses.ghostBtn} w-full sm:w-auto h-[64px] px-12 text-lg`} data-api-unique-id="homeview-rd7a79e7356f92872-s709950756" data-api-unique-page-name="src/frontend/components/HomeView">
                Contact Us
              </button>
            </div>
            
          </div>
        </div>
      </section>

    </main>;
};