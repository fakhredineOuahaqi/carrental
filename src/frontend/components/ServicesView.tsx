'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import EditableImg from "@/@base/EditableImg";
import { Check, CalendarClock, Map, Shield, ChevronRight, Loader2 } from 'lucide-react';
import type { ServicesState, ServicesHandlers } from '@/frontend/hooks/useServices';
interface Props {
  state: ServicesState;
  handlers: ServicesHandlers;
}
const NoiseTexture = () => <div className="pointer-events-none absolute inset-0 opacity-[0.03] mix-blend-overlay z-0" style={{
  backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
}} data-api-unique-id="servicesview-r129554ce41ec837d-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView" />;
export const ServicesView = ({
  state,
  handlers
}: Props) => {
  const {
    services,
    isLoading
  } = state;
  const {
    handleServiceClick,
    handleExploreFleetClick,
    handleContactConciergeClick
  } = handlers;
  /* Extracted array: _items */
  const _items = [1, 2, 3];
  return <main className="w-full bg-[#080808] min-h-screen text-[#f5f5f5] font-body selection:bg-[#d4af37] selection:text-[#080808]" data-api-unique-id="servicesview-r753e6d44534e23f8-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView">
      
      {/* 1. Hero Section */}
      <section className="w-full relative overflow-hidden bg-[#080808]" data-controller-name="Services Page Presentation" data-api-unique-id="servicesview-r5dd5faeb6f0de642-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView">
        <NoiseTexture data-api-unique-id="servicesview-r91cccf03edae9074-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView" />
        
        {/* Deep cinematic background */}
        <div className="absolute inset-0 w-full h-full z-0" data-api-unique-id="servicesview-re67643ec2cab97ad-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView">
          <EditableImg propKey="services-hero-bg" needLargeImage={true} description="A high-resolution cinematic shot of a luxury top-tier sedan driving through a dramatic Moroccan desert landscape at midnight, illuminated by sharp headlights, highly atmospheric, rich dark tones." keywords="moroccan desert midnight luxury car driving cinematic" className="w-full h-full object-cover" data-api-unique-id="servicesview-r3337086832077666-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView" />
          {/* Obsidian heavy tint overlay for absolute text contrast */}
          <div className="absolute inset-0 bg-[#080808]/80 backdrop-blur-[6px]" data-api-unique-id="servicesview-rf7198e563892ef87-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#080808]/50 to-[#080808]" data-api-unique-id="servicesview-r7db1a6f7cd5d14ce-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView" />
        </div>

        <div className="container mx-auto px-8 py-24 relative z-10 flex flex-col items-center justify-center min-h-[50vh] text-center" data-api-unique-id="servicesview-r0fca24b718695286-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView">
          <div className="flex items-center gap-3 font-body text-xs font-semibold tracking-[0.2em] uppercase text-[#888888] mb-8" data-api-unique-id="servicesview-rf48b08a5faa5ce8a-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView">
            <span data-api-unique-id="servicesview-re720512a4eac42d7-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView">Home</span>
            <span className="text-[#d4af37]" data-api-unique-id="servicesview-r09fe99d257212b93-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView">/</span>
            <span className="text-[#f5f5f5]" data-api-unique-id="servicesview-r91c694bb3c5c75f2-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView">Services</span>
          </div>
          
          <h1 className="font-display text-4xl md:text-5xl font-extrabold tracking-tight uppercase text-[#f5f5f5] mb-6 drop-shadow-[0_4px_12px_#00000099] w-full md:w-[80%] lg:w-[70%] leading-tight truncate" data-api-unique-id="servicesview-ra5a087f1df9abfd7-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView">
            UNCOMPROMISING LUXURY <br className="hidden md:block" data-api-unique-id="servicesview-r646f0ea0fa6dedee-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView" />& CHAUFFEUR SERVICES
          </h1>
          
          <p className="font-body text-base md:text-lg text-[#e0e0e0] leading-relaxed w-full md:w-[60%] lg:w-[50%] line-clamp-3" data-api-unique-id="servicesview-r4f4efdd26502aa4e-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView">
            Elevate your Moroccan journey with our premium fleet, dedicated chauffeurs, and bespoke travel solutions tailored to the highest standards.
          </p>
        </div>
      </section>

      {/* 2. Premium Services Grid Section */}
      <section className="w-full bg-[#080808] relative overflow-hidden" data-controller-name="Premium Fleet Services" data-api-unique-id="servicesview-r1a4fa287b675afc7-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView">
        <NoiseTexture data-api-unique-id="servicesview-r69281c680d5e9d8a-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView" />
        
        <div className="container mx-auto px-8 py-20 relative z-10" data-api-unique-id="servicesview-r04bd2850197b9e02-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView">
          <div className="flex flex-col items-center text-center mb-16 w-full md:w-[70%] mx-auto" data-api-unique-id="servicesview-rcea6395c962758e0-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView">
            <span className="font-body text-xs font-semibold tracking-[0.2em] uppercase text-[#d4af37] mb-4 flex items-center gap-2" data-api-unique-id="servicesview-rf4db2723dc963502-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView">
              <span className="w-8 h-px bg-[#d4af37]" data-api-unique-id="servicesview-r41ed5a6d67766285-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView" /> The Standard <span className="w-8 h-px bg-[#d4af37]" data-api-unique-id="servicesview-ra700d91800baa328-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView" />
            </span>
            <h2 className="font-header text-3xl md:text-4xl font-bold tracking-tight uppercase text-[#f5f5f5] truncate w-full" data-api-unique-id="servicesview-r0df79bbab35f039a-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView">
              Our Premium Services
            </h2>
          </div>

          {isLoading ? <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" data-api-unique-id="servicesview-r098f49f5d9d06f0c-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView">
              {_items.map((skeleton, index) => <div key={skeleton} className="bg-[#111111] rounded-lg h-[500px] animate-pulse flex flex-col overflow-hidden" data-api-unique-id="servicesview-r6b6f029036ec5599-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView" data-api-in-loop="1">
                  <div className="h-56 bg-[#1a1a1a] w-full" data-api-unique-id="servicesview-rd7aae0af4c997471-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView" data-api-in-loop="1" />
                  <div className="p-6 flex flex-col flex-1 gap-4" data-api-unique-id="servicesview-rcdebe43d79c30eb1-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView" data-api-in-loop="1">
                    <div className="h-6 bg-[#1a1a1a] rounded w-2/3" data-api-unique-id="servicesview-rb1753a2d71752621-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView" data-api-in-loop="1" />
                    <div className="h-4 bg-[#1a1a1a] rounded w-full" data-api-unique-id="servicesview-reb834774a3c36cb9-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView" data-api-in-loop="1" />
                    <div className="h-4 bg-[#1a1a1a] rounded w-4/5" data-api-unique-id="servicesview-r2932bb596a003a09-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView" data-api-in-loop="1" />
                    <div className="mt-auto h-12 bg-[#1a1a1a] rounded w-full" data-api-unique-id="servicesview-rcb48500e2b9c1806-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView" data-api-in-loop="1" />
                  </div>
                </div>)}
            </div> : services.length === 0 ? <div className="w-full py-24 bg-[#111111] rounded-lg border border-[#2a2a2a] flex flex-col items-center justify-center text-center" data-api-unique-id="servicesview-r7e1e49fd2e0ccb7d-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView">
              <Shield className="size-12 text-[#2a2a2a] mb-4" data-api-unique-id="servicesview-r26f4c92c887bbc3d-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView" />
              <p className="font-body text-lg text-[#888888]" data-api-unique-id="servicesview-rb5659e8bd7ee94a0-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView">No active services available at the moment.</p>
            </div> : <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch" data-api-unique-id="servicesview-r2fd79e00a2c49812-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView">
              {services.map((service, index) => <article key={service.service_id} id={service.service_slug} className="group relative flex flex-col bg-[#111111] rounded-lg shadow-[0_24px_48px_-12px_#00000099] hover:shadow-[0_32px_64px_-16px_#000000cc] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] overflow-hidden h-full" data-api-unique-id="servicesview-r153419ba9644c5b2-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView" data-api-in-loop="1">
                  <header className="relative h-56 w-full overflow-hidden shrink-0" data-api-unique-id="servicesview-r40c2f92d70ce2d84-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView" data-api-in-loop="1">
                    {service.service_imageUrl ? <div className="w-full h-full transform group-hover:scale-[1.05] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]" data-api-unique-id="servicesview-r065aa246504d779c-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView" data-api-in-loop="1">
                        <EditableImg propKey={`service-img-${service.service_id}`} keywords={service.service_imageUrl} className="w-full h-full object-cover" data-api-unique-id="servicesview-r85c0740ea5e9c320-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView" data-api-in-loop="1" />
                      </div> : <div className="w-full h-full bg-[#1a1a1a] flex items-center justify-center text-[#2a2a2a]" data-api-unique-id="servicesview-rd43482a02d0b629a-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView" data-api-in-loop="1">
                        <Loader2 className="animate-spin size-8" data-api-unique-id="servicesview-r47d691ec91f1a9cd-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView" data-api-in-loop="1" />
                      </div>}
                    
                    {/* Dark gradient base mapping seamlessly to card body */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/40 to-transparent pointer-events-none" data-api-unique-id="servicesview-ra8c85a3207b4db07-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView" data-api-in-loop="1" />

                    {/* Floating frosted glass icon container */}
                    <div className="absolute top-5 left-5 size-12 rounded-full bg-[#1a1a1a]/80 backdrop-blur-md flex items-center justify-center text-[#d4af37] shadow-lg border border-[#ffffff1a] overflow-hidden" data-api-unique-id="servicesview-r6183c95dd1638a65-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView" data-api-in-loop="1">
                      {service.service_iconUrl ? <EditableImg propKey={`service-icon-${service.service_id}`} keywords={service.service_iconUrl} className="w-full h-full object-cover" data-api-unique-id="servicesview-r11a707f885b831fd-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView" data-api-in-loop="1" /> : <Shield className="size-6" data-api-unique-id="servicesview-rae32e041ae25b861-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView" data-api-in-loop="1" />}
                    </div>
                  </header>
                  
                  <div className="p-6 flex flex-col flex-1 min-w-0" data-api-unique-id="servicesview-rfea1ba6dfdc198f3-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView" data-api-in-loop="1">
                    <h3 className="font-header text-2xl font-bold text-[#f5f5f5] mb-3 truncate w-full group-hover:text-[#d4af37] transition-colors duration-300" data-api-unique-id="servicesview-rc32b74afc7529839-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView" data-api-in-loop="1" data-api-bind-info={`services-${index}-service_title`} data-api-map-var-name='service'>
                      {service.service_title}
                    </h3>
                    
                    <p className="font-body text-base text-[#888888] leading-relaxed line-clamp-3 mb-6 min-h-[4.5rem]" data-api-unique-id="servicesview-rc7c471952e11d2dc-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView" data-api-in-loop="1" data-api-bind-info={`services-${index}-service_description`} data-api-map-var-name='service'>
                      {service.service_description}
                    </p>
                    
                    {/* Benefits List - Truncated to 3 items for grid integrity */}
                    <ul className="space-y-3 mb-8 flex-1" data-api-unique-id="servicesview-r693ad53a05accaf5-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView" data-api-in-loop="1">
                      {service.service_benefitsJson?.items?.slice(0, 3).map((benefit, index) => <li key={index} className="flex items-start gap-3" data-api-unique-id="servicesview-r3cab3bb01f322c31-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView" data-api-in-loop="1">
                          <Check className="size-5 text-[#d4af37] shrink-0 stroke-[2] mt-0.5" data-api-unique-id="servicesview-ra693a0203deec437-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView" data-api-in-loop="1" />
                          <span className="font-body text-sm text-[#e0e0e0] leading-snug line-clamp-2 min-w-0 flex-1" data-api-unique-id="servicesview-rcc529061e5d281d4-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView" data-api-in-loop="1">
                            {benefit}
                          </span>
                        </li>)}
                    </ul>

                    <footer className="mt-auto shrink-0 w-full" data-api-unique-id="servicesview-r801fc0c1021a15e6-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView" data-api-in-loop="1">
                      <Button onClick={() => handleServiceClick(service.service_slug)} className="w-full bg-[#1a1a1a] text-[#f5f5f5] border border-transparent rounded-sm px-8 py-6 hover:bg-[#d4af37] hover:text-[#080808] hover:shadow-[0_0_24px_-4px_#d4af3766] hover:scale-[1.02] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] font-body font-bold tracking-[0.1em] uppercase group/btn" data-api-unique-id="servicesview-r59159895a4e631d6-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView" data-api-in-loop="1">
                        Book Service
                        <ChevronRight className="ml-2 size-4 group-hover/btn:translate-x-1 transition-transform" data-api-unique-id="servicesview-r5c028ce93b932bba-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView" data-api-in-loop="1" />
                      </Button>
                    </footer>
                  </div>
                  
                  {/* Bottom edge ambient glow on hover */}
                  <div className="absolute bottom-0 left-0 w-full h-1 bg-[#d4af37] opacity-0 group-hover:opacity-100 transition-opacity duration-700 shadow-[0_-8px_16px_#d4af3766]" data-api-unique-id="servicesview-r7dbb37db1431a4cc-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView" data-api-in-loop="1" />
                </article>)}
            </div>}
        </div>
      </section>

      {/* 3. Service Highlights Strip */}
      <section className="w-full bg-[#080808] relative overflow-hidden" data-controller-name="Service Value Propositions" data-api-unique-id="servicesview-r1d48034b39acb6ff-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView">
        <NoiseTexture data-api-unique-id="servicesview-r4ef2f1b73413ae50-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView" />
        
        {/* Inner layout acting as the separator with deep tonal spacing */}
        <div className="container mx-auto px-8 py-20 relative z-10" data-api-unique-id="servicesview-rd964d11e7908dc51-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView">
          {/* Razor-thin decorative inner highlight simulating the divider */}
          <div className="w-full h-px bg-gradient-to-r from-transparent via-[#2a2a2a] to-transparent mb-20 opacity-50" data-api-unique-id="servicesview-r823f147deb42a32f-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView" />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16 items-start" data-api-unique-id="servicesview-r3474badf021af2ff-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView">
            
            <article className="flex flex-col items-center text-center group" data-api-unique-id="servicesview-r80c0e18b611cb9e5-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView">
              <div className="size-16 rounded-full bg-[#111111] flex items-center justify-center text-[#d4af37] mb-6 shadow-[0_10px_20px_-5px_#00000099] border border-[#ffffff0d] group-hover:scale-110 transition-transform duration-500" data-api-unique-id="servicesview-r868a7582aaa1edd2-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView">
                <CalendarClock className="size-8 stroke-[1.5]" data-api-unique-id="servicesview-r496ec1e6ac13c266-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView" />
              </div>
              <h3 className="font-header text-xl font-bold text-[#f5f5f5] mb-3 uppercase tracking-wide truncate w-full" data-api-unique-id="servicesview-r1513a8af8e4b7409-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView">
                Seamless Scheduling
              </h3>
              <p className="font-body text-base text-[#888888] leading-relaxed line-clamp-3 w-full" data-api-unique-id="servicesview-r69e316c4f04030ef-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView">
                24/7 delivery and collection across all major Moroccan airports and luxury hotels.
              </p>
            </article>

            <article className="flex flex-col items-center text-center group" data-api-unique-id="servicesview-r4c7e2ee48bad9104-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView">
              <div className="size-16 rounded-full bg-[#111111] flex items-center justify-center text-[#d4af37] mb-6 shadow-[0_10px_20px_-5px_#00000099] border border-[#ffffff0d] group-hover:scale-110 transition-transform duration-500" data-api-unique-id="servicesview-r516f49a5976eb921-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView">
                <Map className="size-8 stroke-[1.5]" data-api-unique-id="servicesview-r1bc03dd065492947-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView" />
              </div>
              <h3 className="font-header text-xl font-bold text-[#f5f5f5] mb-3 uppercase tracking-wide truncate w-full" data-api-unique-id="servicesview-rbbe862b962afd820-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView">
                Kingdom-Wide Access
              </h3>
              <p className="font-body text-base text-[#888888] leading-relaxed line-clamp-3 w-full" data-api-unique-id="servicesview-rea4233ceeaf5aca1-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView">
                From the bustling streets of Marrakech to the serene dunes of Merzouga.
              </p>
            </article>

            <article className="flex flex-col items-center text-center group" data-api-unique-id="servicesview-r39964dc32c242c7f-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView">
              <div className="size-16 rounded-full bg-[#111111] flex items-center justify-center text-[#d4af37] mb-6 shadow-[0_10px_20px_-5px_#00000099] border border-[#ffffff0d] group-hover:scale-110 transition-transform duration-500" data-api-unique-id="servicesview-r61b0da2cb8044b53-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView">
                <Shield className="size-8 stroke-[1.5]" data-api-unique-id="servicesview-rdc1caf2094b6fa3d-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView" />
              </div>
              <h3 className="font-header text-xl font-bold text-[#f5f5f5] mb-3 uppercase tracking-wide truncate w-full" data-api-unique-id="servicesview-r2b12aa34b8559492-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView">
                White-Glove Support
              </h3>
              <p className="font-body text-base text-[#888888] leading-relaxed line-clamp-3 w-full" data-api-unique-id="servicesview-rb85a8735950945f9-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView">
                Dedicated concierge desk and roadside assistance for absolute peace of mind.
              </p>
            </article>

          </div>
        </div>
      </section>

      {/* 4. Final Conversion Banner */}
      <section className="w-full bg-[#080808] relative overflow-hidden" data-controller-name="Bespoke Experience Conversion" data-api-unique-id="servicesview-r822929dc04bc8c17-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView">
        <NoiseTexture data-api-unique-id="servicesview-r8db5f7d0ecdd9cc4-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView" />
        
        <div className="container mx-auto px-8 py-24 relative z-10 flex justify-center" data-api-unique-id="servicesview-re823667f06e8d5ad-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView">
          
          {/* Floating Glassmorphic Panel */}
          <div className="relative w-full md:w-[85%] lg:w-[75%] rounded-lg bg-[#0a0a0a99] backdrop-blur-[16px] shadow-[inset_0_1px_0_0_#ffffff1a,inset_1px_0_0_0_#ffffff0d,0_32px_64px_-16px_#000000cc] p-10 md:p-16 lg:p-20 text-center overflow-hidden flex flex-col items-center border-none" data-api-unique-id="servicesview-r3d40aae45e3fa26a-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView">
            
            {/* Saturated Amber Spotlight Top Center */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] md:w-[600px] h-[150px] md:h-[300px] bg-[#d4af37] rounded-full blur-[100px] md:blur-[120px] opacity-[0.15] pointer-events-none" data-api-unique-id="servicesview-r509fad332941f8d3-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView" />

            <div className="relative z-10 flex flex-col items-center w-full" data-api-unique-id="servicesview-r11b6519d04499129-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView">
              <h2 className="font-header text-3xl md:text-4xl lg:text-5xl font-bold text-[#f5f5f5] mb-6 uppercase tracking-tight drop-shadow-lg truncate w-full" data-api-unique-id="servicesview-r4db7dfc78babd616-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView">
                CURATE YOUR MOROCCAN EXPERIENCE
              </h2>
              
              <p className="font-body text-lg md:text-xl text-[#e0e0e0] mb-10 w-full md:w-[80%] leading-relaxed line-clamp-3" data-api-unique-id="servicesview-rb33f061a67b6b872-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView">
                Select your ultimate driving machine or allow our concierge to design a bespoke transport itinerary.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6 w-full sm:w-auto" data-api-unique-id="servicesview-rc396ad6e1ede2274-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView">
                <Button variant="default" onClick={handleExploreFleetClick} className="w-full sm:w-auto bg-[#d4af37] text-[#080808] border-none rounded-sm px-10 py-7 hover:bg-[#b8860b] hover:shadow-[0_0_24px_-4px_#d4af3766] hover:scale-[1.02] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] font-body font-bold tracking-[0.1em] uppercase text-sm md:text-base whitespace-nowrap" data-api-unique-id="servicesview-rc1db54d652a20c67-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView">
                  Explore The Fleet
                </Button>
                
                <Button variant="outline" onClick={handleContactConciergeClick} className="w-full sm:w-auto bg-transparent text-[#f5f5f5] border-2 border-[#2a2a2a] rounded-sm px-10 py-7 hover:bg-[#1a1a1a] hover:border-[#d4af37] hover:text-[#d4af37] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] font-body font-bold tracking-[0.1em] uppercase text-sm md:text-base whitespace-nowrap" data-api-unique-id="servicesview-r20e32457fb610eaf-s190999413" data-api-unique-page-name="src/frontend/components/ServicesView">
                  Contact Concierge
                </Button>
              </div>
            </div>

          </div>
        </div>
      </section>

    </main>;
};