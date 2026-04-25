'use client'

import React from 'react';
import type { LocationItem } from '@/frontend/actions/Locations';
import { Button } from "@/components/ui/button";
import type { LocationsState, LocationsHandlers } from '@/frontend/hooks/useLocations';
import EditableImg from "@/@base/EditableImg";
import { Plane, Crown, MapPin, CheckCircle, ArrowRight, ShieldCheck, Map, Clock } from "lucide-react";

interface Props {
  state: LocationsState;
  handlers: LocationsHandlers;
}

const NOISE_PATTERN = "data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E";

export const LocationsView = ({ state, handlers }: Props) => {
  const { loading, locationsData } = state;
  const { handleLocationSelect, handleBrowseFleetClick } = handlers;

  if (loading) {
    return (
      <div className="min-h-[80vh] w-full bg-[#080808] flex items-center justify-center flex-col space-y-6 relative overflow-hidden">
        <div 
          className="absolute inset-0 opacity-[0.03] pointer-events-none" 
          style={{ backgroundImage: `url("${NOISE_PATTERN}")` }}
        />
        <div className="size-16 border-2 border-[#2a2a2a] border-t-[#d4af37] rounded-full animate-spin"></div>
        <p className="font-body text-[#888888] text-sm font-semibold tracking-[0.2em] uppercase animate-pulse">
          Initializing Hub Logistics...
        </p>
      </div>
    );
  }

  if (!locationsData) {
    return (
      <div className="min-h-[80vh] w-full bg-[#080808] flex items-center justify-center flex-col space-y-6 relative overflow-hidden px-8 text-center">
        <div 
          className="absolute inset-0 opacity-[0.03] pointer-events-none" 
          style={{ backgroundImage: `url("${NOISE_PATTERN}")` }}
        />
        <ShieldCheck className="size-16 text-[#8c1c13] opacity-80" strokeWidth={1} />
        <h2 className="font-header text-2xl font-bold tracking-tight text-[#f5f5f5]">Communication Disrupted</h2>
        <p className="font-body text-[#888888] text-base">Unable to retrieve premier locations at this moment.</p>
        <Button 
          onClick={() => window.location.reload()}
          className="bg-[#1a1a1a] text-[#e0e0e0] border border-[#2a2a2a] rounded-sm px-8 py-4 font-body font-bold tracking-[0.1em] uppercase mt-4 hover:bg-[#222222] transition-colors"
        >
          Re-establish Connection
        </Button>
      </div>
    );
  }

  return (
    <main className="bg-[#080808] min-h-screen text-[#f5f5f5] selection:bg-[#d4af37] selection:text-[#080808]">
      
      {/* 1. Hero Section */}
      <section data-controller-name="Location Selection Hero" className="w-full relative overflow-hidden bg-[#080808]">
        {/* Background Layer */}
        <div className="absolute inset-0 w-full h-full z-0">
          <EditableImg 
            propKey="locations_hero_bg" 
            needLargeImage={true}
            description="A breathtaking midnight cinematic shot of a dark luxury SUV parked elegantly on a remote high-altitude Moroccan road, deep atmospheric shadows, subtle glowing headlights illuminating golden dust, cinematic high-end automotive photography style."
            keywords="midnight morocco luxury car landscape cinematic"
          />
          {/* Overlays to ensure text contrast and mood */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#080808]/80 via-[#080808]/60 to-[#080808] pointer-events-none"></div>
          <div 
            className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay" 
            style={{ backgroundImage: `url("${NOISE_PATTERN}")` }}
          />
        </div>

        {/* Content Container */}
        <div className="container mx-auto px-8 py-24 relative z-10 flex flex-col items-center justify-center text-center min-h-[75vh]">
          {/* Glassmorphism Floating Frame for Text */}
          <div className="w-full lg:w-[75%] bg-[#0a0a0a99] backdrop-blur-[16px] shadow-[inset_0_1px_0_0_#ffffff1a,inset_1px_0_0_0_#ffffff0d,0_32px_64px_-16px_#000000cc] rounded-lg p-10 md:p-16 flex flex-col items-center border-none">
            <nav className="flex items-center space-x-2 font-body text-xs font-semibold tracking-[0.2em] uppercase text-[#888888] mb-8">
              <span className="hover:text-[#f5f5f5] cursor-pointer transition-colors">Home</span>
              <span>/</span>
              <span className="text-[#d4af37]">Locations</span>
            </nav>
            
            <h1 className="font-display text-4xl md:text-5xl font-extrabold tracking-tight uppercase text-[#f5f5f5] mb-6 drop-shadow-[0_4px_12px_#00000099] leading-tight w-full truncate whitespace-normal break-words line-clamp-2">
              Command the Moroccan Horizon.
            </h1>
            
            <p className="font-body text-base md:text-lg text-[#e0e0e0] leading-relaxed w-full md:w-[85%] line-clamp-3">
              Select your starting point. From the midnight glow of Marrakech to the coastal breezes of Casablanca, our premium fleet awaits at Morocco’s most exclusive hubs and dedicated airport terminals.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Primary City Hubs Section */}
      <section data-controller-name="Exclusive City Hubs Grid" className="w-full bg-[#080808] relative overflow-hidden">
        <div 
          className="absolute inset-0 opacity-[0.03] pointer-events-none" 
          style={{ backgroundImage: `url("${NOISE_PATTERN}")` }}
        />
        
        <div className="container mx-auto px-8 py-20 relative z-10">
          <div className="flex flex-col mb-16 space-y-4">
            <div className="flex items-center space-x-3">
              <MapPin className="size-6 text-[#d4af37]" />
              <h2 className="font-header text-3xl md:text-4xl font-bold tracking-tight text-[#f5f5f5] truncate">
                Exclusive City Hubs
              </h2>
            </div>
            <p className="font-body text-[#888888] text-lg line-clamp-2 w-full lg:w-[60%]">
              Begin your journey in Morocco’s premier destinations. Hand-selected environments prepared for immediate vehicle handover.
            </p>
          </div>

          {locationsData.cities.length === 0 ? (
            <div className="w-full bg-[#111111] rounded-lg p-12 text-center border border-[#2a2a2a] flex flex-col items-center justify-center space-y-4">
              <Map className="size-12 text-[#222222]" />
              <p className="font-body text-[#888888] font-semibold tracking-[0.1em] uppercase">No City Hubs Actively Reporting</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {locationsData.cities.map((city: LocationItem) => (
                <button 
                  key={city.location_id}
                  onClick={() => handleLocationSelect(city.location_id)}
                  className="group relative overflow-hidden bg-[#111111] rounded-lg shadow-[0_24px_48px_-12px_#00000099] hover:shadow-[0_32px_64px_-16px_#000000cc] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] flex flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37] border-none"
                >
                  {/* Image Wrapper for Hover Zoom */}
                  <div className="w-full h-64 relative overflow-hidden bg-[#1a1a1a] flex-shrink-0">
                    <div className="absolute inset-0 w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]">
                      <EditableImg 
                        propKey={`city_img_${city.location_id}`}
                        keywords={city.location_image_url || `morocco ${city.location_city_name} luxury night architecture`}
                      />
                    </div>
                    {/* Dark gradient overlay for bottom edge blending */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent pointer-events-none"></div>
                  </div>
                  
                  {/* Content Area */}
                  <div className="p-6 flex flex-col flex-grow relative z-10 bg-[#111111]">
                    <span className="font-body text-xs font-semibold tracking-[0.2em] uppercase text-[#d4af37] mb-3 truncate block">
                      Airport & City Center
                    </span>
                    <h3 className="font-header text-2xl font-semibold text-[#f5f5f5] mb-2 truncate">
                      {city.location_city_name}
                    </h3>
                    <p className="font-body text-[#888888] text-sm leading-relaxed line-clamp-2">
                      {city.location_short_note || `The definitive gateway to premium Moroccan experiences in ${city.location_city_name}.`}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 3. Dedicated Airport Terminals Section */}
      <section data-controller-name="Airport Terminal Hubs" className="w-full bg-[#080808] relative overflow-hidden">
        {/* Deep dark gradient separation */}
        <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-b from-[#000000] to-transparent opacity-50 pointer-events-none"></div>
        
        <div className="container mx-auto px-8 py-20 relative z-10">
          <div className="flex flex-col mb-16 space-y-4">
            <h2 className="font-header text-3xl md:text-4xl font-bold tracking-tight text-[#f5f5f5] truncate">
              Seamless Airport Arrivals
            </h2>
            <p className="font-body text-[#888888] text-lg line-clamp-2 w-full lg:w-[60%]">
              Step straight from the tarmac into the driver's seat. VIP meet & greet protocols implemented at all major terminals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {locationsData.airports.map((airport: LocationItem) => (
              <button 
                key={airport.location_id}
                onClick={() => handleLocationSelect(airport.location_id)}
                className="bg-[#0a0a0a99] backdrop-blur-[16px] shadow-[inset_0_1px_0_0_#ffffff1a,inset_1px_0_0_0_#ffffff0d,0_24px_48px_-12px_#00000099] rounded-lg p-6 flex flex-col items-start group hover:bg-[#111111] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37] border-none text-left relative overflow-hidden h-full min-h-[220px]"
              >
                {/* Accent Glow on Hover */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#d4af37] opacity-0 group-hover:opacity-5 rounded-full blur-[40px] transition-opacity duration-700 pointer-events-none"></div>
                
                <div className="flex items-start justify-between w-full mb-6">
                  <div className="size-14 rounded-full bg-[#1a1a1a]/80 border border-[#2a2a2a] flex items-center justify-center text-[#d4af37] backdrop-blur-md shrink-0 group-hover:scale-110 group-hover:border-[#d4af37]/30 transition-all duration-500 shadow-inner">
                    <Plane className="size-6" strokeWidth={1.5} />
                  </div>
                  <span className="font-display text-4xl font-extrabold text-[#1a1a1a] group-hover:text-[#222222] transition-colors duration-500 tracking-tighter">
                    {airport.location_airport_code || 'VIP'}
                  </span>
                </div>
                
                <h3 className="font-header text-xl font-semibold text-[#f5f5f5] mb-2 truncate w-full">
                  {airport.location_airport_name || airport.location_name}
                </h3>
                <p className="font-body text-[#888888] text-sm line-clamp-2 w-full mt-auto">
                  {airport.location_short_note || 'Expedited Runway-to-Road Handover Protocol.'}
                </p>
              </button>
            ))}

            {/* VIP Delivery Alignment Filler Card (Static Action to Full Fleet) */}
            <button 
              onClick={handleBrowseFleetClick}
              className="bg-[#0a0a0a99] backdrop-blur-[16px] shadow-[inset_0_1px_0_0_#d4af3733,inset_1px_0_0_0_#d4af371a,0_24px_48px_-12px_#00000099] rounded-lg p-6 flex flex-col items-start group hover:bg-[#111111] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37] border-none text-left relative overflow-hidden h-full min-h-[220px]"
            >
              <div className="absolute top-0 right-0 w-40 h-40 bg-[#d4af37] opacity-5 group-hover:opacity-10 rounded-full blur-[50px] transition-opacity duration-700 pointer-events-none"></div>
              
              <div className="flex items-start justify-between w-full mb-6">
                <div className="size-14 rounded-full bg-[#1a1a1a]/80 border border-[#d4af37]/40 flex items-center justify-center text-[#d4af37] backdrop-blur-md shrink-0 group-hover:scale-110 group-hover:bg-[#d4af37] group-hover:text-[#080808] transition-all duration-500 shadow-[0_0_15px_-3px_#d4af3766]">
                  <Crown className="size-6" strokeWidth={1.5} />
                </div>
                <span className="font-display text-4xl font-extrabold text-[#d4af37]/10 transition-colors duration-500 tracking-tighter">
                  V.I.P
                </span>
              </div>
              
              <h3 className="font-header text-xl font-semibold text-[#f5f5f5] mb-2 truncate w-full group-hover:text-[#d4af37] transition-colors">
                Bespoke Delivery
              </h3>
              <p className="font-body text-[#888888] text-sm line-clamp-2 w-full mt-auto">
                Vehicle brought directly to any Moroccan Hotel, Private Villa, or specified coordinates.
              </p>
            </button>
          </div>
        </div>
      </section>

      {/* 4. Premium Logistics & Convenience Section */}
      <section data-controller-name="Premium Transport Logistics" className="w-full bg-[#0a0a0a] relative overflow-hidden">
        {/* Subtle grid pattern for precision feel */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-[0.06] pointer-events-none"></div>
        
        <div className="container mx-auto px-8 py-24 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">
            
            {/* Left Column (One-Way Rentals) */}
            <div className="bg-[#080808] border border-[#2a2a2a] shadow-[inset_0_1px_0_0_#ffffff0d] rounded-lg p-10 md:p-14 flex flex-col justify-between relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#ffffff] opacity-[0.02] rounded-full blur-[80px] pointer-events-none"></div>
              
              <div>
                <Map className="size-10 text-[#888888] mb-8" strokeWidth={1} />
                <h2 className="font-header text-3xl font-bold text-[#f5f5f5] tracking-tight mb-5 truncate">
                  Cross-Country Freedom
                </h2>
                <p className="font-body text-[#888888] leading-relaxed mb-10 line-clamp-4">
                  Seamless one-way rentals allow you to pick up a luxury vehicle in one city, such as Tangier, and seamlessly return it in another, like Marrakech, without needing to retrace your steps. The ultimate flexibility for expansive itineraries.
                </p>
              </div>

              <ul className="space-y-5 mt-auto">
                <li className="flex items-center space-x-4">
                  <div className="size-6 rounded-full bg-[#111111] flex items-center justify-center shrink-0">
                    <CheckCircle className="size-4 text-[#d4af37]" />
                  </div>
                  <span className="font-body text-[#e0e0e0] font-medium truncate">Flexible Drop-off Locations</span>
                </li>
                <li className="flex items-center space-x-4">
                  <div className="size-6 rounded-full bg-[#111111] flex items-center justify-center shrink-0">
                    <CheckCircle className="size-4 text-[#d4af37]" />
                  </div>
                  <span className="font-body text-[#e0e0e0] font-medium truncate">Transparent Relocation Fees</span>
                </li>
              </ul>
            </div>

            {/* Right Column (Traveler Convenience) */}
            <div className="bg-[#080808] border border-[#2a2a2a] shadow-[inset_0_1px_0_0_#ffffff0d] rounded-lg p-10 md:p-14 flex flex-col justify-between relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#d4af37] opacity-[0.03] rounded-full blur-[80px] pointer-events-none"></div>
              
              <div>
                <Clock className="size-10 text-[#888888] mb-8" strokeWidth={1} />
                <h2 className="font-header text-3xl font-bold text-[#f5f5f5] tracking-tight mb-5 truncate">
                  Uncompromised Standards
                </h2>
                <p className="font-body text-[#888888] leading-relaxed mb-10 line-clamp-4">
                  Designed for the rigorous expectations of international business executives and discerning tourists. Experience flawless mechanical vehicle preparation, absolute instantaneous availability, and elite English-speaking support networks.
                </p>
              </div>

              <ul className="space-y-5 mt-auto">
                <li className="flex items-center space-x-4">
                  <div className="size-6 rounded-full bg-[#111111] flex items-center justify-center shrink-0">
                    <CheckCircle className="size-4 text-[#d4af37]" />
                  </div>
                  <span className="font-body text-[#e0e0e0] font-medium truncate">Corporate & Embassy Protocols</span>
                </li>
                <li className="flex items-center space-x-4">
                  <div className="size-6 rounded-full bg-[#111111] flex items-center justify-center shrink-0">
                    <CheckCircle className="size-4 text-[#d4af37]" />
                  </div>
                  <span className="font-body text-[#e0e0e0] font-medium truncate">24/7 Roadside Concierge</span>
                </li>
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* 5. Final CTA Banner */}
      <section data-controller-name="Fleet Browsing Action" className="w-full bg-[#080808] relative overflow-hidden">
        {/* Saturated cinematic glow originating from center */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#d4af3715_0%,_transparent_60%)] pointer-events-none" />
        <div 
          className="absolute inset-0 opacity-[0.03] pointer-events-none" 
          style={{ backgroundImage: `url("${NOISE_PATTERN}")` }}
        />

        <div className="container mx-auto px-8 py-24 md:py-32 relative z-10 flex flex-col items-center justify-center text-center">
          <div className="w-full bg-[#0a0a0a99] backdrop-blur-[24px] shadow-[inset_0_1px_0_0_#d4af3740,0_32px_64px_-16px_#000000cc] rounded-lg p-12 md:p-20 flex flex-col items-center justify-center border border-[#d4af37]/20 relative overflow-hidden">
            
            {/* Inner accent lines */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[30%] h-[1px] bg-gradient-to-r from-transparent via-[#d4af37] to-transparent opacity-50"></div>
            
            <h2 className="font-header text-4xl md:text-5xl font-bold text-[#f5f5f5] tracking-tight mb-6 truncate w-full">
              Your Vehicle is Ready.
            </h2>
            
            <p className="font-body text-[#e0e0e0] text-lg mb-10 leading-relaxed w-full md:w-[70%] line-clamp-3">
              Select your location or bypass boundaries entirely. Secure your premium vehicle instantly for your Moroccan itinerary and experience unmatched automotive excellence.
            </p>
            
            <Button 
              onClick={handleBrowseFleetClick}
              className="group inline-flex items-center justify-center bg-[#d4af37] text-[#080808] border-none rounded-sm px-10 py-6 font-body text-base font-bold tracking-[0.1em] uppercase transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#b8860b] hover:shadow-[0_0_32px_-4px_#d4af3766] hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808] active:scale-[0.98]"
            >
              <span>Browse Full Fleet</span>
              <ArrowRight className="ml-3 size-5 group-hover:translate-x-1 transition-transform duration-300" strokeWidth={2} />
            </Button>
          </div>
        </div>
      </section>

    </main>
  );
};
