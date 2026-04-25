'use client'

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
import { 
  MapPin, 
  Calendar as CalendarIcon, 
  Search, 
  Users, 
  Car, 
  Map, 
  Clock, 
  Navigation, 
  ShieldCheck, 
  RefreshCcw, 
  PlayCircle,
  Eye,
  Shield,
  PhoneCall,
  Award,
  Plane,
  Star,
  User,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Settings,
  Zap,
  Gauge
} from 'lucide-react';

const TRANSMISSION_LABELS: Record<TransmissionType, string> = {
  MANUAL: 'Manual',
  AUTOMATIC: 'Automatic',
};

const FUEL_LABELS: Record<FuelType, string> = {
  PETROL: 'Petrol',
  DIESEL: 'Diesel',
  HYBRID: 'Hybrid',
  ELECTRIC: 'Electric',
};

const ARTICLE_CATEGORY_LABELS: Record<ArticleCategory, string> = {
  DRIVING_GUIDE: 'Driving Guide',
  AIRPORT_RENTAL: 'Airport Rental',
  ROAD_TRIP: 'Road Trip',
  TRAVEL_TIPS: 'Travel Tips',
  BUSINESS_TRAVEL: 'Business Travel',
};

// Common class utility strings for design tokens
const tokenClasses = {
  primaryBtn: "bg-[#d4af37] text-[#080808] border-none rounded-[2px] px-8 py-4 hover:bg-[#b8860b] hover:shadow-[0_0_24px_-4px_#d4af3766] hover:scale-[1.02] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] font-body font-bold tracking-[0.1em] uppercase whitespace-nowrap focus-visible:ring-[#d4af37]",
  ghostBtn: "bg-transparent text-[#f5f5f5] border border-[#2a2a2a] rounded-[2px] px-8 py-4 hover:bg-[#1a1a1a] hover:border-transparent transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] font-body font-bold tracking-[0.1em] uppercase whitespace-nowrap focus-visible:ring-[#d4af37]",
  secondaryBtn: "bg-[#1a1a1a] text-[#e0e0e0] border border-[#2a2a2a] rounded-[2px] px-8 py-4 hover:bg-[#222222] hover:border-[#888888]/30 transition-all duration-500 font-body font-bold tracking-[0.1em] uppercase whitespace-nowrap",
  cardSurface: "bg-[#111111] border-none rounded-[8px] shadow-[0_24px_48px_-12px_#00000099]",
  cardHover: "hover:shadow-[0_32px_64px_-16px_#000000cc] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:brightness-110",
  inputBase: "bg-[#161616] border border-[#2a2a2a] rounded-[2px] px-5 py-4 text-[#f5f5f5] placeholder:text-[#888888] font-body text-base h-[56px] transition-all duration-300 focus-visible:ring-2 focus-visible:ring-[#d4af37] focus-visible:border-transparent hover:border-[#888888]/50",
  eyebrow: "font-body text-xs font-semibold tracking-[0.2em] uppercase text-[#888888]",
};

interface Props {
  state: HomeState;
  handlers: HomeHandlers;
}

