'use client'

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

export const CustomerRegisterView = ({ state, handlers }: Props) => {
  return (
    <main>
      <section 
        className="w-full relative overflow-hidden bg-[#080808] min-h-screen flex items-center justify-center p-0"
        data-controller-name="Customer Registration Module"
      >
        {/* Full-Screen Cinematic Background Layer */}
        <div className="absolute inset-0 w-full h-full z-0 pointer-events-none">
          <EditableImg
            propKey="heroLayerCinematicBg"
            needLargeImage={true}
            description="A high-resolution, deep-space layered cinematic photograph. A dark luxury vehicle like a Mercedes G-Class parked on a tarmac in the Moroccan Agafay desert at midnight, subtly illuminated by a sliver of moonlight and the vehicle's own striking red tail-light glow."
            keywords="mercedes g-class desert midnight luxury automotive dark"
            className="w-full h-full object-cover object-center"
          />
          
          {/* Heavy obsidian light-absorbing vignette */}
          <div className="absolute inset-0 bg-[#080808]/40" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_#080808_95%)]" />
          
          {/* Cinematic grain overlay */}
          <div
            className="absolute inset-0 opacity-[0.03] mix-blend-overlay pointer-events-none"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
            }}
          />
        </div>

        {/* Floating Command Module Layout Container */}
        <div className="container mx-auto px-8 relative z-10 py-20 min-h-screen flex items-center w-full">
          {/* Single-column, flush-aligned grid strictly enforcing center position without max-w */}
          <div className="w-full grid grid-cols-1 sm:grid-cols-12 gap-8 items-center justify-center">
            
            <div className="col-span-1 sm:col-span-10 sm:col-start-2 lg:col-span-6 lg:col-start-4 xl:col-span-4 xl:col-start-5 flex flex-col justify-center">
              
              {/* Cinematic Glassmorphism Container */}
              <div className="w-full bg-[#0a0a0a99] backdrop-blur-[16px] shadow-[inset_0_1px_0_0_#ffffff1a,inset_1px_0_0_0_#ffffff0d,0_32px_64px_-16px_rgba(0,0,0,0.8)] rounded-lg p-8 sm:p-10 flex flex-col overflow-hidden relative">
                
                {/* Editorial Header Area */}
                <header className="flex flex-col items-center mb-10 text-center relative z-20">
                  <div className="size-12 rounded-full bg-[#1a1a1a]/80 flex items-center justify-center text-[#d4af37] backdrop-blur-md mb-6 shadow-inner ring-1 ring-white/5">
                    <Hexagon className="size-5 stroke-[1.5]" />
                  </div>
                  
                  <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight uppercase text-[#f5f5f5] mb-3 truncate w-full">
                    Commence Your Journey
                  </h1>
                  
                  <p className="font-body text-sm sm:text-base leading-relaxed text-[#888888] line-clamp-3 w-full">
                    Create your secure profile to unlock MoroRide's premier fleet and exclusive automotive experiences.
                  </p>
                </header>

                {/* The Instrument Cluster (Form Container) */}
                <form 
                  className="flex flex-col flex-1 relative z-20 space-y-6" 
                  autoComplete="off"
                  onSubmit={(e) => e.preventDefault()}
                >
                  <fieldset className="flex flex-col space-y-5 border-none p-0 m-0 w-full min-w-0">
                    <legend className="sr-only">Instrument Cluster Registration</legend>

                    {/* Input Segment 1 */}
                    <div className="flex flex-col space-y-2 w-full min-w-0">
                      <label className="font-body text-[10px] sm:text-xs font-semibold tracking-[0.2em] uppercase text-[#888888] pl-1 truncate w-full">
                        Account Username
                      </label>
                      <Input
                        type="text"
                        placeholder="Unique Identifier"
                        value={state.formData.account}
                        onChange={(e) => handlers.handleChange('account', e.target.value)}
                        disabled={state.isSubmitting}
                        className="bg-[#050505] border-0 border-b border-b-transparent rounded-sm px-5 h-14 text-[#f5f5f5] placeholder:text-[#444444] font-body text-base transition-all duration-300 focus-visible:outline-none focus-visible:ring-0 focus-visible:border-b-[#d4af37] shadow-[inset_0_2px_8px_0_rgba(0,0,0,0.8)] w-full truncate"
                      />
                    </div>

                    {/* Input Segment 2 */}
                    <div className="flex flex-col space-y-2 w-full min-w-0">
                      <label className="font-body text-[10px] sm:text-xs font-semibold tracking-[0.2em] uppercase text-[#888888] pl-1 truncate w-full">
                        Email Address
                      </label>
                      <Input
                        type="email"
                        placeholder="Communication Channel"
                        value={state.formData.email}
                        onChange={(e) => handlers.handleChange('email', e.target.value)}
                        disabled={state.isSubmitting}
                        className="bg-[#050505] border-0 border-b border-b-transparent rounded-sm px-5 h-14 text-[#f5f5f5] placeholder:text-[#444444] font-body text-base transition-all duration-300 focus-visible:outline-none focus-visible:ring-0 focus-visible:border-b-[#d4af37] shadow-[inset_0_2px_8px_0_rgba(0,0,0,0.8)] w-full truncate"
                      />
                    </div>

                    {/* Input Segment 3 */}
                    <div className="flex flex-col space-y-2 w-full min-w-0">
                      <label className="font-body text-[10px] sm:text-xs font-semibold tracking-[0.2em] uppercase text-[#888888] pl-1 truncate w-full">
                        Password
                      </label>
                      <Input
                        type="password"
                        placeholder="Security Phrase"
                        value={state.formData.password}
                        onChange={(e) => handlers.handleChange('password', e.target.value)}
                        disabled={state.isSubmitting}
                        className="bg-[#050505] border-0 border-b border-b-transparent rounded-sm px-5 h-14 text-[#f5f5f5] placeholder:text-[#444444] font-body text-base transition-all duration-300 focus-visible:outline-none focus-visible:ring-0 focus-visible:border-b-[#d4af37] shadow-[inset_0_2px_8px_0_rgba(0,0,0,0.8)] w-full truncate"
                      />
                    </div>

                    {/* Input Segment 4 */}
                    <div className="flex flex-col space-y-2 w-full min-w-0">
                      <label className="font-body text-[10px] sm:text-xs font-semibold tracking-[0.2em] uppercase text-[#888888] pl-1 truncate w-full">
                        Confirm Password
                      </label>
                      <Input
                        type="password"
                        placeholder="Verify Security Phrase"
                        value={state.formData.confirmPassword}
                        onChange={(e) => handlers.handleChange('confirmPassword', e.target.value)}
                        disabled={state.isSubmitting}
                        className="bg-[#050505] border-0 border-b border-b-transparent rounded-sm px-5 h-14 text-[#f5f5f5] placeholder:text-[#444444] font-body text-base transition-all duration-300 focus-visible:outline-none focus-visible:ring-0 focus-visible:border-b-[#d4af37] shadow-[inset_0_2px_8px_0_rgba(0,0,0,0.8)] w-full truncate"
                      />
                    </div>
                  </fieldset>

                  {/* Ignition Area */}
                  <div className="mt-8 mb-6 w-full flex flex-col items-center">
                    <Button
                      type="submit"
                      onClick={handlers.handleSubmit}
                      disabled={state.isSubmitting}
                      className="w-full bg-[#d4af37] text-[#080808] hover:bg-[#b8860b] hover:shadow-[0_0_24px_-4px_rgba(212,175,55,0.4)] border-none font-body font-bold tracking-[0.1em] uppercase transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] h-14 rounded-none truncate px-4 flex items-center justify-center hover:scale-[1.02] active:scale-[0.98] min-w-0"
                    >
                      <span className="truncate w-full text-center block">
                        {state.isSubmitting ? "PROCESSING..." : "INITIALIZE PROFILE"}
                      </span>
                    </Button>

                    <div className="flex items-center justify-center mt-5 space-x-2.5 w-full min-w-0 px-2 h-6">
                      <Lock className="size-3.5 text-[#666666] shrink-0" strokeWidth={2} />
                      <span className="font-body text-[10px] sm:text-xs font-semibold tracking-[0.1em] uppercase text-[#666666] truncate shrink-0">
                        256-bit Encrypted Connection
                      </span>
                    </div>
                  </div>
                </form>

                {/* Navigation Footer */}
                <footer className="pt-6 mt-2 border-t border-[#ffffff0d] flex flex-col xl:flex-row items-center justify-center space-y-2 xl:space-y-0 xl:space-x-3 w-full relative z-20 min-w-0">
                  <span className="font-body text-xs sm:text-[13px] text-[#888888] font-medium truncate shrink-0">
                    Already hold the keys?
                  </span>
                  
                  <Button 
                    variant="link" 
                    type="button"
                    onClick={handlers.handleNavigateToLogin}
                    disabled={state.isSubmitting}
                    className="p-0 h-auto font-body text-xs sm:text-[13px] text-[#d4af37] hover:text-[#b8860b] font-bold tracking-wide uppercase transition-colors truncate shrink-0 no-underline hover:no-underline"
                  >
                    Access Your Dashboard
                  </Button>
                </footer>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
