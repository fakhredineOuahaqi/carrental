'use client'

import React from 'react';
import { Button } from '@/components/ui/button';
import EditableImg from "@/@base/EditableImg";
import { Check, CalendarClock, Map, Shield, ChevronRight, Loader2 } from 'lucide-react';
import type { ServicesState, ServicesHandlers } from '@/frontend/hooks/useServices';

interface Props {
  state: ServicesState;
  handlers: ServicesHandlers;
}

const NoiseTexture = () => (
  <div 
    className="pointer-events-none absolute inset-0 opacity-[0.03] mix-blend-overlay z-0"
    style={{
      backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
    }}
  />
);

export const ServicesView = ({ state, handlers }: Props) => {
  const { services, isLoading } = state;
  const { handleServiceClick, handleExploreFleetClick, handleContactConciergeClick } = handlers;

  return (
    <main className="w-full bg-[#080808] min-h-screen text-[#f5f5f5] font-body selection:bg-[#d4af37] selection:text-[#080808]">
      
      {/* 1. Hero Section */}
      <section className="w-full relative overflow-hidden bg-[#080808]" data-controller-name="Services Page Presentation">
        <NoiseTexture />
        
        {/* Deep cinematic background */}
        <div className="absolute inset-0 w-full h-full z-0">
          <EditableImg 
            propKey="services-hero-bg"
            needLargeImage={true}
            description="A high-resolution cinematic shot of a luxury top-tier sedan driving through a dramatic Moroccan desert landscape at midnight, illuminated by sharp headlights, highly atmospheric, rich dark tones."
            keywords="moroccan desert midnight luxury car driving cinematic"
            className="w-full h-full object-cover"
          />
          {/* Obsidian heavy tint overlay for absolute text contrast */}
          <div className="absolute inset-0 bg-[#080808]/80 backdrop-blur-[6px]" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#080808]/50 to-[#080808]" />
        </div>

        <div className="container mx-auto px-8 py-24 relative z-10 flex flex-col items-center justify-center min-h-[50vh] text-center">
          <div className="flex items-center gap-3 font-body text-xs font-semibold tracking-[0.2em] uppercase text-[#888888] mb-8">
            <span>Home</span>
            <span className="text-[#d4af37]">/</span>
            <span className="text-[#f5f5f5]">Services</span>
          </div>
          
          <h1 className="font-display text-4xl md:text-5xl font-extrabold tracking-tight uppercase text-[#f5f5f5] mb-6 drop-shadow-[0_4px_12px_#00000099] w-full md:w-[80%] lg:w-[70%] leading-tight truncate">
            UNCOMPROMISING LUXURY <br className="hidden md:block" />& CHAUFFEUR SERVICES
          </h1>
          
          <p className="font-body text-base md:text-lg text-[#e0e0e0] leading-relaxed w-full md:w-[60%] lg:w-[50%] line-clamp-3">
            Elevate your Moroccan journey with our premium fleet, dedicated chauffeurs, and bespoke travel solutions tailored to the highest standards.
          </p>
        </div>
      </section>

      {/* 2. Premium Services Grid Section */}
      <section className="w-full bg-[#080808] relative overflow-hidden" data-controller-name="Premium Fleet Services">
        <NoiseTexture />
        
        <div className="container mx-auto px-8 py-20 relative z-10">
          <div className="flex flex-col items-center text-center mb-16 w-full md:w-[70%] mx-auto">
            <span className="font-body text-xs font-semibold tracking-[0.2em] uppercase text-[#d4af37] mb-4 flex items-center gap-2">
              <span className="w-8 h-px bg-[#d4af37]" /> The Standard <span className="w-8 h-px bg-[#d4af37]" />
            </span>
            <h2 className="font-header text-3xl md:text-4xl font-bold tracking-tight uppercase text-[#f5f5f5] truncate w-full">
              Our Premium Services
            </h2>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((skeleton) => (
                <div key={skeleton} className="bg-[#111111] rounded-lg h-[500px] animate-pulse flex flex-col overflow-hidden">
                  <div className="h-56 bg-[#1a1a1a] w-full" />
                  <div className="p-6 flex flex-col flex-1 gap-4">
                    <div className="h-6 bg-[#1a1a1a] rounded w-2/3" />
                    <div className="h-4 bg-[#1a1a1a] rounded w-full" />
                    <div className="h-4 bg-[#1a1a1a] rounded w-4/5" />
                    <div className="mt-auto h-12 bg-[#1a1a1a] rounded w-full" />
                  </div>
                </div>
              ))}
            </div>
          ) : services.length === 0 ? (
            <div className="w-full py-24 bg-[#111111] rounded-lg border border-[#2a2a2a] flex flex-col items-center justify-center text-center">
              <Shield className="size-12 text-[#2a2a2a] mb-4" />
              <p className="font-body text-lg text-[#888888]">No active services available at the moment.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
              {services.map((service) => (
                <article 
                  key={service.service_id} 
                  id={service.service_slug}
                  className="group relative flex flex-col bg-[#111111] rounded-lg shadow-[0_24px_48px_-12px_#00000099] hover:shadow-[0_32px_64px_-16px_#000000cc] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] overflow-hidden h-full"
                >
                  <header className="relative h-56 w-full overflow-hidden shrink-0">
                    {service.service_imageUrl ? (
                      <div className="w-full h-full transform group-hover:scale-[1.05] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]">
                        <EditableImg 
                          propKey={`service-img-${service.service_id}`}
                          keywords={service.service_imageUrl}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="w-full h-full bg-[#1a1a1a] flex items-center justify-center text-[#2a2a2a]">
                        <Loader2 className="animate-spin size-8" />
                      </div>
                    )}
                    
                    {/* Dark gradient base mapping seamlessly to card body */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/40 to-transparent pointer-events-none" />

                    {/* Floating frosted glass icon container */}
                    <div className="absolute top-5 left-5 size-12 rounded-full bg-[#1a1a1a]/80 backdrop-blur-md flex items-center justify-center text-[#d4af37] shadow-lg border border-[#ffffff1a] overflow-hidden">
                      {service.service_iconUrl ? (
                         <EditableImg 
                           propKey={`service-icon-${service.service_id}`}
                           keywords={service.service_iconUrl}
                           className="w-full h-full object-cover"
                         />
                      ) : (
                        <Shield className="size-6" />
                      )}
                    </div>
                  </header>
                  
                  <div className="p-6 flex flex-col flex-1 min-w-0">
                    <h3 className="font-header text-2xl font-bold text-[#f5f5f5] mb-3 truncate w-full group-hover:text-[#d4af37] transition-colors duration-300">
                      {service.service_title}
                    </h3>
                    
                    <p className="font-body text-base text-[#888888] leading-relaxed line-clamp-3 mb-6 min-h-[4.5rem]">
                      {service.service_description}
                    </p>
                    
                    {/* Benefits List - Truncated to 3 items for grid integrity */}
                    <ul className="space-y-3 mb-8 flex-1">
                      {service.service_benefitsJson?.items?.slice(0, 3).map((benefit, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <Check className="size-5 text-[#d4af37] shrink-0 stroke-[2] mt-0.5" />
                          <span className="font-body text-sm text-[#e0e0e0] leading-snug line-clamp-2 min-w-0 flex-1">
                            {benefit}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <footer className="mt-auto shrink-0 w-full">
                      <Button 
                        onClick={() => handleServiceClick(service.service_slug)}
                        className="w-full bg-[#1a1a1a] text-[#f5f5f5] border border-transparent rounded-sm px-8 py-6 hover:bg-[#d4af37] hover:text-[#080808] hover:shadow-[0_0_24px_-4px_#d4af3766] hover:scale-[1.02] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] font-body font-bold tracking-[0.1em] uppercase group/btn"
                      >
                        Book Service
                        <ChevronRight className="ml-2 size-4 group-hover/btn:translate-x-1 transition-transform" />
                      </Button>
                    </footer>
                  </div>
                  
                  {/* Bottom edge ambient glow on hover */}
                  <div className="absolute bottom-0 left-0 w-full h-1 bg-[#d4af37] opacity-0 group-hover:opacity-100 transition-opacity duration-700 shadow-[0_-8px_16px_#d4af3766]" />
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 3. Service Highlights Strip */}
      <section className="w-full bg-[#080808] relative overflow-hidden" data-controller-name="Service Value Propositions">
        <NoiseTexture />
        
        {/* Inner layout acting as the separator with deep tonal spacing */}
        <div className="container mx-auto px-8 py-20 relative z-10">
          {/* Razor-thin decorative inner highlight simulating the divider */}
          <div className="w-full h-px bg-gradient-to-r from-transparent via-[#2a2a2a] to-transparent mb-20 opacity-50" />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16 items-start">
            
            <article className="flex flex-col items-center text-center group">
              <div className="size-16 rounded-full bg-[#111111] flex items-center justify-center text-[#d4af37] mb-6 shadow-[0_10px_20px_-5px_#00000099] border border-[#ffffff0d] group-hover:scale-110 transition-transform duration-500">
                <CalendarClock className="size-8 stroke-[1.5]" />
              </div>
              <h3 className="font-header text-xl font-bold text-[#f5f5f5] mb-3 uppercase tracking-wide truncate w-full">
                Seamless Scheduling
              </h3>
              <p className="font-body text-base text-[#888888] leading-relaxed line-clamp-3 w-full">
                24/7 delivery and collection across all major Moroccan airports and luxury hotels.
              </p>
            </article>

            <article className="flex flex-col items-center text-center group">
              <div className="size-16 rounded-full bg-[#111111] flex items-center justify-center text-[#d4af37] mb-6 shadow-[0_10px_20px_-5px_#00000099] border border-[#ffffff0d] group-hover:scale-110 transition-transform duration-500">
                <Map className="size-8 stroke-[1.5]" />
              </div>
              <h3 className="font-header text-xl font-bold text-[#f5f5f5] mb-3 uppercase tracking-wide truncate w-full">
                Kingdom-Wide Access
              </h3>
              <p className="font-body text-base text-[#888888] leading-relaxed line-clamp-3 w-full">
                From the bustling streets of Marrakech to the serene dunes of Merzouga.
              </p>
            </article>

            <article className="flex flex-col items-center text-center group">
              <div className="size-16 rounded-full bg-[#111111] flex items-center justify-center text-[#d4af37] mb-6 shadow-[0_10px_20px_-5px_#00000099] border border-[#ffffff0d] group-hover:scale-110 transition-transform duration-500">
                <Shield className="size-8 stroke-[1.5]" />
              </div>
              <h3 className="font-header text-xl font-bold text-[#f5f5f5] mb-3 uppercase tracking-wide truncate w-full">
                White-Glove Support
              </h3>
              <p className="font-body text-base text-[#888888] leading-relaxed line-clamp-3 w-full">
                Dedicated concierge desk and roadside assistance for absolute peace of mind.
              </p>
            </article>

          </div>
        </div>
      </section>

      {/* 4. Final Conversion Banner */}
      <section className="w-full bg-[#080808] relative overflow-hidden" data-controller-name="Bespoke Experience Conversion">
        <NoiseTexture />
        
        <div className="container mx-auto px-8 py-24 relative z-10 flex justify-center">
          
          {/* Floating Glassmorphic Panel */}
          <div className="relative w-full md:w-[85%] lg:w-[75%] rounded-lg bg-[#0a0a0a99] backdrop-blur-[16px] shadow-[inset_0_1px_0_0_#ffffff1a,inset_1px_0_0_0_#ffffff0d,0_32px_64px_-16px_#000000cc] p-10 md:p-16 lg:p-20 text-center overflow-hidden flex flex-col items-center border-none">
            
            {/* Saturated Amber Spotlight Top Center */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] md:w-[600px] h-[150px] md:h-[300px] bg-[#d4af37] rounded-full blur-[100px] md:blur-[120px] opacity-[0.15] pointer-events-none" />

            <div className="relative z-10 flex flex-col items-center w-full">
              <h2 className="font-header text-3xl md:text-4xl lg:text-5xl font-bold text-[#f5f5f5] mb-6 uppercase tracking-tight drop-shadow-lg truncate w-full">
                CURATE YOUR MOROCCAN EXPERIENCE
              </h2>
              
              <p className="font-body text-lg md:text-xl text-[#e0e0e0] mb-10 w-full md:w-[80%] leading-relaxed line-clamp-3">
                Select your ultimate driving machine or allow our concierge to design a bespoke transport itinerary.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6 w-full sm:w-auto">
                <Button 
                  variant="default" 
                  onClick={handleExploreFleetClick}
                  className="w-full sm:w-auto bg-[#d4af37] text-[#080808] border-none rounded-sm px-10 py-7 hover:bg-[#b8860b] hover:shadow-[0_0_24px_-4px_#d4af3766] hover:scale-[1.02] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] font-body font-bold tracking-[0.1em] uppercase text-sm md:text-base whitespace-nowrap"
                >
                  Explore The Fleet
                </Button>
                
                <Button 
                  variant="outline" 
                  onClick={handleContactConciergeClick}
                  className="w-full sm:w-auto bg-transparent text-[#f5f5f5] border-2 border-[#2a2a2a] rounded-sm px-10 py-7 hover:bg-[#1a1a1a] hover:border-[#d4af37] hover:text-[#d4af37] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] font-body font-bold tracking-[0.1em] uppercase text-sm md:text-base whitespace-nowrap"
                >
                  Contact Concierge
                </Button>
              </div>
            </div>

          </div>
        </div>
      </section>

    </main>
  );
}