export const HomeView = ({ state, handlers }: Props) => {
  if (state.loading) {
    return (
      <div className="w-full min-h-screen bg-[#080808] flex items-center justify-center">
        <div className="flex flex-col items-center space-y-4">
          <Car className="size-8 text-[#d4af37] animate-pulse" />
          <p className="font-body text-[#f5f5f5] tracking-widest uppercase text-sm">Loading premium experience...</p>
        </div>
      </div>
    );
  }

  return (
    <main className="w-full bg-[#080808] text-[#f5f5f5] selection:bg-[#d4af37] selection:text-[#080808]">
      
      {/* Section 1: Cinematic Hero & Dashboard Booking */}
      <section className="w-full relative min-h-screen flex items-center justify-center overflow-hidden" data-controller-name="Hero Section with Booking Dashboard">
        {/* Cinematic Background */}
        <div className="absolute inset-0 z-0">
          <EditableImg 
            propKey="hero-bg" 
            keywords="midnight luxury car morocco desert landscape" 
            needLargeImage={true}
            description="A sleek, top-tier luxury sedan parked in a majestic midnight Moroccan desert landscape with a starry sky. Cinematic lighting, deep charcoal tones, highly professional photography."
            className="w-full h-full object-cover" 
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#080808]/70 via-[#080808]/40 to-[#080808] pointer-events-none" />
          <div className="absolute inset-0 shadow-[inset_0_0_200px_rgba(8,8,8,1)] pointer-events-none" />
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E\")" }} />
        </div>

        <div className="container mx-auto px-8 py-24 relative z-10 flex flex-col items-center justify-start mt-20 lg:mt-0 h-full">
          {/* Hero Content Block */}
          <div className="text-center flex flex-col items-center space-y-6 w-full mt-12 lg:mt-24">
            <div className="flex items-center space-x-4">
              <div className="h-[1px] w-8 bg-[#f5f5f5]/30"></div>
              <span className={`text-[#d4af37] ${tokenClasses.eyebrow}`}>PREMIUM MOROCCAN RENTALS</span>
              <div className="h-[1px] w-8 bg-[#f5f5f5]/30"></div>
            </div>
            <h1 className="font-display text-5xl lg:text-7xl font-extrabold tracking-tight uppercase text-transparent bg-clip-text bg-gradient-to-b from-[#f5f5f5] to-[#888888] drop-shadow-[0_4px_12px_rgba(0,0,0,0.6)] leading-tight text-center">
              Drive the<br className="hidden md:block"/> Midnight Horizon.
            </h1>
            <p className="font-body text-[#e0e0e0] text-lg lg:text-xl leading-relaxed w-full md:w-[600px] text-center drop-shadow-md">
              Experience Morocco in absolute luxury. Seamless airport pickups, elite fleet, and uncompromised cinematic journeys.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-6">
              <button 
                onClick={() => window.scrollTo({ top: document.getElementById('booking-dashboard')?.offsetTop, behavior: 'smooth' })}
                className={tokenClasses.primaryBtn}
              >
                Book a Rental
              </button>
              <button 
                onClick={handlers.handleExploreFleet}
                className={tokenClasses.ghostBtn}
              >
                Explore Fleet
              </button>
            </div>
          </div>

          {/* Hero Booking Card (Dashboard) */}
          <div id="booking-dashboard" className="w-full mt-auto pt-32 pb-8">
            <div className="w-full rounded-[8px] bg-[#0a0a0a99] backdrop-blur-[16px] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.8),inset_0_1px_0_0_rgba(255,255,255,0.1),inset_1px_0_0_0_rgba(255,255,255,0.05)] p-6 md:p-8">
              
              <div className="flex items-center space-x-3 mb-6">
                <Switch 
                  id="one-way-toggle"
                  checked={state.isOneWay} 
                  onCheckedChange={handlers.setIsOneWay} 
                  className="data-[state=checked]:bg-[#d4af37] data-[state=unchecked]:bg-[#2a2a2a]"
                />
                <Label htmlFor="one-way-toggle" className="font-body text-sm font-semibold tracking-wider text-[#e0e0e0] uppercase cursor-pointer">
                  One-way rental
                </Label>
              </div>

              <div className="flex flex-col lg:flex-row gap-4 items-end w-full">
                {/* Col 1: Pickup Location */}
                <div className="flex-1 min-w-0 w-full flex flex-col space-y-2">
                  <Label className={tokenClasses.eyebrow}>Pickup Location</Label>
                  <Select value={state.pickupLocationId} onValueChange={handlers.setPickupLocationId}>
                    <SelectTrigger className={tokenClasses.inputBase}>
                      <MapPin className="size-4 mr-2 text-[#888888] flex-shrink-0" />
                      <SelectValue placeholder="Select Location" />
                    </SelectTrigger>
                    <SelectContent className="bg-[#141414] border-[#2a2a2a] text-[#f5f5f5] font-body rounded-[2px]">
                      {state.locations.map(loc => (
                        <SelectItem key={loc.location_id} value={loc.location_id} className="focus:bg-[#1a1a1a] focus:text-[#d4af37] py-3 cursor-pointer">
                          <span className="truncate pr-4">{loc.location_name}</span>
                          {loc.location_isAirport && <Plane className="inline-block size-3 ml-2 text-[#888888]" />}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Col 2: Dropoff Location (Conditional) */}
                {state.isOneWay && (
                  <div className="flex-1 min-w-0 w-full flex flex-col space-y-2">
                    <Label className={tokenClasses.eyebrow}>Dropoff Location</Label>
                    <Select value={state.dropoffLocationId} onValueChange={handlers.setDropoffLocationId}>
                      <SelectTrigger className={tokenClasses.inputBase}>
                        <MapPin className="size-4 mr-2 text-[#888888] flex-shrink-0" />
                        <SelectValue placeholder="Select Location" />
                      </SelectTrigger>
                      <SelectContent className="bg-[#141414] border-[#2a2a2a] text-[#f5f5f5] font-body rounded-[2px]">
                        {state.locations.map(loc => (
                          <SelectItem key={loc.location_id} value={loc.location_id} className="focus:bg-[#1a1a1a] focus:text-[#d4af37] py-3 cursor-pointer">
                            <span className="truncate pr-4">{loc.location_name}</span>
                            {loc.location_isAirport && <Plane className="inline-block size-3 ml-2 text-[#888888]" />}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}

                {/* Col 3: Pickup Date */}
                <div className="flex-1 min-w-0 w-full flex flex-col space-y-2">
                  <Label className={tokenClasses.eyebrow}>Pickup Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className={`${tokenClasses.inputBase} w-full justify-start text-left font-body hover:bg-transparent hover:text-[#f5f5f5]`}>
                        <CalendarIcon className="size-4 mr-2 text-[#888888] flex-shrink-0" />
                        <span className="truncate">{state.pickupDate ? format(state.pickupDate, 'MMM dd, yyyy') : 'Pick a date'}</span>
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0 bg-[#141414] border-[#2a2a2a] text-[#f5f5f5]" align="start">
                      <Calendar
                        mode="single"
                        selected={state.pickupDate}
                        onSelect={handlers.setPickupDate}
                        disabled={(date) => date < new Date()}
                        className="font-body pointer-events-auto"
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                {/* Col 4: Return Date */}
                <div className="flex-1 min-w-0 w-full flex flex-col space-y-2">
                  <Label className={tokenClasses.eyebrow}>Return Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className={`${tokenClasses.inputBase} w-full justify-start text-left font-body hover:bg-transparent hover:text-[#f5f5f5]`}>
                        <CalendarIcon className="size-4 mr-2 text-[#888888] flex-shrink-0" />
                        <span className="truncate">{state.returnDate ? format(state.returnDate, 'MMM dd, yyyy') : 'Pick a date'}</span>
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0 bg-[#141414] border-[#2a2a2a] text-[#f5f5f5]" align="start">
                      <Calendar
                        mode="single"
                        selected={state.returnDate}
                        onSelect={handlers.setReturnDate}
                        disabled={(date) => (state.pickupDate ? date <= state.pickupDate : date < new Date())}
                        className="font-body pointer-events-auto"
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                {/* Col 5: Search Button */}
                <div className="flex-shrink-0 w-full lg:w-auto flex flex-col justify-end">
                  <button 
                    onClick={handlers.handleSearchSubmit}
                    className={`${tokenClasses.primaryBtn} w-full h-[56px] flex items-center justify-center px-10`}
                  >
                    <Search className="size-5 mr-2" />
                    <span>Search</span>
                  </button>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Trust Metrics Strip */}
      <section className="w-full bg-[#1a1a1a] relative overflow-hidden" data-controller-name="Trust Metrics and Key Statistics">
        <div className="container mx-auto px-8 py-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-12 gap-x-8">
            <div className="flex flex-col items-center justify-center text-center space-y-4 lg:border-r border-[#2a2a2a]">
              <Users className="size-6 text-[#d4af37]" />
              <div className="font-body text-4xl font-bold tracking-tight text-[#f5f5f5]">{state.metrics?.metrics_clients || '0'}</div>
              <div className={tokenClasses.eyebrow}>Clients Served</div>
            </div>
            <div className="flex flex-col items-center justify-center text-center space-y-4 lg:border-r border-[#2a2a2a]">
              <Car className="size-6 text-[#d4af37]" />
              <div className="font-body text-4xl font-bold tracking-tight text-[#f5f5f5]">{state.metrics?.metrics_cars || '0'}</div>
              <div className={tokenClasses.eyebrow}>Premium Cars</div>
            </div>
            <div className="flex flex-col items-center justify-center text-center space-y-4 lg:border-r border-[#2a2a2a]">
              <Map className="size-6 text-[#d4af37]" />
              <div className="font-body text-4xl font-bold tracking-tight text-[#f5f5f5]">{state.metrics?.metrics_locations || '0'}</div>
              <div className={tokenClasses.eyebrow}>Pickup Points</div>
            </div>
            <div className="flex flex-col items-center justify-center text-center space-y-4">
              <Clock className="size-6 text-[#d4af37]" />
              <div className="font-body text-4xl font-bold tracking-tight text-[#f5f5f5]">24/7</div>
              <div className={tokenClasses.eyebrow}>Elite Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: The Moroccan Experience */}
      <section className="w-full bg-[#080808] relative overflow-hidden" data-controller-name="About Moroccan Rental Experience">
        <div className="container mx-auto px-8 py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            
            {/* Left: Visual Plate */}
            <div className="relative w-full aspect-[3/4] lg:h-[700px] flex items-center justify-center">
              <div className="absolute left-0 top-0 w-[80%] h-[90%] rounded-[4px] overflow-hidden shadow-[0_32px_64px_-16px_rgba(0,0,0,0.9)]">
                <EditableImg propKey="about-primary" keywords="luxury car front view dark" className="w-full h-full object-cover" />
              </div>
              <div className="absolute right-0 bottom-0 w-[55%] aspect-square rounded-[4px] overflow-hidden shadow-[0_24px_48px_-12px_rgba(0,0,0,0.9)] border border-white/5 backdrop-blur-sm z-10">
                <EditableImg propKey="about-secondary" keywords="morocco desert sand close up" className="w-full h-full object-cover" />
              </div>
            </div>

            {/* Right: Content Block */}
            <div className="flex flex-col space-y-12">
              <div className="space-y-4">
                <span className={tokenClasses.eyebrow}>THE EXPERIENCE</span>
                <h2 className="font-header text-4xl lg:text-5xl font-bold tracking-tight uppercase leading-tight text-[#f5f5f5]">
                  Absolute Luxury,<br/>
                  <span className="text-[#888888]">Without Compromise.</span>
                </h2>
              </div>

              <div className="flex flex-col space-y-8">
                <div className="flex items-start space-x-6">
                  <div className="size-14 rounded-full bg-[#1a1a1a]/80 flex items-center justify-center text-[#d4af37] flex-shrink-0 backdrop-blur-md shadow-[0_8px_16px_-4px_rgba(0,0,0,0.5)]">
                    <Navigation className="size-6" />
                  </div>
                  <div className="space-y-2 pt-1 flex-1 min-w-0">
                    <h3 className="font-header text-xl font-bold text-[#f5f5f5] truncate">Local Morocco Positioning</h3>
                    <p className="font-body text-[#888888] leading-relaxed line-clamp-2">Deep expertise in navigating Moroccan landscapes, ensuring your journey is seamless from arrival.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-6">
                  <div className="size-14 rounded-full bg-[#1a1a1a]/80 flex items-center justify-center text-[#d4af37] flex-shrink-0 backdrop-blur-md shadow-[0_8px_16px_-4px_rgba(0,0,0,0.5)]">
                    <ShieldCheck className="size-6" />
                  </div>
                  <div className="space-y-2 pt-1 flex-1 min-w-0">
                    <h3 className="font-header text-xl font-bold text-[#f5f5f5] truncate">Premium Vehicle Care</h3>
                    <p className="font-body text-[#888888] leading-relaxed line-clamp-2">Impeccably maintained fleet, rigorously inspected for your safety and ultimate driving pleasure.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-6">
                  <div className="size-14 rounded-full bg-[#1a1a1a]/80 flex items-center justify-center text-[#d4af37] flex-shrink-0 backdrop-blur-md shadow-[0_8px_16px_-4px_rgba(0,0,0,0.5)]">
                    <RefreshCcw className="size-6" />
                  </div>
                  <div className="space-y-2 pt-1 flex-1 min-w-0">
                    <h3 className="font-header text-xl font-bold text-[#f5f5f5] truncate">Flexible Pickup & Return</h3>
                    <p className="font-body text-[#888888] leading-relaxed line-clamp-2">Designed entirely around your exclusive itinerary with 24/7 concierge delivery options.</p>
                  </div>
                </div>
              </div>

              <div>
                <button onClick={handlers.handleExploreFleet} className={tokenClasses.primaryBtn}>
                  Discover More
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Section 4: Elite Services Showcase */}
      <section className="w-full bg-[#080808] relative overflow-hidden" data-controller-name="Elite Services Showcase Offerings">
        <div className="absolute inset-0 bg-gradient-to-b from-[#080808] via-[#0f0f0f] to-[#080808] pointer-events-none" />
        <div className="container mx-auto px-8 py-24 relative z-10">
          
          <div className="text-center space-y-4 mb-16 flex flex-col items-center">
            <span className={tokenClasses.eyebrow}>SERVICES</span>
            <h2 className="font-header text-4xl lg:text-5xl font-bold tracking-tight uppercase text-[#f5f5f5]">
              Elite Services Showcase
            </h2>
          </div>

          {state.services.length === 0 ? (
            <div className="text-center py-20 bg-[#111111] rounded-[8px]">
              <p className="font-body text-[#888888]">Curating our premium service portfolio...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {state.services.map((svc) => (
                <article key={svc.service_id} className={`${tokenClasses.cardSurface} ${tokenClasses.cardHover} p-8 flex flex-col h-full group`}>
                  <div className="size-16 mb-8 text-[#d4af37] relative rounded-full bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] flex items-center justify-center shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] border border-[#2a2a2a]/50">
                    {svc.service_iconUrl ? (
                       <div className="w-8 h-8 rounded-full overflow-hidden">
                          <EditableImg propKey={`service-icon-${svc.service_id}`} keywords={svc.service_iconUrl} className="w-full h-full object-cover" />
                       </div>
                    ) : (
                      <Award className="size-7" />
                    )}
                  </div>
                  <h3 className="font-header text-2xl font-bold text-[#f5f5f5] mb-4 truncate">{svc.service_title}</h3>
                  <p className="font-body text-[#888888] leading-relaxed line-clamp-3 mb-8 flex-1">
                    {svc.service_description}
                  </p>
                  
                  {svc.service_benefits?.items && svc.service_benefits.items.length > 0 && (
                    <ul className="space-y-3 mt-auto pt-6 border-t border-[#2a2a2a] opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-100">
                      {svc.service_benefits.items.slice(0, 2).map((benefit, idx) => (
                        <li key={idx} className="flex items-start text-[#e0e0e0] font-body text-sm">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37] mt-1.5 mr-3 flex-shrink-0" />
                          <span className="line-clamp-1 break-words">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Section 5: Featured Fleet */}
      <section className="w-full bg-[#080808] relative overflow-hidden" data-controller-name="Featured Vehicle Fleet Catalog">
        <div className="container mx-auto px-8 py-24">
          
          <div className="text-center space-y-4 mb-12 flex flex-col items-center">
            <span className={tokenClasses.eyebrow}>THE SHOWROOM</span>
            <h2 className="font-header text-4xl lg:text-5xl font-bold tracking-tight uppercase text-[#f5f5f5]">
              Featured Fleet
            </h2>
          </div>

          <div className="flex flex-wrap justify-center gap-4 mb-16">
            <button 
              className={state.selectedCategoryId === 'all' ? tokenClasses.primaryBtn : tokenClasses.secondaryBtn}
              onClick={() => handlers.setSelectedCategoryId('all')}
            >
              All Models
            </button>
            {state.categories.map(cat => (
              <button 
                key={cat.category_id}
                className={state.selectedCategoryId === cat.category_id ? tokenClasses.primaryBtn : tokenClasses.secondaryBtn}
                onClick={() => handlers.setSelectedCategoryId(cat.category_id)}
              >
                <span className="truncate max-w-[150px]">{cat.category_name}</span>
              </button>
            ))}
          </div>

          {state.filteredCars.length === 0 ? (
            <div className="text-center py-24 bg-[#111111] rounded-[8px] flex flex-col items-center justify-center space-y-4">
              <Car className="size-12 text-[#2a2a2a]" />
              <p className="font-body text-[#888888] uppercase tracking-widest text-sm">No vehicles match the selected tier.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {state.filteredCars.map(car => (
                <article key={car.car_id} className={`${tokenClasses.cardSurface} ${tokenClasses.cardHover} flex flex-col overflow-hidden group border border-transparent hover:border-white/5`}>
                  
                  {/* Vehicle Image Container */}
                  <div className="relative h-64 w-full bg-gradient-to-b from-[#1a1a1a] to-[#111111] flex items-center justify-center p-6 overflow-hidden">
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                    <EditableImg 
                      propKey={`car-${car.car_id}`}
                      keywords={car.car_primaryImageUrl} 
                      className="w-full h-full object-contain drop-shadow-[0_20px_20px_rgba(0,0,0,0.8)] group-hover:scale-[1.08] group-hover:-translate-y-2 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]" 
                    />
                  </div>
                  
                  <div className="p-8 flex flex-col flex-1 bg-[#111111] relative z-10 border-t border-[#1a1a1a]">
                    <div className="flex justify-between items-start mb-6">
                      <div className="flex-1 min-w-0 pr-4">
                        <h3 className="font-header text-2xl font-bold text-[#f5f5f5] truncate tracking-tight">{car.car_modelName}</h3>
                        <p className={tokenClasses.eyebrow}>{car.category_name}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4 mb-8">
                      <div className="flex flex-col items-center justify-center space-y-2 p-3 bg-[#161616] rounded-[2px] border border-[#2a2a2a]">
                        <Settings className="size-4 text-[#888888]" />
                        <span className="font-body text-[10px] uppercase tracking-wider text-[#e0e0e0] truncate w-full text-center">{TRANSMISSION_LABELS[car.car_transmission]}</span>
                      </div>
                      <div className="flex flex-col items-center justify-center space-y-2 p-3 bg-[#161616] rounded-[2px] border border-[#2a2a2a]">
                        <Zap className="size-4 text-[#888888]" />
                        <span className="font-body text-[10px] uppercase tracking-wider text-[#e0e0e0] truncate w-full text-center">{FUEL_LABELS[car.car_fuelType]}</span>
                      </div>
                      <div className="flex flex-col items-center justify-center space-y-2 p-3 bg-[#161616] rounded-[2px] border border-[#2a2a2a]">
                        <Users className="size-4 text-[#888888]" />
                        <span className="font-body text-[10px] uppercase tracking-wider text-[#e0e0e0] truncate w-full text-center">{car.car_seats} SEATS</span>
                      </div>
                    </div>

                    <div className="mt-auto flex items-end justify-between pt-6 border-t border-[#2a2a2a]">
                      <div className="flex flex-col">
                        <span className="font-body text-xs text-[#888888] uppercase tracking-widest mb-1">Daily Rate</span>
                        <div className="flex items-baseline space-x-1">
                          <span className="font-body text-3xl font-extrabold text-[#d4af37]">€</span>
                          <span className="font-body text-3xl font-extrabold text-[#f5f5f5] tracking-tight">{car.car_dailyRate.toFixed(2)}</span>
                        </div>
                      </div>
                      <button 
                        onClick={() => handlers.navigateToCarDetail(car.car_slug)}
                        className="bg-[#1a1a1a] text-[#d4af37] px-6 py-3 rounded-[2px] font-body text-sm font-bold uppercase tracking-wider hover:bg-[#d4af37] hover:text-[#080808] transition-colors duration-300"
                      >
                        Reserve
                      </button>
                    </div>
                  </div>

                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Section 6: How It Works */}
      <section className="w-full bg-[#0a0a0a] relative overflow-hidden" data-controller-name="How It Works Process Flow">
        <div className="container mx-auto px-8 py-24">
          <div className="text-center mb-20 flex flex-col items-center">
            <span className={tokenClasses.eyebrow}>SEAMLESS PROCESS</span>
            <h2 className="font-header text-4xl lg:text-5xl font-bold tracking-tight uppercase text-[#f5f5f5] mt-4">
              How It Works
            </h2>
          </div>

          <div className="relative">
            {/* Connecting Line */}
            <div className="hidden lg:block absolute top-6 left-[15%] right-[15%] h-[1px] bg-gradient-to-r from-transparent via-[#2a2a2a] to-transparent z-0" />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 lg:gap-8 relative z-10">
              
              <article className="flex flex-col items-center text-center space-y-6">
                <div className="bg-[#0a0a0a] px-6">
                  <span className="font-display text-4xl font-extrabold text-[#d4af37]">01</span>
                </div>
                <div className="size-16 rounded-full bg-[#111111] border border-[#2a2a2a] flex items-center justify-center text-[#f5f5f5] shadow-lg">
                  <Car className="size-6" />
                </div>
                <div className="space-y-3 px-4">
                  <h3 className="font-header text-2xl font-bold text-[#f5f5f5] truncate">Select Vehicle</h3>
                  <p className="font-body text-[#888888] leading-relaxed line-clamp-3">Browse our premium fleet and find your perfect match, engineered for the Moroccan landscape.</p>
                </div>
              </article>

              <article className="flex flex-col items-center text-center space-y-6">
                <div className="bg-[#0a0a0a] px-6">
                  <span className="font-display text-4xl font-extrabold text-[#d4af37]">02</span>
                </div>
                <div className="size-16 rounded-full bg-[#111111] border border-[#2a2a2a] flex items-center justify-center text-[#f5f5f5] shadow-lg">
                  <Shield className="size-6" />
                </div>
                <div className="space-y-3 px-4">
                  <h3 className="font-header text-2xl font-bold text-[#f5f5f5] truncate">Book & Confirm</h3>
                  <p className="font-body text-[#888888] leading-relaxed line-clamp-3">Reserve securely through our encrypted portal with instant confirmation and flexible dates.</p>
                </div>
              </article>

              <article className="flex flex-col items-center text-center space-y-6">
                <div className="bg-[#0a0a0a] px-6">
                  <span className="font-display text-4xl font-extrabold text-[#d4af37]">03</span>
                </div>
                <div className="size-16 rounded-full bg-[#111111] border border-[#2a2a2a] flex items-center justify-center text-[#f5f5f5] shadow-lg">
                  <Gauge className="size-6" />
                </div>
                <div className="space-y-3 px-4">
                  <h3 className="font-header text-2xl font-bold text-[#f5f5f5] truncate">Drive Morocco</h3>
                  <p className="font-body text-[#888888] leading-relaxed line-clamp-3">Pick up your keys effortlessly and embark on an uncompromised cinematic journey.</p>
                </div>
              </article>

            </div>
          </div>
        </div>
      </section>

      {/* Section 7: Cinematic Experience Visual */}
      <section className="w-full relative h-[600px] lg:h-[800px] flex items-center justify-center overflow-hidden" data-controller-name="Cinematic Brand Video Cover">
        <div className="absolute inset-0 z-0">
          <EditableImg propKey="cinematic-video-bg" keywords="morocco atlas mountains driving luxury car" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-[#080808]/60" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-[#080808]" />
        </div>
        
        <div className="relative z-10 flex flex-col items-center text-center space-y-10 px-8 w-full max-w-[800px] mx-auto">
          <button className="size-24 lg:size-32 rounded-full border border-white/20 bg-white/5 backdrop-blur-md flex items-center justify-center group hover:bg-white/10 transition-all duration-500 hover:scale-105 hover:border-[#d4af37]/50">
            <PlayCircle className="size-10 lg:size-12 text-[#f5f5f5] group-hover:text-[#d4af37] transition-colors" />
          </button>
          <h2 className="font-display text-4xl lg:text-6xl font-extrabold tracking-tight uppercase text-[#f5f5f5] drop-shadow-xl text-center leading-tight">
            Uncompromised<br/> Cinematic Journeys
          </h2>
        </div>
      </section>

      {/* Section 8: Why Choose Us */}
      <section className="w-full bg-[#080808] relative overflow-hidden" data-controller-name="Value Proposition Core Benefits">
        <div className="container mx-auto px-8 py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <article className="bg-[#111111] p-10 flex flex-col items-center text-center space-y-6 rounded-[4px] border-t border-transparent hover:border-[#d4af37] transition-colors duration-500">
              <Eye className="size-8 text-[#888888]" />
              <h3 className="font-header text-xl font-bold text-[#f5f5f5] truncate w-full">Transparency</h3>
              <p className="font-body text-[#888888] text-sm leading-relaxed line-clamp-3">No hidden fees. Crystal clear pricing structures mapped directly to your itinerary.</p>
            </article>

            <article className="bg-[#111111] p-10 flex flex-col items-center text-center space-y-6 rounded-[4px] border-t border-transparent hover:border-[#d4af37] transition-colors duration-500">
              <ShieldCheck className="size-8 text-[#888888]" />
              <h3 className="font-header text-xl font-bold text-[#f5f5f5] truncate w-full">Coverage</h3>
              <p className="font-body text-[#888888] text-sm leading-relaxed line-clamp-3">Comprehensive protection plans designed for absolute peace of mind across diverse terrains.</p>
            </article>

            <article className="bg-[#111111] p-10 flex flex-col items-center text-center space-y-6 rounded-[4px] border-t border-transparent hover:border-[#d4af37] transition-colors duration-500">
              <PhoneCall className="size-8 text-[#888888]" />
              <h3 className="font-header text-xl font-bold text-[#f5f5f5] truncate w-full">Reliability</h3>
              <p className="font-body text-[#888888] text-sm leading-relaxed line-clamp-3">24/7 immediate roadside assistance wherever you are located within Morocco.</p>
            </article>

            <article className="bg-[#111111] p-10 flex flex-col items-center text-center space-y-6 rounded-[4px] border-t border-transparent hover:border-[#d4af37] transition-colors duration-500">
              <Award className="size-8 text-[#888888]" />
              <h3 className="font-header text-xl font-bold text-[#f5f5f5] truncate w-full">Premium</h3>
              <p className="font-body text-[#888888] text-sm leading-relaxed line-clamp-3">Only the highest caliber, low-mileage vehicles are inducted into our strict fleet portfolio.</p>
            </article>

          </div>
        </div>
      </section>

      {/* Section 9: Morocco Access Locations */}
      <section className="w-full bg-[#111111] relative overflow-hidden" data-controller-name="Morocco Pickup Locations Portal">
        <div className="container mx-auto px-8 py-24">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 space-y-6 md:space-y-0">
            <div className="space-y-4">
              <span className={tokenClasses.eyebrow}>ACCESS POINTS</span>
              <h2 className="font-header text-4xl lg:text-5xl font-bold tracking-tight uppercase text-[#f5f5f5]">
                Morocco Locations
              </h2>
            </div>
            <button onClick={handlers.handleExploreFleet} className="text-[#d4af37] font-body text-sm font-bold uppercase tracking-widest flex items-center group">
              View All Locations
              <ArrowRight className="ml-2 size-4 group-hover:translate-x-2 transition-transform" />
            </button>
          </div>

          {state.locations.length === 0 ? (
            <div className="text-center py-20 bg-[#1a1a1a] rounded-[8px]">
              <p className="font-body text-[#888888]">Mapping elite access points...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {state.locations.map(loc => (
                <article key={loc.location_id} className="relative h-[400px] rounded-[4px] overflow-hidden group cursor-pointer shadow-[0_12px_24px_-6px_rgba(0,0,0,0.8)] hover:shadow-[0_24px_48px_-12px_rgba(0,0,0,0.9)] transition-all duration-700">
                  <div className="absolute inset-0 bg-[#1a1a1a]">
                    {loc.location_imageUrl ? (
                      <EditableImg propKey={`location-${loc.location_id}`} keywords={loc.location_imageUrl} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1.5s] ease-[cubic-bezier(0.16,1,0.3,1)]" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center"><MapPin className="size-8 text-[#2a2a2a]" /></div>
                    )}
                  </div>
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />
                  
                  {loc.location_isAirport && (
                    <div className="absolute top-6 right-6 bg-black/40 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-full flex items-center space-x-2">
                      <Plane className="size-3 text-[#d4af37]" />
                      <span className="font-body text-[10px] uppercase tracking-widest text-[#f5f5f5]">Airport</span>
                    </div>
                  )}

                  <div className="absolute bottom-8 left-8 right-8">
                    <h3 className="font-header text-2xl font-bold text-[#f5f5f5] tracking-tight truncate drop-shadow-md">
                      {loc.location_cityName}
                    </h3>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Section 10: Client Testimonials */}
      <section className="w-full bg-[#080808] relative overflow-hidden" data-controller-name="Client Testimonials and Reviews">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#2a2a2a] to-transparent" />
        <div className="container mx-auto px-8 py-24">
          
          <div className="text-center mb-16 space-y-4 flex flex-col items-center">
            <span className={tokenClasses.eyebrow}>EXCLUSIVITY VALIDATED</span>
            <h2 className="font-header text-4xl lg:text-5xl font-bold tracking-tight uppercase text-[#f5f5f5]">
              Client Testimonials
            </h2>
            <p className="font-body text-[#888888] max-w-[500px] text-center">Verified 5-star premium experiences from our distinguished clientele.</p>
          </div>

          {state.testimonials.length === 0 ? (
            <div className="text-center py-20 bg-[#111111] rounded-[8px]">
              <p className="font-body text-[#888888]">Curating elite feedback...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {state.testimonials.slice(0, 3).map(test => (
                <article key={test.testimonial_id} className="bg-[#111111]/80 backdrop-blur-sm border border-[#2a2a2a]/50 rounded-[4px] p-10 flex flex-col h-full shadow-[0_24px_48px_-12px_rgba(0,0,0,0.6)] hover:border-[#2a2a2a] transition-colors duration-500">
                  <div className="flex space-x-1 mb-8">
                    {Array.from({ length: test.testimonial_rating || 5 }).map((_, i) => (
                      <Star key={i} className="size-4 text-[#d4af37] fill-[#d4af37]" />
                    ))}
                  </div>
                  
                  <p className="font-body text-[#e0e0e0] leading-loose line-clamp-4 flex-1 text-lg italic tracking-wide mb-10">
                    "{test.testimonial_quote}"
                  </p>
                  
                  <div className="flex items-center space-x-4 pt-6 border-t border-[#2a2a2a]/50 mt-auto">
                    <div className="size-12 rounded-full overflow-hidden bg-[#1a1a1a] flex-shrink-0 border border-[#2a2a2a]">
                      {test.testimonial_photoUrl ? (
                        <EditableImg propKey={`testimonial-${test.testimonial_id}`} keywords={test.testimonial_photoUrl} className="w-full h-full object-cover grayscale opacity-80" />
                      ) : (
                        <User className="size-full p-2 text-[#888888]" />
                      )}
                    </div>
                    <div className="flex flex-col min-w-0">
                      <strong className="font-header text-base font-bold text-[#f5f5f5] truncate">{test.testimonial_customerName}</strong>
                      <span className="font-body text-xs text-[#888888] uppercase tracking-wider truncate mt-0.5">{test.testimonial_travelerType}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Decorative Carousel Controls */}
          {state.testimonials.length > 3 && (
             <div className="flex justify-center space-x-6 mt-16">
               <button className="size-12 rounded-full border border-[#2a2a2a] flex items-center justify-center hover:bg-[#111111] hover:border-[#f5f5f5] transition-all text-[#888888] hover:text-[#f5f5f5]">
                 <ChevronLeft className="size-5" />
               </button>
               <button className="size-12 rounded-full border border-[#2a2a2a] flex items-center justify-center hover:bg-[#111111] hover:border-[#f5f5f5] transition-all text-[#888888] hover:text-[#f5f5f5]">
                 <ChevronRight className="size-5" />
               </button>
             </div>
          )}

        </div>
      </section>

      {/* Section 11: Editorial & Journals */}
      <section className="w-full bg-[#111111] relative overflow-hidden" data-controller-name="Editorial and Journal Articles">
        <div className="container mx-auto px-8 py-24">
          
          <div className="text-center mb-20 space-y-4 flex flex-col items-center">
            <span className={tokenClasses.eyebrow}>THE JOURNAL</span>
            <h2 className="font-header text-4xl lg:text-5xl font-bold tracking-tight uppercase text-[#f5f5f5]">
              Editorial & Journals
            </h2>
          </div>

          {state.articles.length === 0 ? (
            <div className="text-center py-20 bg-[#080808] rounded-[8px]">
              <p className="font-body text-[#888888]">Publishing the latest dispatches...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {state.articles.slice(0,3).map(art => (
                <article key={art.article_id} className="flex flex-col group cursor-pointer shadow-[0_24px_48px_-12px_rgba(0,0,0,0.8)] hover:shadow-[0_32px_64px_-16px_rgba(0,0,0,0.95)] transition-all duration-700 bg-[#080808]">
                  
                  <div className="relative h-64 w-full overflow-hidden bg-[#1a1a1a]">
                    {art.article_featuredImageUrl && (
                      <EditableImg propKey={`article-${art.article_id}`} keywords={art.article_featuredImageUrl} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1.5s] ease-[cubic-bezier(0.16,1,0.3,1)]" />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#080808] to-transparent opacity-60" />
                    <div className="absolute -bottom-4 left-6 z-10 px-4 py-2 bg-[#d4af37] text-[#080808] text-[10px] font-bold uppercase tracking-widest shadow-lg">
                      {ARTICLE_CATEGORY_LABELS[art.article_category]}
                    </div>
                  </div>
                  
                  <div className="p-8 pt-10 flex flex-col flex-1 border-t-0">
                    <h3 className="font-header text-2xl font-bold text-[#f5f5f5] mb-4 line-clamp-2 leading-tight group-hover:text-[#d4af37] transition-colors">{art.article_title}</h3>
                    <p className="font-body text-[#888888] leading-relaxed line-clamp-3 mb-8 flex-1 text-sm">
                      {art.article_excerpt}
                    </p>
                    
                    <div className="flex items-center justify-between pt-6 border-t border-[#1a1a1a] mt-auto">
                      <span className="font-body text-xs text-[#666666] tracking-wider uppercase flex items-center">
                        <Clock className="size-3 mr-2" />
                        {art.article_estimatedReadTime} min read
                      </span>
                      <button 
                        onClick={() => handlers.navigateToBlogDetail(art.article_slug)}
                        className="text-[#f5f5f5] font-body text-xs font-bold uppercase tracking-widest group-hover:text-[#d4af37] transition-colors flex items-center"
                      >
                        Read Article
                        <ArrowRight className="size-3 ml-2" />
                      </button>
                    </div>
                  </div>

                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Section 12: Final Conversion Block */}
      <section className="w-full bg-[#040404] relative overflow-hidden flex items-center justify-center py-32 lg:py-48" data-controller-name="Final Call to Action Block">
        <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E\")" }} />
        <div className="absolute top-0 left-[20%] right-[20%] h-[1px] bg-gradient-to-r from-transparent via-[#f5f5f5]/10 to-transparent" />
        
        <div className="container mx-auto px-8 relative z-10">
          <div className="w-full max-w-4xl mx-auto bg-[#0a0a0a]/80 backdrop-blur-2xl border border-white/5 shadow-[0_48px_100px_-24px_rgba(0,0,0,0.9)] rounded-[8px] p-12 lg:p-24 flex flex-col items-center text-center">
            
            <Shield className="size-12 text-[#d4af37] mb-8" />
            
            <h2 className="font-display text-5xl lg:text-6xl font-extrabold tracking-tight uppercase text-[#f5f5f5] mb-6 leading-tight">
              Begin Your<br/> Journey Today
            </h2>
            
            <p className="font-body text-[#888888] text-lg lg:text-xl max-w-2xl mx-auto leading-relaxed mb-12">
              Experience the ultimate luxury car rental service in Morocco. Discretion, absolute quality, and available 24/7.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 w-full">
              <button 
                onClick={() => window.scrollTo({ top: document.getElementById('booking-dashboard')?.offsetTop, behavior: 'smooth' })}
                className={`${tokenClasses.primaryBtn} w-full sm:w-auto h-[64px] px-12 text-lg`}
              >
                Book Your Car
              </button>
              <button className={`${tokenClasses.ghostBtn} w-full sm:w-auto h-[64px] px-12 text-lg`}>
                Contact Us
              </button>
            </div>
            
          </div>
        </div>
      </section>

    </main>
  );
};
