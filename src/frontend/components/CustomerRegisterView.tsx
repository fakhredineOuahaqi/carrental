'use client';

import React from 'react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import EditableImg from "@/@base/EditableImg";
import { Lock, Hexagon } from "lucide-react";
import type { CustomerRegisterState, CustomerRegisterHandlers } from '@/frontend/hooks/useCustomerRegister';
interface Props {
  state: CustomerRegisterState;
  handlers: CustomerRegisterHandlers;
}
export const CustomerRegisterView = ({
  state,
  handlers
}: Props) => {
  return <main data-api-unique-id="customerregisterview-r90db26dc91403717-s1034152735" data-api-unique-page-name="src/frontend/components/CustomerRegisterView">
      <section className="w-full relative overflow-hidden bg-[#080808] min-h-screen flex items-center justify-center p-0" data-controller-name="Customer Registration Module" data-api-unique-id="customerregisterview-r30aa24a13287859d-s1034152735" data-api-unique-page-name="src/frontend/components/CustomerRegisterView">
        {/* Full-Screen Cinematic Background Layer */}
        <div className="absolute inset-0 w-full h-full z-0 pointer-events-none" data-api-unique-id="customerregisterview-rf8be69d62d0ffd50-s1034152735" data-api-unique-page-name="src/frontend/components/CustomerRegisterView">
          <EditableImg propKey="heroLayerCinematicBg" needLargeImage={true} description="A high-resolution, deep-space layered cinematic photograph. A dark luxury vehicle like a Mercedes G-Class parked on a tarmac in the Moroccan Agafay desert at midnight, subtly illuminated by a sliver of moonlight and the vehicle's own striking red tail-light glow." keywords="mercedes g-class desert midnight luxury automotive dark" className="w-full h-full object-cover object-center" data-api-unique-id="customerregisterview-r47d5abdf6fb2e72f-s1034152735" data-api-unique-page-name="src/frontend/components/CustomerRegisterView" />
          
          {/* Heavy obsidian light-absorbing vignette */}
          <div className="absolute inset-0 bg-[#080808]/40" data-api-unique-id="customerregisterview-rd1f3f8044739cc82-s1034152735" data-api-unique-page-name="src/frontend/components/CustomerRegisterView" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_#080808_95%)]" data-api-unique-id="customerregisterview-r7f2c6a8e354261ee-s1034152735" data-api-unique-page-name="src/frontend/components/CustomerRegisterView" />
          
          {/* Cinematic grain overlay */}
          <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay pointer-events-none" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
        }} data-api-unique-id="customerregisterview-r91e1f94cb59d3365-s1034152735" data-api-unique-page-name="src/frontend/components/CustomerRegisterView" />
        </div>

        {/* Floating Command Module Layout Container */}
        <div className="container mx-auto px-8 relative z-10 py-20 min-h-screen flex items-center w-full" data-api-unique-id="customerregisterview-r7cb77b47c7f6db1e-s1034152735" data-api-unique-page-name="src/frontend/components/CustomerRegisterView">
          {/* Single-column, flush-aligned grid strictly enforcing center position without max-w */}
          <div className="w-full grid grid-cols-1 sm:grid-cols-12 gap-8 items-center justify-center" data-api-unique-id="customerregisterview-r241856497c633f7d-s1034152735" data-api-unique-page-name="src/frontend/components/CustomerRegisterView">
            
            <div className="col-span-1 sm:col-span-10 sm:col-start-2 lg:col-span-6 lg:col-start-4 xl:col-span-4 xl:col-start-5 flex flex-col justify-center" data-api-unique-id="customerregisterview-r172937b00bed3c3f-s1034152735" data-api-unique-page-name="src/frontend/components/CustomerRegisterView">
              
              {/* Cinematic Glassmorphism Container */}
              <div className="w-full bg-[#0a0a0a99] backdrop-blur-[16px] shadow-[inset_0_1px_0_0_#ffffff1a,inset_1px_0_0_0_#ffffff0d,0_32px_64px_-16px_rgba(0,0,0,0.8)] rounded-lg p-8 sm:p-10 flex flex-col overflow-hidden relative" data-api-unique-id="customerregisterview-r4afd24d97d1d7191-s1034152735" data-api-unique-page-name="src/frontend/components/CustomerRegisterView">
                
                {/* Editorial Header Area */}
                <header className="flex flex-col items-center mb-10 text-center relative z-20" data-api-unique-id="customerregisterview-rf4c462fedf35748d-s1034152735" data-api-unique-page-name="src/frontend/components/CustomerRegisterView">
                  <div className="size-12 rounded-full bg-[#1a1a1a]/80 flex items-center justify-center text-[#d4af37] backdrop-blur-md mb-6 shadow-inner ring-1 ring-white/5" data-api-unique-id="customerregisterview-r4d350388bf66e6c8-s1034152735" data-api-unique-page-name="src/frontend/components/CustomerRegisterView">
                    <Hexagon className="size-5 stroke-[1.5]" data-api-unique-id="customerregisterview-r8fedda8fd819c156-s1034152735" data-api-unique-page-name="src/frontend/components/CustomerRegisterView" />
                  </div>
                  
                  <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight uppercase text-[#f5f5f5] mb-3 truncate w-full" data-api-unique-id="customerregisterview-r04d63ee50c443810-s1034152735" data-api-unique-page-name="src/frontend/components/CustomerRegisterView">
                    Commence Your Journey
                  </h1>
                  
                  <p className="font-body text-sm sm:text-base leading-relaxed text-[#888888] line-clamp-3 w-full" data-api-unique-id="customerregisterview-r83c9bb4e5277c237-s1034152735" data-api-unique-page-name="src/frontend/components/CustomerRegisterView">
                    Create your secure profile to unlock MoroRide's premier fleet and exclusive automotive experiences.
                  </p>
                </header>

                {/* The Instrument Cluster (Form Container) */}
                <form className="flex flex-col flex-1 relative z-20 space-y-6" autoComplete="off" onSubmit={e => e.preventDefault()} data-api-unique-id="customerregisterview-r726a1e5ed6087cb6-s1034152735" data-api-unique-page-name="src/frontend/components/CustomerRegisterView">
                  <fieldset className="flex flex-col space-y-5 border-none p-0 m-0 w-full min-w-0" data-api-unique-id="customerregisterview-ra9d82d0ea04f58ce-s1034152735" data-api-unique-page-name="src/frontend/components/CustomerRegisterView">
                    <legend className="sr-only" data-api-unique-id="customerregisterview-rba3d11b52d5ba138-s1034152735" data-api-unique-page-name="src/frontend/components/CustomerRegisterView">Instrument Cluster Registration</legend>

                    {/* Input Segment 1 */}
                    <div className="flex flex-col space-y-2 w-full min-w-0" data-api-unique-id="customerregisterview-r27f0583717daba1a-s1034152735" data-api-unique-page-name="src/frontend/components/CustomerRegisterView">
                      <label className="font-body text-[10px] sm:text-xs font-semibold tracking-[0.2em] uppercase text-[#888888] pl-1 truncate w-full" data-api-unique-id="customerregisterview-r6b5d77f278fd2353-s1034152735" data-api-unique-page-name="src/frontend/components/CustomerRegisterView">
                        Account Username
                      </label>
                      <Input type="text" placeholder="Unique Identifier" value={state.formData.account} onChange={e => handlers.handleChange('account', e.target.value)} disabled={state.isSubmitting} className="bg-[#050505] border-0 border-b border-b-transparent rounded-sm px-5 h-14 text-[#f5f5f5] placeholder:text-[#444444] font-body text-base transition-all duration-300 focus-visible:outline-none focus-visible:ring-0 focus-visible:border-b-[#d4af37] shadow-[inset_0_2px_8px_0_rgba(0,0,0,0.8)] w-full truncate" data-api-unique-id="customerregisterview-r7be9054f38a1a977-s1034152735" data-api-unique-page-name="src/frontend/components/CustomerRegisterView" />
                    </div>

                    {/* Input Segment 2 */}
                    <div className="flex flex-col space-y-2 w-full min-w-0" data-api-unique-id="customerregisterview-rc148ee02a15ddb96-s1034152735" data-api-unique-page-name="src/frontend/components/CustomerRegisterView">
                      <label className="font-body text-[10px] sm:text-xs font-semibold tracking-[0.2em] uppercase text-[#888888] pl-1 truncate w-full" data-api-unique-id="customerregisterview-rd984b0b19f89f3f3-s1034152735" data-api-unique-page-name="src/frontend/components/CustomerRegisterView">
                        Email Address
                      </label>
                      <Input type="email" placeholder="Communication Channel" value={state.formData.email} onChange={e => handlers.handleChange('email', e.target.value)} disabled={state.isSubmitting} className="bg-[#050505] border-0 border-b border-b-transparent rounded-sm px-5 h-14 text-[#f5f5f5] placeholder:text-[#444444] font-body text-base transition-all duration-300 focus-visible:outline-none focus-visible:ring-0 focus-visible:border-b-[#d4af37] shadow-[inset_0_2px_8px_0_rgba(0,0,0,0.8)] w-full truncate" data-api-unique-id="customerregisterview-rffd313a8f383e611-s1034152735" data-api-unique-page-name="src/frontend/components/CustomerRegisterView" />
                    </div>

                    {/* Input Segment 3 */}
                    <div className="flex flex-col space-y-2 w-full min-w-0" data-api-unique-id="customerregisterview-r20dd2abe2d28b317-s1034152735" data-api-unique-page-name="src/frontend/components/CustomerRegisterView">
                      <label className="font-body text-[10px] sm:text-xs font-semibold tracking-[0.2em] uppercase text-[#888888] pl-1 truncate w-full" data-api-unique-id="customerregisterview-rf6bde67084f76203-s1034152735" data-api-unique-page-name="src/frontend/components/CustomerRegisterView">
                        Password
                      </label>
                      <Input type="password" placeholder="Security Phrase" value={state.formData.password} onChange={e => handlers.handleChange('password', e.target.value)} disabled={state.isSubmitting} className="bg-[#050505] border-0 border-b border-b-transparent rounded-sm px-5 h-14 text-[#f5f5f5] placeholder:text-[#444444] font-body text-base transition-all duration-300 focus-visible:outline-none focus-visible:ring-0 focus-visible:border-b-[#d4af37] shadow-[inset_0_2px_8px_0_rgba(0,0,0,0.8)] w-full truncate" data-api-unique-id="customerregisterview-r25812839ddaf1dd1-s1034152735" data-api-unique-page-name="src/frontend/components/CustomerRegisterView" />
                    </div>

                    {/* Input Segment 4 */}
                    <div className="flex flex-col space-y-2 w-full min-w-0" data-api-unique-id="customerregisterview-rc740fafd55ad6dd8-s1034152735" data-api-unique-page-name="src/frontend/components/CustomerRegisterView">
                      <label className="font-body text-[10px] sm:text-xs font-semibold tracking-[0.2em] uppercase text-[#888888] pl-1 truncate w-full" data-api-unique-id="customerregisterview-rfcb8b1ef49e96b82-s1034152735" data-api-unique-page-name="src/frontend/components/CustomerRegisterView">
                        Confirm Password
                      </label>
                      <Input type="password" placeholder="Verify Security Phrase" value={state.formData.confirmPassword} onChange={e => handlers.handleChange('confirmPassword', e.target.value)} disabled={state.isSubmitting} className="bg-[#050505] border-0 border-b border-b-transparent rounded-sm px-5 h-14 text-[#f5f5f5] placeholder:text-[#444444] font-body text-base transition-all duration-300 focus-visible:outline-none focus-visible:ring-0 focus-visible:border-b-[#d4af37] shadow-[inset_0_2px_8px_0_rgba(0,0,0,0.8)] w-full truncate" data-api-unique-id="customerregisterview-rce06432d61d8ec2b-s1034152735" data-api-unique-page-name="src/frontend/components/CustomerRegisterView" />
                    </div>
                  </fieldset>

                  {/* Ignition Area */}
                  <div className="mt-8 mb-6 w-full flex flex-col items-center" data-api-unique-id="customerregisterview-r46a4981d783ddd59-s1034152735" data-api-unique-page-name="src/frontend/components/CustomerRegisterView">
                    <Button type="submit" onClick={handlers.handleSubmit} disabled={state.isSubmitting} className="w-full bg-[#d4af37] text-[#080808] hover:bg-[#b8860b] hover:shadow-[0_0_24px_-4px_rgba(212,175,55,0.4)] border-none font-body font-bold tracking-[0.1em] uppercase transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] h-14 rounded-none truncate px-4 flex items-center justify-center hover:scale-[1.02] active:scale-[0.98] min-w-0" data-api-unique-id="customerregisterview-re89a663bc8c0fd1e-s1034152735" data-api-unique-page-name="src/frontend/components/CustomerRegisterView">
                      <span className="truncate w-full text-center block" data-api-unique-id="customerregisterview-rcfaf962b5cc39601-s1034152735" data-api-unique-page-name="src/frontend/components/CustomerRegisterView">
                        {state.isSubmitting ? "PROCESSING..." : "INITIALIZE PROFILE"}
                      </span>
                    </Button>

                    <div className="flex items-center justify-center mt-5 space-x-2.5 w-full min-w-0 px-2 h-6" data-api-unique-id="customerregisterview-r7e679837685a157c-s1034152735" data-api-unique-page-name="src/frontend/components/CustomerRegisterView">
                      <Lock className="size-3.5 text-[#666666] shrink-0" strokeWidth={2} data-api-unique-id="customerregisterview-r3b189a0f9c4e1d82-s1034152735" data-api-unique-page-name="src/frontend/components/CustomerRegisterView" />
                      <span className="font-body text-[10px] sm:text-xs font-semibold tracking-[0.1em] uppercase text-[#666666] truncate shrink-0" data-api-unique-id="customerregisterview-r472c815f61cb3bd9-s1034152735" data-api-unique-page-name="src/frontend/components/CustomerRegisterView">
                        256-bit Encrypted Connection
                      </span>
                    </div>
                  </div>
                </form>

                {/* Navigation Footer */}
                <footer className="pt-6 mt-2 border-t border-[#ffffff0d] flex flex-col xl:flex-row items-center justify-center space-y-2 xl:space-y-0 xl:space-x-3 w-full relative z-20 min-w-0" data-api-unique-id="customerregisterview-refd4b8cc8ddf7f51-s1034152735" data-api-unique-page-name="src/frontend/components/CustomerRegisterView">
                  <span className="font-body text-xs sm:text-[13px] text-[#888888] font-medium truncate shrink-0" data-api-unique-id="customerregisterview-r61ba325ef71739e7-s1034152735" data-api-unique-page-name="src/frontend/components/CustomerRegisterView">
                    Already hold the keys?
                  </span>
                  
                  <Button variant="link" type="button" onClick={handlers.handleNavigateToLogin} disabled={state.isSubmitting} className="p-0 h-auto font-body text-xs sm:text-[13px] text-[#d4af37] hover:text-[#b8860b] font-bold tracking-wide uppercase transition-colors truncate shrink-0 no-underline hover:no-underline" data-api-unique-id="customerregisterview-rbe0f0eee24102e0c-s1034152735" data-api-unique-page-name="src/frontend/components/CustomerRegisterView">
                    Access Your Dashboard
                  </Button>
                </footer>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>;
};