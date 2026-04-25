'use client';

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
export const LocationsView = ({
  state,
  handlers
}: Props) => {
  const {
    loading,
    locationsData
  } = state;
  const {
    handleLocationSelect,
    handleBrowseFleetClick
  } = handlers;
  if (loading) {
    return <div className="min-h-[80vh] w-full bg-[#080808] flex items-center justify-center flex-col space-y-6 relative overflow-hidden" data-api-unique-id="locationsview-r00bdebc737fda6b5-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{
        backgroundImage: `url("${NOISE_PATTERN}")`
      }} data-api-unique-id="locationsview-r55c519993be6d331-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView" />
        <div className="size-16 border-2 border-[#2a2a2a] border-t-[#d4af37] rounded-full animate-spin" data-api-unique-id="locationsview-r60683e27a4b904ac-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView"></div>
        <p className="font-body text-[#888888] text-sm font-semibold tracking-[0.2em] uppercase animate-pulse" data-api-unique-id="locationsview-r50185b836f31c1a4-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView">
          Initializing Hub Logistics...
        </p>
      </div>;
  }
  if (!locationsData) {
    return <div className="min-h-[80vh] w-full bg-[#080808] flex items-center justify-center flex-col space-y-6 relative overflow-hidden px-8 text-center" data-api-unique-id="locationsview-rf8c7ef5c5c9a4bdb-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{
        backgroundImage: `url("${NOISE_PATTERN}")`
      }} data-api-unique-id="locationsview-r98d006fabc89f812-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView" />
        <ShieldCheck className="size-16 text-[#8c1c13] opacity-80" strokeWidth={1} data-api-unique-id="locationsview-recb8ba30cb0251f9-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView" />
        <h2 className="font-header text-2xl font-bold tracking-tight text-[#f5f5f5]" data-api-unique-id="locationsview-r1b4dc2cd15831b29-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView">Communication Disrupted</h2>
        <p className="font-body text-[#888888] text-base" data-api-unique-id="locationsview-rb089c2dc70d098d7-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView">Unable to retrieve premier locations at this moment.</p>
        <Button onClick={() => window.location.reload()} className="bg-[#1a1a1a] text-[#e0e0e0] border border-[#2a2a2a] rounded-sm px-8 py-4 font-body font-bold tracking-[0.1em] uppercase mt-4 hover:bg-[#222222] transition-colors" data-api-unique-id="locationsview-r0894ad0e1671da57-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView">
          Re-establish Connection
        </Button>
      </div>;
  }
  return <main className="bg-[#080808] min-h-screen text-[#f5f5f5] selection:bg-[#d4af37] selection:text-[#080808]" data-api-unique-id="locationsview-red6958bc72f1bca0-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView">
      
      {/* 1. Hero Section */}
      <section data-controller-name="Location Selection Hero" className="w-full relative overflow-hidden bg-[#080808]" data-api-unique-id="locationsview-r6a310e76751fb588-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView">
        {/* Background Layer */}
        <div className="absolute inset-0 w-full h-full z-0" data-api-unique-id="locationsview-r6a522244746948b7-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView">
          <EditableImg propKey="locations_hero_bg" needLargeImage={true} description="A breathtaking midnight cinematic shot of a dark luxury SUV parked elegantly on a remote high-altitude Moroccan road, deep atmospheric shadows, subtle glowing headlights illuminating golden dust, cinematic high-end automotive photography style." keywords="midnight morocco luxury car landscape cinematic" data-api-unique-id="locationsview-r2dc2fe80c0a1d134-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView" />
          {/* Overlays to ensure text contrast and mood */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#080808]/80 via-[#080808]/60 to-[#080808] pointer-events-none" data-api-unique-id="locationsview-re8fae8db41d2f149-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView"></div>
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay" style={{
          backgroundImage: `url("${NOISE_PATTERN}")`
        }} data-api-unique-id="locationsview-rcbf8f4880934ab0e-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView" />
        </div>

        {/* Content Container */}
        <div className="container mx-auto px-8 py-24 relative z-10 flex flex-col items-center justify-center text-center min-h-[75vh]" data-api-unique-id="locationsview-r6d00b0d20bca2de1-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView">
          {/* Glassmorphism Floating Frame for Text */}
          <div className="w-full lg:w-[75%] bg-[#0a0a0a99] backdrop-blur-[16px] shadow-[inset_0_1px_0_0_#ffffff1a,inset_1px_0_0_0_#ffffff0d,0_32px_64px_-16px_#000000cc] rounded-lg p-10 md:p-16 flex flex-col items-center border-none" data-api-unique-id="locationsview-r7e8d1de0c397f871-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView">
            <nav className="flex items-center space-x-2 font-body text-xs font-semibold tracking-[0.2em] uppercase text-[#888888] mb-8" data-api-unique-id="locationsview-r1cc67033a895add9-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView">
              <span className="hover:text-[#f5f5f5] cursor-pointer transition-colors" data-api-unique-id="locationsview-r20ce2372feb65d67-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView">Home</span>
              <span data-api-unique-id="locationsview-r4f9e33947ef82c00-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView">/</span>
              <span className="text-[#d4af37]" data-api-unique-id="locationsview-rfe31d08e175c5ea2-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView">Locations</span>
            </nav>
            
            <h1 className="font-display text-4xl md:text-5xl font-extrabold tracking-tight uppercase text-[#f5f5f5] mb-6 drop-shadow-[0_4px_12px_#00000099] leading-tight w-full truncate whitespace-normal break-words line-clamp-2" data-api-unique-id="locationsview-rcf3282d185b4dd7d-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView">
              Command the Moroccan Horizon.
            </h1>
            
            <p className="font-body text-base md:text-lg text-[#e0e0e0] leading-relaxed w-full md:w-[85%] line-clamp-3" data-api-unique-id="locationsview-rab7c52cb7ca711cf-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView">
              Select your starting point. From the midnight glow of Marrakech to the coastal breezes of Casablanca, our premium fleet awaits at Morocco’s most exclusive hubs and dedicated airport terminals.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Primary City Hubs Section */}
      <section data-controller-name="Exclusive City Hubs Grid" className="w-full bg-[#080808] relative overflow-hidden" data-api-unique-id="locationsview-ra207365c4945b978-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{
        backgroundImage: `url("${NOISE_PATTERN}")`
      }} data-api-unique-id="locationsview-r584218ce2a85eb36-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView" />
        
        <div className="container mx-auto px-8 py-20 relative z-10" data-api-unique-id="locationsview-r6f1901c0f8c2c292-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView">
          <div className="flex flex-col mb-16 space-y-4" data-api-unique-id="locationsview-rec986d7c20cdaad8-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView">
            <div className="flex items-center space-x-3" data-api-unique-id="locationsview-rf118bcbec0817dd2-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView">
              <MapPin className="size-6 text-[#d4af37]" data-api-unique-id="locationsview-r3179c7f383e9010c-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView" />
              <h2 className="font-header text-3xl md:text-4xl font-bold tracking-tight text-[#f5f5f5] truncate" data-api-unique-id="locationsview-r492079b0169a1851-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView">
                Exclusive City Hubs
              </h2>
            </div>
            <p className="font-body text-[#888888] text-lg line-clamp-2 w-full lg:w-[60%]" data-api-unique-id="locationsview-r9fb56ceff7823456-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView">
              Begin your journey in Morocco’s premier destinations. Hand-selected environments prepared for immediate vehicle handover.
            </p>
          </div>

          {locationsData.cities.length === 0 ? <div className="w-full bg-[#111111] rounded-lg p-12 text-center border border-[#2a2a2a] flex flex-col items-center justify-center space-y-4" data-api-unique-id="locationsview-r072dd1edaedb0a7f-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView">
              <Map className="size-12 text-[#222222]" data-api-unique-id="locationsview-rf2faa53b5c2cbae1-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView" />
              <p className="font-body text-[#888888] font-semibold tracking-[0.1em] uppercase" data-api-unique-id="locationsview-rce1483c1b19cf0e2-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView">No City Hubs Actively Reporting</p>
            </div> : <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" data-api-unique-id="locationsview-r5293914c964b4ed8-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView">
              {locationsData.cities.map((city: LocationItem, index) => <button key={city.location_id} onClick={() => handleLocationSelect(city.location_id)} className="group relative overflow-hidden bg-[#111111] rounded-lg shadow-[0_24px_48px_-12px_#00000099] hover:shadow-[0_32px_64px_-16px_#000000cc] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] flex flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37] border-none" data-api-unique-id="locationsview-r2e427904b3e84631-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView" data-api-in-loop="1">
                  {/* Image Wrapper for Hover Zoom */}
                  <div className="w-full h-64 relative overflow-hidden bg-[#1a1a1a] flex-shrink-0" data-api-unique-id="locationsview-r5529546c397635fd-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView" data-api-in-loop="1">
                    <div className="absolute inset-0 w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]" data-api-unique-id="locationsview-r702bb56c26bc79d5-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView" data-api-in-loop="1">
                      <EditableImg propKey={`city_img_${city.location_id}`} keywords={city.location_image_url || `morocco ${city.location_city_name} luxury night architecture`} data-api-unique-id="locationsview-r635060c8ff218ce1-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView" data-api-in-loop="1" />
                    </div>
                    {/* Dark gradient overlay for bottom edge blending */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent pointer-events-none" data-api-unique-id="locationsview-rba7ac30d82bd5765-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView" data-api-in-loop="1"></div>
                  </div>
                  
                  {/* Content Area */}
                  <div className="p-6 flex flex-col flex-grow relative z-10 bg-[#111111]" data-api-unique-id="locationsview-r054e81b881021831-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView" data-api-in-loop="1">
                    <span className="font-body text-xs font-semibold tracking-[0.2em] uppercase text-[#d4af37] mb-3 truncate block" data-api-unique-id="locationsview-r5335dd7ba3ddc9ff-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView" data-api-in-loop="1">
                      Airport & City Center
                    </span>
                    <h3 className="font-header text-2xl font-semibold text-[#f5f5f5] mb-2 truncate" data-api-unique-id="locationsview-r2216049a92c82ba1-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView" data-api-in-loop="1" data-api-bind-info={`locationsData.cities-${index}-location_city_name`} data-api-map-var-name='city'>
                      {city.location_city_name}
                    </h3>
                    <p className="font-body text-[#888888] text-sm leading-relaxed line-clamp-2" data-api-unique-id="locationsview-r84aef752130e481a-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView" data-api-in-loop="1">
                      {city.location_short_note || `The definitive gateway to premium Moroccan experiences in ${city.location_city_name}.`}
                    </p>
                  </div>
                </button>)}
            </div>}
        </div>
      </section>

      {/* 3. Dedicated Airport Terminals Section */}
      <section data-controller-name="Airport Terminal Hubs" className="w-full bg-[#080808] relative overflow-hidden" data-api-unique-id="locationsview-r37012e27b466fe2a-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView">
        {/* Deep dark gradient separation */}
        <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-b from-[#000000] to-transparent opacity-50 pointer-events-none" data-api-unique-id="locationsview-r175d53f4c398efac-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView"></div>
        
        <div className="container mx-auto px-8 py-20 relative z-10" data-api-unique-id="locationsview-raac17d06f485df4e-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView">
          <div className="flex flex-col mb-16 space-y-4" data-api-unique-id="locationsview-r125d5724d0936e4a-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView">
            <h2 className="font-header text-3xl md:text-4xl font-bold tracking-tight text-[#f5f5f5] truncate" data-api-unique-id="locationsview-r2395d895b3cec41b-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView">
              Seamless Airport Arrivals
            </h2>
            <p className="font-body text-[#888888] text-lg line-clamp-2 w-full lg:w-[60%]" data-api-unique-id="locationsview-rfff1fec3c26bc8b7-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView">
              Step straight from the tarmac into the driver's seat. VIP meet & greet protocols implemented at all major terminals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" data-api-unique-id="locationsview-ra146153c9bcee8b8-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView">
            {locationsData.airports.map((airport: LocationItem, index) => <button key={airport.location_id} onClick={() => handleLocationSelect(airport.location_id)} className="bg-[#0a0a0a99] backdrop-blur-[16px] shadow-[inset_0_1px_0_0_#ffffff1a,inset_1px_0_0_0_#ffffff0d,0_24px_48px_-12px_#00000099] rounded-lg p-6 flex flex-col items-start group hover:bg-[#111111] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37] border-none text-left relative overflow-hidden h-full min-h-[220px]" data-api-unique-id="locationsview-reb53ab6b010e576f-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView" data-api-in-loop="1">
                {/* Accent Glow on Hover */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#d4af37] opacity-0 group-hover:opacity-5 rounded-full blur-[40px] transition-opacity duration-700 pointer-events-none" data-api-unique-id="locationsview-rf01bed05e2cfbbc0-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView" data-api-in-loop="1"></div>
                
                <div className="flex items-start justify-between w-full mb-6" data-api-unique-id="locationsview-r0049ceff620d128a-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView" data-api-in-loop="1">
                  <div className="size-14 rounded-full bg-[#1a1a1a]/80 border border-[#2a2a2a] flex items-center justify-center text-[#d4af37] backdrop-blur-md shrink-0 group-hover:scale-110 group-hover:border-[#d4af37]/30 transition-all duration-500 shadow-inner" data-api-unique-id="locationsview-r30fa0567edd95d96-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView" data-api-in-loop="1">
                    <Plane className="size-6" strokeWidth={1.5} data-api-unique-id="locationsview-r4b83340691182945-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView" data-api-in-loop="1" />
                  </div>
                  <span className="font-display text-4xl font-extrabold text-[#1a1a1a] group-hover:text-[#222222] transition-colors duration-500 tracking-tighter" data-api-unique-id="locationsview-rb940fd9caee5579c-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView" data-api-in-loop="1">
                    {airport.location_airport_code || 'VIP'}
                  </span>
                </div>
                
                <h3 className="font-header text-xl font-semibold text-[#f5f5f5] mb-2 truncate w-full" data-api-unique-id="locationsview-r0ea51edd4a645549-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView" data-api-in-loop="1">
                  {airport.location_airport_name || airport.location_name}
                </h3>
                <p className="font-body text-[#888888] text-sm line-clamp-2 w-full mt-auto" data-api-unique-id="locationsview-r3bfd3156899f305b-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView" data-api-in-loop="1">
                  {airport.location_short_note || 'Expedited Runway-to-Road Handover Protocol.'}
                </p>
              </button>)}

            {/* VIP Delivery Alignment Filler Card (Static Action to Full Fleet) */}
            <button onClick={handleBrowseFleetClick} className="bg-[#0a0a0a99] backdrop-blur-[16px] shadow-[inset_0_1px_0_0_#d4af3733,inset_1px_0_0_0_#d4af371a,0_24px_48px_-12px_#00000099] rounded-lg p-6 flex flex-col items-start group hover:bg-[#111111] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37] border-none text-left relative overflow-hidden h-full min-h-[220px]" data-api-unique-id="locationsview-r19b8e25e9a6d946f-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView">
              <div className="absolute top-0 right-0 w-40 h-40 bg-[#d4af37] opacity-5 group-hover:opacity-10 rounded-full blur-[50px] transition-opacity duration-700 pointer-events-none" data-api-unique-id="locationsview-rd1b6931f879e1e82-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView"></div>
              
              <div className="flex items-start justify-between w-full mb-6" data-api-unique-id="locationsview-r59f68c3926eea714-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView">
                <div className="size-14 rounded-full bg-[#1a1a1a]/80 border border-[#d4af37]/40 flex items-center justify-center text-[#d4af37] backdrop-blur-md shrink-0 group-hover:scale-110 group-hover:bg-[#d4af37] group-hover:text-[#080808] transition-all duration-500 shadow-[0_0_15px_-3px_#d4af3766]" data-api-unique-id="locationsview-r4048845758a7a1c7-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView">
                  <Crown className="size-6" strokeWidth={1.5} data-api-unique-id="locationsview-r9f1788dc56e67828-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView" />
                </div>
                <span className="font-display text-4xl font-extrabold text-[#d4af37]/10 transition-colors duration-500 tracking-tighter" data-api-unique-id="locationsview-rddacc005a9c9a1c8-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView">
                  V.I.P
                </span>
              </div>
              
              <h3 className="font-header text-xl font-semibold text-[#f5f5f5] mb-2 truncate w-full group-hover:text-[#d4af37] transition-colors" data-api-unique-id="locationsview-r077e5a5a6d53fa9e-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView">
                Bespoke Delivery
              </h3>
              <p className="font-body text-[#888888] text-sm line-clamp-2 w-full mt-auto" data-api-unique-id="locationsview-raca015db27a8393e-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView">
                Vehicle brought directly to any Moroccan Hotel, Private Villa, or specified coordinates.
              </p>
            </button>
          </div>
        </div>
      </section>

      {/* 4. Premium Logistics & Convenience Section */}
      <section data-controller-name="Premium Transport Logistics" className="w-full bg-[#0a0a0a] relative overflow-hidden" data-api-unique-id="locationsview-ra17e89f282c9f0ef-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView">
        {/* Subtle grid pattern for precision feel */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-[0.06] pointer-events-none" data-api-unique-id="locationsview-r288a55ddcf834a04-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView"></div>
        
        <div className="container mx-auto px-8 py-24 relative z-10" data-api-unique-id="locationsview-r428a8aa1b17f0715-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch" data-api-unique-id="locationsview-r38c33ead3a3a82ce-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView">
            
            {/* Left Column (One-Way Rentals) */}
            <div className="bg-[#080808] border border-[#2a2a2a] shadow-[inset_0_1px_0_0_#ffffff0d] rounded-lg p-10 md:p-14 flex flex-col justify-between relative overflow-hidden group" data-api-unique-id="locationsview-r5c5f6571de6cc393-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#ffffff] opacity-[0.02] rounded-full blur-[80px] pointer-events-none" data-api-unique-id="locationsview-r8ead70aa384abdc8-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView"></div>
              
              <div data-api-unique-id="locationsview-rf8f5a8c3dcee517d-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView">
                <Map className="size-10 text-[#888888] mb-8" strokeWidth={1} data-api-unique-id="locationsview-r2cb4cd7db6b82240-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView" />
                <h2 className="font-header text-3xl font-bold text-[#f5f5f5] tracking-tight mb-5 truncate" data-api-unique-id="locationsview-r87e0cb0dfb4fd027-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView">
                  Cross-Country Freedom
                </h2>
                <p className="font-body text-[#888888] leading-relaxed mb-10 line-clamp-4" data-api-unique-id="locationsview-rd8999f441effba9a-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView">
                  Seamless one-way rentals allow you to pick up a luxury vehicle in one city, such as Tangier, and seamlessly return it in another, like Marrakech, without needing to retrace your steps. The ultimate flexibility for expansive itineraries.
                </p>
              </div>

              <ul className="space-y-5 mt-auto" data-api-unique-id="locationsview-r073ccf7ec72ac6de-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView">
                <li className="flex items-center space-x-4" data-api-unique-id="locationsview-rddc38bfb6d78fccc-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView">
                  <div className="size-6 rounded-full bg-[#111111] flex items-center justify-center shrink-0" data-api-unique-id="locationsview-r0ed0d3ef2fd84a88-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView">
                    <CheckCircle className="size-4 text-[#d4af37]" data-api-unique-id="locationsview-r58453f8cac8dfc09-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView" />
                  </div>
                  <span className="font-body text-[#e0e0e0] font-medium truncate" data-api-unique-id="locationsview-r8dd3e574b5a3c89a-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView">Flexible Drop-off Locations</span>
                </li>
                <li className="flex items-center space-x-4" data-api-unique-id="locationsview-re15ca0d3d0591e12-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView">
                  <div className="size-6 rounded-full bg-[#111111] flex items-center justify-center shrink-0" data-api-unique-id="locationsview-ra64efdc334451a39-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView">
                    <CheckCircle className="size-4 text-[#d4af37]" data-api-unique-id="locationsview-r84563528c8601ec3-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView" />
                  </div>
                  <span className="font-body text-[#e0e0e0] font-medium truncate" data-api-unique-id="locationsview-r40e2fd33fdc3cdbc-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView">Transparent Relocation Fees</span>
                </li>
              </ul>
            </div>

            {/* Right Column (Traveler Convenience) */}
            <div className="bg-[#080808] border border-[#2a2a2a] shadow-[inset_0_1px_0_0_#ffffff0d] rounded-lg p-10 md:p-14 flex flex-col justify-between relative overflow-hidden group" data-api-unique-id="locationsview-r1cd7df1138a88da1-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#d4af37] opacity-[0.03] rounded-full blur-[80px] pointer-events-none" data-api-unique-id="locationsview-rfb9ca64905d0dfbf-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView"></div>
              
              <div data-api-unique-id="locationsview-r38ddd6282791e2bf-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView">
                <Clock className="size-10 text-[#888888] mb-8" strokeWidth={1} data-api-unique-id="locationsview-rb9eda22cf7adfb12-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView" />
                <h2 className="font-header text-3xl font-bold text-[#f5f5f5] tracking-tight mb-5 truncate" data-api-unique-id="locationsview-r88d02d34a9d34211-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView">
                  Uncompromised Standards
                </h2>
                <p className="font-body text-[#888888] leading-relaxed mb-10 line-clamp-4" data-api-unique-id="locationsview-r709821b0bc5ef716-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView">
                  Designed for the rigorous expectations of international business executives and discerning tourists. Experience flawless mechanical vehicle preparation, absolute instantaneous availability, and elite English-speaking support networks.
                </p>
              </div>

              <ul className="space-y-5 mt-auto" data-api-unique-id="locationsview-r938c6af8bdcfd980-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView">
                <li className="flex items-center space-x-4" data-api-unique-id="locationsview-r6cb0978a06745ac1-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView">
                  <div className="size-6 rounded-full bg-[#111111] flex items-center justify-center shrink-0" data-api-unique-id="locationsview-r866fd7afec6fd5b7-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView">
                    <CheckCircle className="size-4 text-[#d4af37]" data-api-unique-id="locationsview-r3c23d18b3cf47615-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView" />
                  </div>
                  <span className="font-body text-[#e0e0e0] font-medium truncate" data-api-unique-id="locationsview-r9ecbaa38d5c5ac40-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView">Corporate & Embassy Protocols</span>
                </li>
                <li className="flex items-center space-x-4" data-api-unique-id="locationsview-rb48610525b135f04-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView">
                  <div className="size-6 rounded-full bg-[#111111] flex items-center justify-center shrink-0" data-api-unique-id="locationsview-r6879bc5c29168f86-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView">
                    <CheckCircle className="size-4 text-[#d4af37]" data-api-unique-id="locationsview-r33fac851b1ac06fe-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView" />
                  </div>
                  <span className="font-body text-[#e0e0e0] font-medium truncate" data-api-unique-id="locationsview-r7e1f48d981ca12a5-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView">24/7 Roadside Concierge</span>
                </li>
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* 5. Final CTA Banner */}
      <section data-controller-name="Fleet Browsing Action" className="w-full bg-[#080808] relative overflow-hidden" data-api-unique-id="locationsview-r5b0bb25a555e6196-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView">
        {/* Saturated cinematic glow originating from center */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#d4af3715_0%,_transparent_60%)] pointer-events-none" data-api-unique-id="locationsview-re65c0d68718ea35b-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView" />
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{
        backgroundImage: `url("${NOISE_PATTERN}")`
      }} data-api-unique-id="locationsview-reb8194ae7968cb24-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView" />

        <div className="container mx-auto px-8 py-24 md:py-32 relative z-10 flex flex-col items-center justify-center text-center" data-api-unique-id="locationsview-recd34cd56df38456-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView">
          <div className="w-full bg-[#0a0a0a99] backdrop-blur-[24px] shadow-[inset_0_1px_0_0_#d4af3740,0_32px_64px_-16px_#000000cc] rounded-lg p-12 md:p-20 flex flex-col items-center justify-center border border-[#d4af37]/20 relative overflow-hidden" data-api-unique-id="locationsview-ra6a41ea21bdd7fda-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView">
            
            {/* Inner accent lines */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[30%] h-[1px] bg-gradient-to-r from-transparent via-[#d4af37] to-transparent opacity-50" data-api-unique-id="locationsview-r5fe924eb3f2cc943-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView"></div>
            
            <h2 className="font-header text-4xl md:text-5xl font-bold text-[#f5f5f5] tracking-tight mb-6 truncate w-full" data-api-unique-id="locationsview-r9ac3cf362082cc6a-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView">
              Your Vehicle is Ready.
            </h2>
            
            <p className="font-body text-[#e0e0e0] text-lg mb-10 leading-relaxed w-full md:w-[70%] line-clamp-3" data-api-unique-id="locationsview-r89d10df5e38478bd-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView">
              Select your location or bypass boundaries entirely. Secure your premium vehicle instantly for your Moroccan itinerary and experience unmatched automotive excellence.
            </p>
            
            <Button onClick={handleBrowseFleetClick} className="group inline-flex items-center justify-center bg-[#d4af37] text-[#080808] border-none rounded-sm px-10 py-6 font-body text-base font-bold tracking-[0.1em] uppercase transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#b8860b] hover:shadow-[0_0_32px_-4px_#d4af3766] hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808] active:scale-[0.98]" data-api-unique-id="locationsview-rbefb467546f6a970-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView">
              <span data-api-unique-id="locationsview-rd231f40f3beb2316-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView">Browse Full Fleet</span>
              <ArrowRight className="ml-3 size-5 group-hover:translate-x-1 transition-transform duration-300" strokeWidth={2} data-api-unique-id="locationsview-r2d37549d95e0e1c1-s1989539443" data-api-unique-page-name="src/frontend/components/LocationsView" />
            </Button>
          </div>
        </div>
      </section>

    </main>;
};