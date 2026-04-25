'use client';

import React from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import EditableImg from "@/@base/EditableImg";
import { Hexagon, Zap, AlertTriangle, KeyRound, UserCircle } from "lucide-react";
import type { CustomerLoginState, CustomerLoginHandlers } from '@/frontend/hooks/useCustomerLogin';
interface Props {
  state: CustomerLoginState;
  handlers: CustomerLoginHandlers;
}
export const CustomerLoginView = ({
  state,
  handlers
}: Props) => {
  return <section className="w-full h-screen relative bg-background overflow-hidden flex flex-col" data-controller-name="Customer Authentication Screen">
      {/* Background Layer (Cinematic Imagery) */}
      <div className="absolute inset-0 w-full h-full pointer-events-none z-0">
        <EditableImg propKey="customer-login-background" needLargeImage={true} description="Cinematic photography of a midnight Moroccan landscape with the Atlas Mountains silhouette, featuring the sleek, out-of-focus crimson taillight trail of a luxury vehicle." keywords="midnight morocco mountain road luxury car tail light" className="w-full h-full object-cover" />
        {/* Deep obsidian gradient overlay for perfect center-panel lighting */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-black/30 to-[#080808]/90" />
        {/* Texture enhancement */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E')] opacity-[0.03] mix-blend-overlay" />
      </div>

      {/* Inner Container Component bounds */}
      <div className="container mx-auto px-8 py-20 relative z-10 flex-1 flex items-center justify-center min-h-0">
        
        {/* Centered Desktop-Wide Authentication Panel */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-2 bg-[#0a0a0a99] backdrop-blur-[16px] shadow-[inset_0_1px_0_0_#ffffff1a,inset_1px_0_0_0_#ffffff0d,0_32px_64px_-16px_#000000cc] rounded-lg overflow-hidden border-0">
          
          {/* Left Column: Editorial & Brand Vibe */}
          <div className="flex flex-col justify-between p-10 lg:p-20 relative bg-[#080808]/40 border-b lg:border-b-0 lg:border-r border-[#ffffff0d]">
            <div className="flex flex-col space-y-16">
              {/* Brand Emblem */}
              <div className="flex items-center gap-3 text-foreground mb-4">
                <div className="size-10 rounded-full bg-secondary/80 backdrop-blur-md flex items-center justify-center shadow-[inset_0_1px_0_0_#ffffff1a]">
                  <Hexagon className="size-5 text-primary" />
                </div>
                <span className="font-header text-lg font-bold tracking-[0.2em] uppercase text-foreground truncate">
                  MoroRide
                </span>
              </div>
              
              {/* Editorial Headings */}
              <div className="flex flex-col space-y-6">
                <h1 className="font-display text-4xl lg:text-5xl font-extrabold tracking-tight uppercase text-foreground leading-[1.1] line-clamp-2 drop-shadow-[0_4px_12px_rgba(0,0,0,0.6)]">
                  Return to the<br />Journey
                </h1>
                <p className="font-body text-base leading-relaxed text-[#a0a0a0] line-clamp-3">
                  Your premium fleet awaits. Access your dashboard or resume your reservation.
                </p>
              </div>
            </div>

            {/* Conditional Booking Reminder (Dynamic) */}
            {state.hasPendingBooking ? <div className="mt-16 bg-[#d4af37]/10 backdrop-blur-md border-l-[3px] border-[#f5f5f5] p-5 shadow-[0_10px_20px_-5px_rgba(0,0,0,0.5)] flex items-start gap-4 flex-shrink-0 animate-in fade-in slide-in-from-bottom-4 duration-700">
                <AlertTriangle className="size-5 text-primary shrink-0 mt-0.5" />
                <p className="font-body text-sm font-medium text-primary-foreground/90 tracking-wide leading-relaxed line-clamp-2">
                  You have a pending reservation in progress. Log in to continue.
                </p>
              </div> : <div className="mt-16 h-[72px]" aria-hidden="true" />}
          </div>

          {/* Right Column: The Ignition Form */}
          <div className="flex flex-col justify-center p-10 lg:p-20 bg-black/60 shadow-[inset_40px_0_80px_-40px_rgba(0,0,0,0.8)]">
            
            <div className="w-full flex flex-col space-y-12">
              {/* Form Title */}
              <div className="flex items-end gap-3 pb-4 border-b border-[#ffffff1a]">
                <Zap className="size-5 text-primary mb-1 shrink-0" />
                <h2 className="font-header text-xl lg:text-2xl font-bold tracking-[0.1em] uppercase text-foreground truncate block flex-1">
                  Sign in to Account
                </h2>
              </div>
              
              <form onSubmit={handlers.handleIgniteSession} className="flex flex-col space-y-10 w-full min-w-0">
                
                {/* Account Input Group */}
                <div className="space-y-4 group min-w-0">
                  <div className="flex items-center gap-2">
                     <UserCircle className="size-4 text-muted-foreground group-focus-within:text-primary transition-colors shrink-0" />
                     <Label className="font-body text-xs font-semibold tracking-[0.2em] uppercase text-muted-foreground truncate block flex-1">
                       Email or Account ID
                     </Label>
                  </div>
                  <Input data-auto="account" type="text" value={state.formValues.identifier} onChange={e => handlers.handleFormFieldChange('identifier', e.target.value)} disabled={state.isSubmitting} placeholder="Enter email or account ID" className="w-full h-14 bg-[#111111] border-0 border-b border-[#2a2a2a] rounded-none px-4 font-body text-base text-foreground placeholder:text-[#555555] shadow-[inset_0_4px_12px_rgba(0,0,0,0.4)] transition-all duration-300 focus-visible:outline-none focus-visible:ring-0 focus-visible:bg-[#161616] focus-visible:border-[#f5f5f5] hover:border-[#888888] truncate" />
                </div>

                {/* Password Input Group */}
                <div className="space-y-4 group relative min-w-0">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2 min-w-0 flex-1">
                        <KeyRound className="size-4 text-muted-foreground group-focus-within:text-primary transition-colors shrink-0" />
                        <Label className="font-body text-xs font-semibold tracking-[0.2em] uppercase text-muted-foreground truncate block">
                          Password
                        </Label>
                    </div>
                    <button type="button" className="font-body text-xs font-bold tracking-[0.1em] text-muted-foreground uppercase hover:text-primary transition-colors truncate shrink-0 px-2 py-1 outline-none focus-visible:text-primary">
                      Forgot?
                    </button>
                  </div>
                  <Input data-auto="password" type="password" value={state.formValues.password} onChange={e => handlers.handleFormFieldChange('password', e.target.value)} disabled={state.isSubmitting} placeholder="Enter password" className="w-full h-14 bg-[#111111] border-0 border-b border-[#2a2a2a] rounded-none px-4 font-body text-base text-foreground placeholder:text-[#555555] shadow-[inset_0_4px_12px_rgba(0,0,0,0.4)] transition-all duration-300 focus-visible:outline-none focus-visible:ring-0 focus-visible:bg-[#161616] focus-visible:border-[#f5f5f5] hover:border-[#888888] truncate" />
                  
                  {/* Inline Error State (Physically reserves space) */}
                  <div className="h-6 mt-2 overflow-hidden w-full flex items-start" aria-live="polite">
                    <p className={`font-body text-xs font-bold tracking-widest text-[#8c1c13] uppercase truncate w-full transition-all duration-[400ms] ${state.errorMessage ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'}`}>
                      {state.errorMessage || 'System OK'}
                    </p>
                  </div>
                </div>

                {/* Action Area */}
                <div className="pt-4 flex flex-col space-y-8 min-w-0 w-full">
                  <Button data-auto="submit" type="submit" disabled={state.isSubmitting} className="w-full h-16 bg-primary text-[#080808] border-none rounded-sm px-8 font-header text-sm lg:text-base font-bold tracking-[0.15em] uppercase transition-all duration-500 hover:bg-[#b8860b] hover:shadow-[0_0_32px_-4px_rgba(212,175,55,0.6)] hover:scale-[1.02] active:scale-[0.98] outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background flex items-center justify-center gap-3 overflow-hidden min-w-0">
                    <span className="truncate block">
                      {state.isSubmitting ? 'Authenticating...' : 'Ignite Session'}
                    </span>
                  </Button>
                  
                  <div className="flex items-center justify-center gap-6 w-full opacity-60">
                    <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#555555] to-[#555555]" />
                    <span className="font-body text-[10px] font-bold tracking-[0.3em] uppercase text-muted-foreground shrink-0">
                      OR
                    </span>
                    <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#555555] to-[#555555]" />
                  </div>

                  <button type="button" disabled={state.isSubmitting} onClick={handlers.navigateToRegistration} className="w-full py-2 bg-transparent text-foreground/80 font-header text-xs lg:text-sm font-semibold tracking-[0.1em] uppercase transition-all duration-500 hover:text-foreground hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.3)] block truncate min-w-0 outline-none focus-visible:text-primary">
                    New to MoroRide? Reserve your first vehicle
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>;
};
