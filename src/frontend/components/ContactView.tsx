'use client';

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
export const ContactView = ({
  state,
  handlers
}: Props) => {
  /* Extracted array: _items */
  const _items = ['Casablanca', 'Marrakech', 'Tangier', 'Rabat'];
  return <main className="min-h-screen bg-[#080808] text-[#f5f5f5] font-body selection:bg-[#d4af37] selection:text-[#080808]" data-api-unique-id="contactview-r0f90cac5eeed85d2-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView">
      
      {/* 1. Hero Section (Cinematic Introduction) */}
      <section className="w-full bg-[#080808] relative overflow-hidden border-b border-transparent" data-api-unique-id="contactview-r7a9b98a3cf937560-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView">
        {/* Cinematic Background Layer */}
        <div className="absolute inset-0 z-0" data-api-unique-id="contactview-r5144f09f8ff3f911-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView">
          <EditableImg propKey="contact-hero-bg" needLargeImage description="A deeply atmospheric, cinematic wide shot of an obscured luxury vehicle driving through a Moroccan desert landscape at midnight. Deep, dark-tinted colors, mysterious and premium." keywords="luxury car midnight morocco cinematic dark" className="w-full h-full object-cover" data-api-unique-id="contactview-r5caa0eaef35a3f58-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView" />
          {/* Contrast Overlays */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#080808]/80 via-[#080808]/60 to-[#080808]" data-api-unique-id="contactview-r14962941f41c1859-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView"></div>
          {/* Cinematic Grain Texture */}
          <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{
          backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E\")"
        }} data-api-unique-id="contactview-rcf8cb54c8ca54115-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView"></div>
        </div>

        {/* Content Container */}
        <div className="container mx-auto px-8 py-24 relative z-10 flex flex-col items-center justify-center min-h-[55vh] text-center" data-api-unique-id="contactview-r4ad453ff5d492dbd-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView">
          <nav className="font-body text-xs font-semibold tracking-[0.2em] uppercase text-[#888888] mb-8 flex items-center justify-center gap-3" data-api-unique-id="contactview-rc02422721b8d853d-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView">
            <span className="hover:text-[#f5f5f5] transition-colors cursor-pointer" data-api-unique-id="contactview-rc16ec033c473ba7d-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView">Home</span>
            <span className="text-[#2a2a2a]" data-api-unique-id="contactview-rcd0e44f8169dff12-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView">/</span>
            <span className="text-[#d4af37]" data-api-unique-id="contactview-r857e6127d9baaea0-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView">Contact Us</span>
          </nav>
          
          <h1 className="font-display text-5xl font-extrabold tracking-tight uppercase text-[#f5f5f5] drop-shadow-[0_4px_12px_#00000099] mb-6" data-api-unique-id="contactview-rf24e6fa3e0be3b04-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView">
            Command Your Journey.
          </h1>
          
          <p className="font-body text-base leading-relaxed text-[#e0e0e0] w-full md:w-2/3 lg:w-1/2 mx-auto" data-api-unique-id="contactview-r06cb31b1f299d75f-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView">
            Reach out to our dedicated concierge team to orchestrate your premium Moroccan rental experience.
          </p>
        </div>
      </section>

      {/* 2. Primary Interaction Section (Contact Interface) */}
      <section className="w-full bg-[#080808] relative overflow-hidden" data-controller-name="contact interface" data-api-unique-id="contactview-rbf1b30d38d535983-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView">
        <div className="container mx-auto px-8 py-20 relative z-10" data-api-unique-id="contactview-rfd99449c7a2e0b4c-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch" data-api-unique-id="contactview-r8052adb963c57dda-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView">
            
            {/* Left Column: Concierge Information Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-full" data-api-unique-id="contactview-rc48cbb5bc5aa295f-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView">
              
              {/* Card 1: Headquarters */}
              <div className="bg-[#111111] border-none rounded-lg p-6 space-y-4 relative overflow-hidden group shadow-[0_24px_48px_-12px_#00000099] hover:shadow-[0_32px_64px_-16px_#000000cc] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] flex flex-col justify-center" data-api-unique-id="contactview-r6f84ef6c8f449798-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView">
                <div className="size-12 rounded-full bg-[#1a1a1a]/80 flex items-center justify-center text-[#f5f5f5] backdrop-blur-md mb-2 group-hover:text-[#d4af37] group-hover:scale-110 transition-all duration-500" data-api-unique-id="contactview-r59233140bf824e6e-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView">
                  <MapPin className="size-6 stroke-[1.5]" data-api-unique-id="contactview-r0f83bbcdcf709d41-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView" />
                </div>
                <h3 className="font-header text-2xl font-semibold text-[#f5f5f5] line-clamp-1" data-api-unique-id="contactview-rb877b16b65445db6-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView">Headquarters</h3>
                <p className="font-body text-[#888888] text-base leading-relaxed line-clamp-2" data-api-unique-id="contactview-r81cbb49708c1bcda-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView">Casablanca / Marrakech, Morocco</p>
              </div>

              {/* Card 2: Direct Line */}
              <div className="bg-[#111111] border-none rounded-lg p-6 space-y-4 relative overflow-hidden group shadow-[0_24px_48px_-12px_#00000099] hover:shadow-[0_32px_64px_-16px_#000000cc] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] flex flex-col justify-center" data-api-unique-id="contactview-r48f7fbc762dab471-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView">
                <div className="size-12 rounded-full bg-[#1a1a1a]/80 flex items-center justify-center text-[#f5f5f5] backdrop-blur-md mb-2 group-hover:text-[#d4af37] group-hover:scale-110 transition-all duration-500" data-api-unique-id="contactview-rbb5668cade93fd1d-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView">
                  <Phone className="size-6 stroke-[1.5]" data-api-unique-id="contactview-rff682f96c254c56c-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView" />
                </div>
                <h3 className="font-header text-2xl font-semibold text-[#f5f5f5] line-clamp-1" data-api-unique-id="contactview-r79200252fafe3a0d-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView">24/7 Concierge</h3>
                <p className="font-body text-[#e0e0e0] font-medium text-lg leading-relaxed line-clamp-1" data-api-unique-id="contactview-r1a5fc2642a89de37-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView">+212 500 000 000</p>
              </div>

              {/* Card 3: Digital Dispatch */}
              <div className="bg-[#111111] border-none rounded-lg p-6 space-y-4 relative overflow-hidden group shadow-[0_24px_48px_-12px_#00000099] hover:shadow-[0_32px_64px_-16px_#000000cc] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] flex flex-col justify-center" data-api-unique-id="contactview-rb40ffb89e3888c59-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView">
                <div className="size-12 rounded-full bg-[#1a1a1a]/80 flex items-center justify-center text-[#f5f5f5] backdrop-blur-md mb-2 group-hover:text-[#d4af37] group-hover:scale-110 transition-all duration-500" data-api-unique-id="contactview-re2575ae2e65a64d9-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView">
                  <Mail className="size-6 stroke-[1.5]" data-api-unique-id="contactview-rfc37989c7209b3c6-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView" />
                </div>
                <h3 className="font-header text-2xl font-semibold text-[#f5f5f5] line-clamp-1" data-api-unique-id="contactview-r9047584bd9697f22-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView">Email</h3>
                <p className="font-body text-[#888888] text-base leading-relaxed line-clamp-2 truncate" data-api-unique-id="contactview-r84e6337b128238ab-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView">concierge@mororide.com</p>
              </div>

              {/* Card 4: Operating Hours */}
              <div className="bg-[#111111] border-none rounded-lg p-6 space-y-4 relative overflow-hidden group shadow-[0_24px_48px_-12px_#00000099] hover:shadow-[0_32px_64px_-16px_#000000cc] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] flex flex-col justify-center" data-api-unique-id="contactview-re3f04434352bdbb7-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView">
                <div className="size-12 rounded-full bg-[#1a1a1a]/80 flex items-center justify-center text-[#f5f5f5] backdrop-blur-md mb-2 group-hover:text-[#d4af37] group-hover:scale-110 transition-all duration-500" data-api-unique-id="contactview-r34330cdadae9fb93-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView">
                  <Clock className="size-6 stroke-[1.5]" data-api-unique-id="contactview-r58befee4351a68cf-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView" />
                </div>
                <h3 className="font-header text-2xl font-semibold text-[#f5f5f5] line-clamp-1" data-api-unique-id="contactview-r35e358d2ca1a2907-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView">Availability</h3>
                <p className="font-body text-[#888888] text-base leading-relaxed line-clamp-2" data-api-unique-id="contactview-ra2ac457ec19d2e89-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView">Monday - Sunday: 24/7 Premium Support</p>
              </div>
            </div>

            {/* Right Column: Premium Inquiry Form */}
            <div className="bg-[#0a0a0a99] backdrop-blur-[16px] shadow-[inset_0_1px_0_0_#ffffff1a,inset_1px_0_0_0_#ffffff0d] rounded-lg p-8 flex flex-col h-full relative z-20" data-api-unique-id="contactview-r049bfdba54adf40b-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView">
              <h2 className="font-header text-3xl font-bold tracking-tight text-[#f5f5f5] mb-8" data-api-unique-id="contactview-r4930173c51fa8b09-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView">Send a Secure Inquiry</h2>
              
              <form onSubmit={handlers.handleSubmit} className="flex-1 flex flex-col" data-api-unique-id="contactview-r8b06fd83fd0f63fe-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView">
                <fieldset disabled={state.isSubmitting || state.isSuccess} className="space-y-6 flex-1 flex flex-col disabled:opacity-70 disabled:cursor-not-allowed transition-opacity" data-api-unique-id="contactview-r5b7cb116f07e9504-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView">
                  
                  {/* Row 1 */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6" data-api-unique-id="contactview-r292ef62a4e6bcf7f-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView">
                    <div className="space-y-2" data-api-unique-id="contactview-rc1523850bc7fb3cc-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView">
                      <label htmlFor="name" className="font-body text-xs font-semibold tracking-[0.2em] uppercase text-[#888888] block truncate" data-api-unique-id="contactview-r4e5a87886e0d7dff-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView">Full Name</label>
                      <Input id="name" placeholder="Enter your full name" value={state.formData.name} onChange={e => handlers.handleFormFieldChange('name', e.target.value)} className="bg-[#161616] border-[#2a2a2a] rounded-sm px-5 py-4 text-[#f5f5f5] placeholder:text-[#888888] font-body text-base h-auto focus-visible:ring-[#d4af37] hover:border-[#888888]/50" data-api-unique-id="contactview-r5116b30c9bda4302-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView" />
                    </div>
                    <div className="space-y-2" data-api-unique-id="contactview-r120bd00a43da8729-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView">
                      <label htmlFor="email" className="font-body text-xs font-semibold tracking-[0.2em] uppercase text-[#888888] block truncate" data-api-unique-id="contactview-r8f513473d8f24024-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView">Email Address</label>
                      <Input id="email" type="email" placeholder="Enter your email address" value={state.formData.email} onChange={e => handlers.handleFormFieldChange('email', e.target.value)} className="bg-[#161616] border-[#2a2a2a] rounded-sm px-5 py-4 text-[#f5f5f5] placeholder:text-[#888888] font-body text-base h-auto focus-visible:ring-[#d4af37] hover:border-[#888888]/50" data-api-unique-id="contactview-r0975878c51dc02de-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView" />
                    </div>
                  </div>

                  {/* Row 2 */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6" data-api-unique-id="contactview-rc69cb46ef5c4c88a-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView">
                    <div className="space-y-2" data-api-unique-id="contactview-rc2c0b32215cecab4-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView">
                      <label htmlFor="phone" className="font-body text-xs font-semibold tracking-[0.2em] uppercase text-[#888888] block truncate" data-api-unique-id="contactview-r9b2fad0ba83c559a-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView">Phone Number <span className="text-[#888888]/50 lowercase" data-api-unique-id="contactview-r335744514e784e39-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView">(Optional)</span></label>
                      <Input id="phone" type="tel" placeholder="Enter your phone number" value={state.formData.phone || ''} onChange={e => handlers.handleFormFieldChange('phone', e.target.value)} className="bg-[#161616] border-[#2a2a2a] rounded-sm px-5 py-4 text-[#f5f5f5] placeholder:text-[#888888] font-body text-base h-auto focus-visible:ring-[#d4af37] hover:border-[#888888]/50" data-api-unique-id="contactview-ra0235c2b85d9b68e-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView" />
                    </div>
                    <div className="space-y-2" data-api-unique-id="contactview-r96e68335d64c9357-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView">
                      <label htmlFor="subject" className="font-body text-xs font-semibold tracking-[0.2em] uppercase text-[#888888] block truncate" data-api-unique-id="contactview-rf5ce0c11743b6c91-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView">Subject</label>
                      <Input id="subject" placeholder="Enter inquiry subject" value={state.formData.subject} onChange={e => handlers.handleFormFieldChange('subject', e.target.value)} className="bg-[#161616] border-[#2a2a2a] rounded-sm px-5 py-4 text-[#f5f5f5] placeholder:text-[#888888] font-body text-base h-auto focus-visible:ring-[#d4af37] hover:border-[#888888]/50" data-api-unique-id="contactview-rc364c13b8ed62a86-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView" />
                    </div>
                  </div>

                  {/* Row 3 */}
                  <div className="space-y-2 flex-1 flex flex-col min-h-[160px]" data-api-unique-id="contactview-r968ef97491029ae9-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView">
                    <label htmlFor="message" className="font-body text-xs font-semibold tracking-[0.2em] uppercase text-[#888888] block truncate" data-api-unique-id="contactview-r40727ba15fc61479-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView">Message</label>
                    <Textarea id="message" placeholder="Detail your request..." value={state.formData.message} onChange={e => handlers.handleFormFieldChange('message', e.target.value)} className="bg-[#161616] border-[#2a2a2a] rounded-sm px-5 py-4 text-[#f5f5f5] placeholder:text-[#888888] font-body text-base focus-visible:ring-[#d4af37] hover:border-[#888888]/50 flex-1 resize-none min-h-[120px]" data-api-unique-id="contactview-r0c7c696b39283a9b-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView" />
                  </div>

                  {/* Row 4: Actions & Validation */}
                  <div className="pt-2 flex flex-col gap-4" data-api-unique-id="contactview-r546eb9542826e378-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView">
                    <Button type="submit" disabled={state.isSubmitting || state.isSuccess} className="w-full bg-[#d4af37] text-[#080808] border-none rounded-sm px-8 py-7 font-body font-bold text-base tracking-[0.1em] uppercase transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] whitespace-nowrap hover:bg-[#b8860b] hover:shadow-[0_0_24px_-4px_#d4af3766] hover:scale-[1.01] active:scale-[0.99]" data-api-unique-id="contactview-rf8b6fbadda77b952-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView">
                      {state.isSubmitting ? 'Transmitting...' : 'Submit Inquiry'}
                    </Button>

                    {/* Status Slot */}
                    <div className="min-h-[60px] flex flex-col justify-center" data-api-unique-id="contactview-r7e07d53b61231165-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView">
                      {state.error && <div className="bg-[#8c1c13]/10 border border-[#8c1c13]/30 rounded-sm p-4 flex items-start gap-3 text-[#f5f5f5] animate-in slide-in-from-bottom-2 fade-in duration-300" data-api-unique-id="contactview-rd67573fa83fed333-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView">
                          <AlertCircle className="size-5 text-[#8c1c13] shrink-0 mt-0.5" data-api-unique-id="contactview-rc578895b4b7bda54-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView" />
                          <div className="font-body text-sm leading-relaxed" data-api-unique-id="contactview-r4e91b93c88e447cd-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView">
                            <span className="font-bold text-[#8c1c13] uppercase tracking-wider text-xs mr-2" data-api-unique-id="contactview-r47bd3a2451a64769-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView">Error</span>
                            {state.error}
                          </div>
                        </div>}

                      {state.isSuccess && <div className="bg-[#d4af37]/10 border border-[#d4af37]/30 rounded-sm p-4 flex items-start gap-3 text-[#f5f5f5] animate-in slide-in-from-bottom-2 fade-in duration-300" data-api-unique-id="contactview-r18f6d856ce85cb76-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView">
                          <CheckCircle2 className="size-5 text-[#d4af37] shrink-0 mt-0.5" data-api-unique-id="contactview-re59eb89f1afa83b6-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView" />
                          <div className="font-body text-sm leading-relaxed" data-api-unique-id="contactview-rb8ed0a410fc08806-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView">
                            <span className="font-bold text-[#d4af37] uppercase tracking-wider text-xs mr-2 block mb-1" data-api-unique-id="contactview-r3457554d62083560-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView">Inquiry Sent Successfully</span>
                            <span className="text-[#e0e0e0]" data-api-unique-id="contactview-r2e6ff1de873a615d-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView">Our concierge team will review your request and contact you shortly.</span>
                          </div>
                        </div>}
                    </div>
                  </div>

                </fieldset>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Global Presence Section (Location Visualizer) */}
      <section className="w-full bg-[#080808] relative overflow-hidden" data-controller-name="global presence" data-api-unique-id="contactview-rbfc2fc82d80249ac-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView">
        {/* Cinematic Map Visual Background */}
        <div className="absolute inset-0 z-0" data-api-unique-id="contactview-rdd32ffcc7995509c-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView">
          <EditableImg propKey="contact-map-visual" description="A highly stylized, premium static map visual of Morocco rendered in deep obsidian and charcoal tones. Sleek, minimal, high-end geographical representation." keywords="morocco map dark sleek premium charcoal" className="w-full h-full object-cover" data-api-unique-id="contactview-rc67df0be1e7c5315-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/60 to-[#080808] z-10" data-api-unique-id="contactview-r0dc628f39dbd68a9-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#080808] via-transparent to-transparent z-10" data-api-unique-id="contactview-r1b56ad1894aea775-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView"></div>
        </div>

        <div className="container mx-auto px-8 py-24 relative z-20 min-h-[500px] flex items-end" data-api-unique-id="contactview-r9c1a6bf83e027601-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView">
          
          {/* Legend Card */}
          <div className="bg-[#0a0a0a99] backdrop-blur-[16px] shadow-[inset_0_1px_0_0_#ffffff1a,inset_1px_0_0_0_#ffffff0d] rounded-lg p-8 w-full md:w-2/3 lg:w-1/3 border border-[#2a2a2a]/50" data-api-unique-id="contactview-rb1c859b7015baa2e-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView">
            <header className="mb-8" data-api-unique-id="contactview-ra5b2b5212fa65aa0-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView">
              <h2 className="font-header text-3xl font-bold tracking-tight text-[#f5f5f5] flex items-center gap-3" data-api-unique-id="contactview-rc4cb5e054b8c9e8a-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView">
                <Globe className="size-8 text-[#d4af37] stroke-[1.5]" data-api-unique-id="contactview-rcfa3510a00b193a4-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView" />
                <span className="truncate" data-api-unique-id="contactview-r36b2891118810a6c-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView">Global Presence</span>
              </h2>
            </header>

            <article className="space-y-6" data-api-unique-id="contactview-r984f9c679252e76f-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView">
              <div data-api-unique-id="contactview-r320fe1a1f1c35f2e-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView">
                <h3 className="font-body text-xs font-semibold tracking-[0.2em] uppercase text-[#888888] mb-4 border-b border-[#2a2a2a] pb-2" data-api-unique-id="contactview-r326fa8b9c918a197-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView">
                  Morocco Operations Hub
                </h3>
                <ul className="grid grid-cols-2 gap-x-4 gap-y-4" data-api-unique-id="contactview-r6d4f717f3f3a0801-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView">
                  {_items.map((city, index) => <li key={city} className="flex items-center gap-3 text-[#e0e0e0] font-body group" data-api-unique-id="contactview-r7c2fe90ac2c6dbd6-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView" data-api-in-loop="1">
                      <div className="size-2 rounded-full bg-[#d4af37]/50 shadow-[0_0_12px_#d4af37] group-hover:bg-[#d4af37] transition-colors duration-300 shrink-0 relative" data-api-unique-id="contactview-r91ef1c4a824fbd80-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView" data-api-in-loop="1">
                        <div className="absolute inset-0 rounded-full bg-[#d4af37] animate-ping opacity-20 group-hover:opacity-40" data-api-unique-id="contactview-ree2a680a244b1019-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView" data-api-in-loop="1"></div>
                      </div>
                      <span className="truncate text-base group-hover:text-[#f5f5f5] transition-colors" data-api-unique-id="contactview-r001b524c5ec41020-s1278842059" data-api-unique-page-name="src/frontend/components/ContactView" data-api-in-loop="1" data-api-bind-info={`_items-${index}-$item`} data-api-map-var-name='city'>{city}</span>
                    </li>)}
                </ul>
              </div>
            </article>
          </div>

        </div>
      </section>

    </main>;
};