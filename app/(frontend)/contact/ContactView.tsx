'use client'

import React from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Mail, Clock, Globe, CheckCircle2, AlertCircle } from 'lucide-react';
import EditableImg from "@/@base/EditableImg";
import type { ContactState, ContactHandlers } from '@/frontend/hooks/useContact';

interface Props {
  state: ContactState;
  handlers: ContactHandlers;
}

export const ContactView = ({ state, handlers }: Props) => {
  return (
    <main className="min-h-screen bg-[#080808] text-[#f5f5f5] font-body selection:bg-[#d4af37] selection:text-[#080808]">
      
      {/* 1. Hero Section (Cinematic Introduction) */}
      <section className="w-full bg-[#080808] relative overflow-hidden border-b border-transparent">
        {/* Cinematic Background Layer */}
        <div className="absolute inset-0 z-0">
          <EditableImg 
            propKey="contact-hero-bg" 
            needLargeImage 
            description="A deeply atmospheric, cinematic wide shot of an obscured luxury vehicle driving through a Moroccan desert landscape at midnight. Deep, dark-tinted colors, mysterious and premium." 
            keywords="luxury car midnight morocco cinematic dark" 
            className="w-full h-full object-cover"
          />
          {/* Contrast Overlays */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#080808]/80 via-[#080808]/60 to-[#080808]"></div>
          {/* Cinematic Grain Texture */}
          <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E\")" }}></div>
        </div>

        {/* Content Container */}
        <div className="container mx-auto px-8 py-24 relative z-10 flex flex-col items-center justify-center min-h-[55vh] text-center">
          <nav className="font-body text-xs font-semibold tracking-[0.2em] uppercase text-[#888888] mb-8 flex items-center justify-center gap-3">
            <span className="hover:text-[#f5f5f5] transition-colors cursor-pointer">Home</span>
            <span className="text-[#2a2a2a]">/</span>
            <span className="text-[#d4af37]">Contact Us</span>
          </nav>
          
          <h1 className="font-display text-5xl font-extrabold tracking-tight uppercase text-[#f5f5f5] drop-shadow-[0_4px_12px_#00000099] mb-6">
            Command Your Journey.
          </h1>
          
          <p className="font-body text-base leading-relaxed text-[#e0e0e0] w-full md:w-2/3 lg:w-1/2 mx-auto">
            Reach out to our dedicated concierge team to orchestrate your premium Moroccan rental experience.
          </p>
        </div>
      </section>

      {/* 2. Primary Interaction Section (Contact Interface) */}
      <section className="w-full bg-[#080808] relative overflow-hidden" data-controller-name="contact interface">
        <div className="container mx-auto px-8 py-20 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            
            {/* Left Column: Concierge Information Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-full">
              
              {/* Card 1: Headquarters */}
              <div className="bg-[#111111] border-none rounded-lg p-6 space-y-4 relative overflow-hidden group shadow-[0_24px_48px_-12px_#00000099] hover:shadow-[0_32px_64px_-16px_#000000cc] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] flex flex-col justify-center">
                <div className="size-12 rounded-full bg-[#1a1a1a]/80 flex items-center justify-center text-[#f5f5f5] backdrop-blur-md mb-2 group-hover:text-[#d4af37] group-hover:scale-110 transition-all duration-500">
                  <MapPin className="size-6 stroke-[1.5]" />
                </div>
                <h3 className="font-header text-2xl font-semibold text-[#f5f5f5] line-clamp-1">Headquarters</h3>
                <p className="font-body text-[#888888] text-base leading-relaxed line-clamp-2">Casablanca / Marrakech, Morocco</p>
              </div>

              {/* Card 2: Direct Line */}
              <div className="bg-[#111111] border-none rounded-lg p-6 space-y-4 relative overflow-hidden group shadow-[0_24px_48px_-12px_#00000099] hover:shadow-[0_32px_64px_-16px_#000000cc] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] flex flex-col justify-center">
                <div className="size-12 rounded-full bg-[#1a1a1a]/80 flex items-center justify-center text-[#f5f5f5] backdrop-blur-md mb-2 group-hover:text-[#d4af37] group-hover:scale-110 transition-all duration-500">
                  <Phone className="size-6 stroke-[1.5]" />
                </div>
                <h3 className="font-header text-2xl font-semibold text-[#f5f5f5] line-clamp-1">24/7 Concierge</h3>
                <p className="font-body text-[#e0e0e0] font-medium text-lg leading-relaxed line-clamp-1">+212 500 000 000</p>
              </div>

              {/* Card 3: Digital Dispatch */}
              <div className="bg-[#111111] border-none rounded-lg p-6 space-y-4 relative overflow-hidden group shadow-[0_24px_48px_-12px_#00000099] hover:shadow-[0_32px_64px_-16px_#000000cc] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] flex flex-col justify-center">
                <div className="size-12 rounded-full bg-[#1a1a1a]/80 flex items-center justify-center text-[#f5f5f5] backdrop-blur-md mb-2 group-hover:text-[#d4af37] group-hover:scale-110 transition-all duration-500">
                  <Mail className="size-6 stroke-[1.5]" />
                </div>
                <h3 className="font-header text-2xl font-semibold text-[#f5f5f5] line-clamp-1">Email</h3>
                <p className="font-body text-[#888888] text-base leading-relaxed line-clamp-2 truncate">concierge@mororide.com</p>
              </div>

              {/* Card 4: Operating Hours */}
              <div className="bg-[#111111] border-none rounded-lg p-6 space-y-4 relative overflow-hidden group shadow-[0_24px_48px_-12px_#00000099] hover:shadow-[0_32px_64px_-16px_#000000cc] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] flex flex-col justify-center">
                <div className="size-12 rounded-full bg-[#1a1a1a]/80 flex items-center justify-center text-[#f5f5f5] backdrop-blur-md mb-2 group-hover:text-[#d4af37] group-hover:scale-110 transition-all duration-500">
                  <Clock className="size-6 stroke-[1.5]" />
                </div>
                <h3 className="font-header text-2xl font-semibold text-[#f5f5f5] line-clamp-1">Availability</h3>
                <p className="font-body text-[#888888] text-base leading-relaxed line-clamp-2">Monday - Sunday: 24/7 Premium Support</p>
              </div>
            </div>

            {/* Right Column: Premium Inquiry Form */}
            <div className="bg-[#0a0a0a99] backdrop-blur-[16px] shadow-[inset_0_1px_0_0_#ffffff1a,inset_1px_0_0_0_#ffffff0d] rounded-lg p-8 flex flex-col h-full relative z-20">
              <h2 className="font-header text-3xl font-bold tracking-tight text-[#f5f5f5] mb-8">Send a Secure Inquiry</h2>
              
              <form onSubmit={handlers.handleSubmit} className="flex-1 flex flex-col">
                <fieldset disabled={state.isSubmitting || state.isSuccess} className="space-y-6 flex-1 flex flex-col disabled:opacity-70 disabled:cursor-not-allowed transition-opacity">
                  
                  {/* Row 1 */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="name" className="font-body text-xs font-semibold tracking-[0.2em] uppercase text-[#888888] block truncate">Full Name</label>
                      <Input
                        id="name"
                        placeholder="Enter your full name"
                        value={state.formData.name}
                        onChange={(e) => handlers.handleFormFieldChange('name', e.target.value)}
                        className="bg-[#161616] border-[#2a2a2a] rounded-sm px-5 py-4 text-[#f5f5f5] placeholder:text-[#888888] font-body text-base h-auto focus-visible:ring-[#d4af37] hover:border-[#888888]/50"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="font-body text-xs font-semibold tracking-[0.2em] uppercase text-[#888888] block truncate">Email Address</label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="Enter your email address"
                        value={state.formData.email}
                        onChange={(e) => handlers.handleFormFieldChange('email', e.target.value)}
                        className="bg-[#161616] border-[#2a2a2a] rounded-sm px-5 py-4 text-[#f5f5f5] placeholder:text-[#888888] font-body text-base h-auto focus-visible:ring-[#d4af37] hover:border-[#888888]/50"
                      />
                    </div>
                  </div>

                  {/* Row 2 */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="phone" className="font-body text-xs font-semibold tracking-[0.2em] uppercase text-[#888888] block truncate">Phone Number <span className="text-[#888888]/50 lowercase">(Optional)</span></label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="Enter your phone number"
                        value={state.formData.phone || ''}
                        onChange={(e) => handlers.handleFormFieldChange('phone', e.target.value)}
                        className="bg-[#161616] border-[#2a2a2a] rounded-sm px-5 py-4 text-[#f5f5f5] placeholder:text-[#888888] font-body text-base h-auto focus-visible:ring-[#d4af37] hover:border-[#888888]/50"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="subject" className="font-body text-xs font-semibold tracking-[0.2em] uppercase text-[#888888] block truncate">Subject</label>
                      <Input
                        id="subject"
                        placeholder="Enter inquiry subject"
                        value={state.formData.subject}
                        onChange={(e) => handlers.handleFormFieldChange('subject', e.target.value)}
                        className="bg-[#161616] border-[#2a2a2a] rounded-sm px-5 py-4 text-[#f5f5f5] placeholder:text-[#888888] font-body text-base h-auto focus-visible:ring-[#d4af37] hover:border-[#888888]/50"
                      />
                    </div>
                  </div>

                  {/* Row 3 */}
                  <div className="space-y-2 flex-1 flex flex-col min-h-[160px]">
                    <label htmlFor="message" className="font-body text-xs font-semibold tracking-[0.2em] uppercase text-[#888888] block truncate">Message</label>
                    <Textarea
                      id="message"
                      placeholder="Detail your request..."
                      value={state.formData.message}
                      onChange={(e) => handlers.handleFormFieldChange('message', e.target.value)}
                      className="bg-[#161616] border-[#2a2a2a] rounded-sm px-5 py-4 text-[#f5f5f5] placeholder:text-[#888888] font-body text-base focus-visible:ring-[#d4af37] hover:border-[#888888]/50 flex-1 resize-none min-h-[120px]"
                    />
                  </div>

                  {/* Row 4: Actions & Validation */}
                  <div className="pt-2 flex flex-col gap-4">
                    <Button 
                      type="submit" 
                      disabled={state.isSubmitting || state.isSuccess}
                      className="w-full bg-[#d4af37] text-[#080808] border-none rounded-sm px-8 py-7 font-body font-bold text-base tracking-[0.1em] uppercase transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] whitespace-nowrap hover:bg-[#b8860b] hover:shadow-[0_0_24px_-4px_#d4af3766] hover:scale-[1.01] active:scale-[0.99]"
                    >
                      {state.isSubmitting ? 'Transmitting...' : 'Submit Inquiry'}
                    </Button>

                    {/* Status Slot */}
                    <div className="min-h-[60px] flex flex-col justify-center">
                      {state.error && (
                        <div className="bg-[#8c1c13]/10 border border-[#8c1c13]/30 rounded-sm p-4 flex items-start gap-3 text-[#f5f5f5] animate-in slide-in-from-bottom-2 fade-in duration-300">
                          <AlertCircle className="size-5 text-[#8c1c13] shrink-0 mt-0.5" />
                          <div className="font-body text-sm leading-relaxed">
                            <span className="font-bold text-[#8c1c13] uppercase tracking-wider text-xs mr-2">Error</span>
                            {state.error}
                          </div>
                        </div>
                      )}

                      {state.isSuccess && (
                        <div className="bg-[#d4af37]/10 border border-[#d4af37]/30 rounded-sm p-4 flex items-start gap-3 text-[#f5f5f5] animate-in slide-in-from-bottom-2 fade-in duration-300">
                          <CheckCircle2 className="size-5 text-[#d4af37] shrink-0 mt-0.5" />
                          <div className="font-body text-sm leading-relaxed">
                            <span className="font-bold text-[#d4af37] uppercase tracking-wider text-xs mr-2 block mb-1">Inquiry Sent Successfully</span>
                            <span className="text-[#e0e0e0]">Our concierge team will review your request and contact you shortly.</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                </fieldset>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Global Presence Section (Location Visualizer) */}
      <section className="w-full bg-[#080808] relative overflow-hidden" data-controller-name="global presence">
        {/* Cinematic Map Visual Background */}
        <div className="absolute inset-0 z-0">
          <EditableImg 
            propKey="contact-map-visual" 
            description="A highly stylized, premium static map visual of Morocco rendered in deep obsidian and charcoal tones. Sleek, minimal, high-end geographical representation." 
            keywords="morocco map dark sleek premium charcoal" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/60 to-[#080808] z-10"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#080808] via-transparent to-transparent z-10"></div>
        </div>

        <div className="container mx-auto px-8 py-24 relative z-20 min-h-[500px] flex items-end">
          
          {/* Legend Card */}
          <div className="bg-[#0a0a0a99] backdrop-blur-[16px] shadow-[inset_0_1px_0_0_#ffffff1a,inset_1px_0_0_0_#ffffff0d] rounded-lg p-8 w-full md:w-2/3 lg:w-1/3 border border-[#2a2a2a]/50">
            <header className="mb-8">
              <h2 className="font-header text-3xl font-bold tracking-tight text-[#f5f5f5] flex items-center gap-3">
                <Globe className="size-8 text-[#d4af37] stroke-[1.5]" />
                <span className="truncate">Global Presence</span>
              </h2>
            </header>

            <article className="space-y-6">
              <div>
                <h3 className="font-body text-xs font-semibold tracking-[0.2em] uppercase text-[#888888] mb-4 border-b border-[#2a2a2a] pb-2">
                  Morocco Operations Hub
                </h3>
                <ul className="grid grid-cols-2 gap-x-4 gap-y-4">
                  {['Casablanca', 'Marrakech', 'Tangier', 'Rabat'].map((city) => (
                    <li key={city} className="flex items-center gap-3 text-[#e0e0e0] font-body group">
                      <div className="size-2 rounded-full bg-[#d4af37]/50 shadow-[0_0_12px_#d4af37] group-hover:bg-[#d4af37] transition-colors duration-300 shrink-0 relative">
                        <div className="absolute inset-0 rounded-full bg-[#d4af37] animate-ping opacity-20 group-hover:opacity-40"></div>
                      </div>
                      <span className="truncate text-base group-hover:text-[#f5f5f5] transition-colors">{city}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </div>

        </div>
      </section>

    </main>
  );
};
