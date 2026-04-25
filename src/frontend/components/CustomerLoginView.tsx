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
  return <section className="w-full h-screen relative bg-background overflow-hidden flex flex-col" data-controller-name="Customer Authentication Screen" data-api-unique-id="customerloginview-r41abc1e43e3bd1be-s2615369230" data-api-unique-page-name="src/frontend/components/CustomerLoginView">
      {/* Background Layer (Cinematic Imagery) */}
      <div className="absolute inset-0 w-full h-full pointer-events-none z-0" data-api-unique-id="customerloginview-r84053544e229203e-s2615369230" data-api-unique-page-name="src/frontend/components/CustomerLoginView">
        <EditableImg propKey="customer-login-background" needLargeImage={true} description="Cinematic photography of a midnight Moroccan landscape with the Atlas Mountains silhouette, featuring the sleek, out-of-focus crimson taillight trail of a luxury vehicle." keywords="midnight morocco mountain road luxury car tail light" className="w-full h-full object-cover" data-api-unique-id="customerloginview-ra6e490fa7aa03abb-s2615369230" data-api-unique-page-name="src/frontend/components/CustomerLoginView" />
        {/* Deep obsidian gradient overlay for perfect center-panel lighting */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-black/30 to-[#080808]/90" data-api-unique-id="customerloginview-r3d74538e7784a0f0-s2615369230" data-api-unique-page-name="src/frontend/components/CustomerLoginView" />
        {/* Texture enhancement */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E')] opacity-[0.03] mix-blend-overlay" data-api-unique-id="customerloginview-rbd0bacd30aeaaa2a-s2615369230" data-api-unique-page-name="src/frontend/components/CustomerLoginView" />
      </div>

      {/* Inner Container Component bounds */}
      <div className="container mx-auto px-8 py-20 relative z-10 flex-1 flex items-center justify-center min-h-0" data-api-unique-id="customerloginview-r9cceeee84f78ad83-s2615369230" data-api-unique-page-name="src/frontend/components/CustomerLoginView">
        
        {/* Centered Desktop-Wide Authentication Panel */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-2 bg-[#0a0a0a99] backdrop-blur-[16px] shadow-[inset_0_1px_0_0_#ffffff1a,inset_1px_0_0_0_#ffffff0d,0_32px_64px_-16px_#000000cc] rounded-lg overflow-hidden border-0" data-api-unique-id="customerloginview-re7b60e16e99eb52c-s2615369230" data-api-unique-page-name="src/frontend/components/CustomerLoginView">
          
          {/* Left Column: Editorial & Brand Vibe */}
          <div className="flex flex-col justify-between p-10 lg:p-20 relative bg-[#080808]/40 border-b lg:border-b-0 lg:border-r border-[#ffffff0d]" data-api-unique-id="customerloginview-ra428195eff1a8157-s2615369230" data-api-unique-page-name="src/frontend/components/CustomerLoginView">
            <div className="flex flex-col space-y-16" data-api-unique-id="customerloginview-r63d2406fa589d55b-s2615369230" data-api-unique-page-name="src/frontend/components/CustomerLoginView">
              {/* Brand Emblem */}
              <div className="flex items-center gap-3 text-foreground mb-4" data-api-unique-id="customerloginview-rc3d698654e21d572-s2615369230" data-api-unique-page-name="src/frontend/components/CustomerLoginView">
                <div className="size-10 rounded-full bg-secondary/80 backdrop-blur-md flex items-center justify-center shadow-[inset_0_1px_0_0_#ffffff1a]" data-api-unique-id="customerloginview-r88d1c02fb6ab1630-s2615369230" data-api-unique-page-name="src/frontend/components/CustomerLoginView">
                  <Hexagon className="size-5 text-primary" data-api-unique-id="customerloginview-r01f8d8fe747e6417-s2615369230" data-api-unique-page-name="src/frontend/components/CustomerLoginView" />
                </div>
                <span className="font-header text-lg font-bold tracking-[0.2em] uppercase text-foreground truncate" data-api-unique-id="customerloginview-r927d9041701e7949-s2615369230" data-api-unique-page-name="src/frontend/components/CustomerLoginView">
                  MoroRide
                </span>
              </div>
              
              {/* Editorial Headings */}
              <div className="flex flex-col space-y-6" data-api-unique-id="customerloginview-rb7c98fcc7b7caed3-s2615369230" data-api-unique-page-name="src/frontend/components/CustomerLoginView">
                <h1 className="font-display text-4xl lg:text-5xl font-extrabold tracking-tight uppercase text-foreground leading-[1.1] line-clamp-2 drop-shadow-[0_4px_12px_rgba(0,0,0,0.6)]" data-api-unique-id="customerloginview-r6b8c6ab8b68257f7-s2615369230" data-api-unique-page-name="src/frontend/components/CustomerLoginView">
                  Return to the<br data-api-unique-id="customerloginview-r63f44dc12dd588ca-s2615369230" data-api-unique-page-name="src/frontend/components/CustomerLoginView" />Journey
                </h1>
                <p className="font-body text-base leading-relaxed text-[#a0a0a0] line-clamp-3" data-api-unique-id="customerloginview-rda3c5e57108df3fd-s2615369230" data-api-unique-page-name="src/frontend/components/CustomerLoginView">
                  Your premium fleet awaits. Access your dashboard or resume your reservation.
                </p>
              </div>
            </div>

            {/* Conditional Booking Reminder (Dynamic) */}
            {state.hasPendingBooking ? <div className="mt-16 bg-[#d4af37]/10 backdrop-blur-md border-l-[3px] border-[#f5f5f5] p-5 shadow-[0_10px_20px_-5px_rgba(0,0,0,0.5)] flex items-start gap-4 flex-shrink-0 animate-in fade-in slide-in-from-bottom-4 duration-700" data-api-unique-id="customerloginview-rcf2fb6fc56d09df6-s2615369230" data-api-unique-page-name="src/frontend/components/CustomerLoginView">
                <AlertTriangle className="size-5 text-primary shrink-0 mt-0.5" data-api-unique-id="customerloginview-rc028e92f4f181668-s2615369230" data-api-unique-page-name="src/frontend/components/CustomerLoginView" />
                <p className="font-body text-sm font-medium text-primary-foreground/90 tracking-wide leading-relaxed line-clamp-2" data-api-unique-id="customerloginview-r6e133eb34ecd8da6-s2615369230" data-api-unique-page-name="src/frontend/components/CustomerLoginView">
                  You have a pending reservation in progress. Log in to continue.
                </p>
              </div> : <div className="mt-16 h-[72px]" aria-hidden="true" data-api-unique-id="customerloginview-r8f9e58213893603f-s2615369230" data-api-unique-page-name="src/frontend/components/CustomerLoginView" />}
          </div>

          {/* Right Column: The Ignition Form */}
          <div className="flex flex-col justify-center p-10 lg:p-20 bg-black/60 shadow-[inset_40px_0_80px_-40px_rgba(0,0,0,0.8)]" data-api-unique-id="customerloginview-r5c11c92e221dd647-s2615369230" data-api-unique-page-name="src/frontend/components/CustomerLoginView">
            
            <div className="w-full flex flex-col space-y-12" data-api-unique-id="customerloginview-r0e8cdec338b7cc42-s2615369230" data-api-unique-page-name="src/frontend/components/CustomerLoginView">
              {/* Form Title */}
              <div className="flex items-end gap-3 pb-4 border-b border-[#ffffff1a]" data-api-unique-id="customerloginview-r3cd5a6310ccc2427-s2615369230" data-api-unique-page-name="src/frontend/components/CustomerLoginView">
                <Zap className="size-5 text-primary mb-1 shrink-0" data-api-unique-id="customerloginview-r60d7fd803820d419-s2615369230" data-api-unique-page-name="src/frontend/components/CustomerLoginView" />
                <h2 className="font-header text-xl lg:text-2xl font-bold tracking-[0.1em] uppercase text-foreground truncate block flex-1" data-api-unique-id="customerloginview-r4d76cedd7b4bdc57-s2615369230" data-api-unique-page-name="src/frontend/components/CustomerLoginView">
                  Sign in to Account
                </h2>
              </div>
              
              <form onSubmit={handlers.handleIgniteSession} className="flex flex-col space-y-10 w-full min-w-0" data-api-unique-id="customerloginview-r08f0be53d7a4aaa8-s2615369230" data-api-unique-page-name="src/frontend/components/CustomerLoginView">
                
                {/* Account Input Group */}
                <div className="space-y-4 group min-w-0" data-api-unique-id="customerloginview-r4722e81c459ad57c-s2615369230" data-api-unique-page-name="src/frontend/components/CustomerLoginView">
                  <div className="flex items-center gap-2" data-api-unique-id="customerloginview-r85c0b2f39d87f732-s2615369230" data-api-unique-page-name="src/frontend/components/CustomerLoginView">
                     <UserCircle className="size-4 text-muted-foreground group-focus-within:text-primary transition-colors shrink-0" data-api-unique-id="customerloginview-re85af3419e3b40de-s2615369230" data-api-unique-page-name="src/frontend/components/CustomerLoginView" />
                     <Label className="font-body text-xs font-semibold tracking-[0.2em] uppercase text-muted-foreground truncate block flex-1" data-api-unique-id="customerloginview-r24d8806ab11159f3-s2615369230" data-api-unique-page-name="src/frontend/components/CustomerLoginView">
                       Email or Account ID
                     </Label>
                  </div>
                  <Input data-auto="account" type="text" value={state.formValues.identifier} onChange={e => handlers.handleFormFieldChange('identifier', e.target.value)} disabled={state.isSubmitting} placeholder="Enter email or account ID" className="w-full h-14 bg-[#111111] border-0 border-b border-[#2a2a2a] rounded-none px-4 font-body text-base text-foreground placeholder:text-[#555555] shadow-[inset_0_4px_12px_rgba(0,0,0,0.4)] transition-all duration-300 focus-visible:outline-none focus-visible:ring-0 focus-visible:bg-[#161616] focus-visible:border-[#f5f5f5] hover:border-[#888888] truncate" data-api-unique-id="customerloginview-rbfc88261bb496f8f-s2615369230" data-api-unique-page-name="src/frontend/components/CustomerLoginView" />
                </div>

                {/* Password Input Group */}
                <div className="space-y-4 group relative min-w-0" data-api-unique-id="customerloginview-r96f98919887e124c-s2615369230" data-api-unique-page-name="src/frontend/components/CustomerLoginView">
                  <div className="flex items-center justify-between gap-4" data-api-unique-id="customerloginview-rcb0c4375f6287378-s2615369230" data-api-unique-page-name="src/frontend/components/CustomerLoginView">
                    <div className="flex items-center gap-2 min-w-0 flex-1" data-api-unique-id="customerloginview-r644ee3bc0d4faf8d-s2615369230" data-api-unique-page-name="src/frontend/components/CustomerLoginView">
                        <KeyRound className="size-4 text-muted-foreground group-focus-within:text-primary transition-colors shrink-0" data-api-unique-id="customerloginview-r29aaed60694aebec-s2615369230" data-api-unique-page-name="src/frontend/components/CustomerLoginView" />
                        <Label className="font-body text-xs font-semibold tracking-[0.2em] uppercase text-muted-foreground truncate block" data-api-unique-id="customerloginview-r6558e69cd9beaa76-s2615369230" data-api-unique-page-name="src/frontend/components/CustomerLoginView">
                          Password
                        </Label>
                    </div>
                    <button type="button" className="font-body text-xs font-bold tracking-[0.1em] text-muted-foreground uppercase hover:text-primary transition-colors truncate shrink-0 px-2 py-1 outline-none focus-visible:text-primary" data-api-unique-id="customerloginview-r0eddb2af253a7fa2-s2615369230" data-api-unique-page-name="src/frontend/components/CustomerLoginView">
                      Forgot?
                    </button>
                  </div>
                  <Input data-auto="password" type="password" value={state.formValues.password} onChange={e => handlers.handleFormFieldChange('password', e.target.value)} disabled={state.isSubmitting} placeholder="Enter password" className="w-full h-14 bg-[#111111] border-0 border-b border-[#2a2a2a] rounded-none px-4 font-body text-base text-foreground placeholder:text-[#555555] shadow-[inset_0_4px_12px_rgba(0,0,0,0.4)] transition-all duration-300 focus-visible:outline-none focus-visible:ring-0 focus-visible:bg-[#161616] focus-visible:border-[#f5f5f5] hover:border-[#888888] truncate" data-api-unique-id="customerloginview-rcba03f394323ca4f-s2615369230" data-api-unique-page-name="src/frontend/components/CustomerLoginView" />
                  
                  {/* Inline Error State (Physically reserves space) */}
                  <div className="h-6 mt-2 overflow-hidden w-full flex items-start" aria-live="polite" data-api-unique-id="customerloginview-r09799fcf48fd01f6-s2615369230" data-api-unique-page-name="src/frontend/components/CustomerLoginView">
                    <p className={`font-body text-xs font-bold tracking-widest text-[#8c1c13] uppercase truncate w-full transition-all duration-[400ms] ${state.errorMessage ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'}`} data-api-unique-id="customerloginview-r29bf1481be5d3329-s2615369230" data-api-unique-page-name="src/frontend/components/CustomerLoginView">
                      {state.errorMessage || 'System OK'}
                    </p>
                  </div>
                </div>

                {/* Action Area */}
                <div className="pt-4 flex flex-col space-y-8 min-w-0 w-full" data-api-unique-id="customerloginview-ra4a69ea58cd1bfb4-s2615369230" data-api-unique-page-name="src/frontend/components/CustomerLoginView">
                  <Button data-auto="submit" type="submit" disabled={state.isSubmitting} className="w-full h-16 bg-primary text-[#080808] border-none rounded-sm px-8 font-header text-sm lg:text-base font-bold tracking-[0.15em] uppercase transition-all duration-500 hover:bg-[#b8860b] hover:shadow-[0_0_32px_-4px_rgba(212,175,55,0.6)] hover:scale-[1.02] active:scale-[0.98] outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background flex items-center justify-center gap-3 overflow-hidden min-w-0" data-api-unique-id="customerloginview-r00bdd43b8d4f998c-s2615369230" data-api-unique-page-name="src/frontend/components/CustomerLoginView">
                    <span className="truncate block" data-api-unique-id="customerloginview-r6c2bec7b32aebbdc-s2615369230" data-api-unique-page-name="src/frontend/components/CustomerLoginView">
                      {state.isSubmitting ? 'Authenticating...' : 'Ignite Session'}
                    </span>
                  </Button>
                  
                  <div className="flex items-center justify-center gap-6 w-full opacity-60" data-api-unique-id="customerloginview-r617c6fd964fd4c7c-s2615369230" data-api-unique-page-name="src/frontend/components/CustomerLoginView">
                    <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#555555] to-[#555555]" data-api-unique-id="customerloginview-r93b49b4b5160492f-s2615369230" data-api-unique-page-name="src/frontend/components/CustomerLoginView" />
                    <span className="font-body text-[10px] font-bold tracking-[0.3em] uppercase text-muted-foreground shrink-0" data-api-unique-id="customerloginview-r74d63eb3978ee83c-s2615369230" data-api-unique-page-name="src/frontend/components/CustomerLoginView">
                      OR
                    </span>
                    <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#555555] to-[#555555]" data-api-unique-id="customerloginview-r366c1cf5517bf4a1-s2615369230" data-api-unique-page-name="src/frontend/components/CustomerLoginView" />
                  </div>

                  <button type="button" disabled={state.isSubmitting} onClick={handlers.navigateToRegistration} className="w-full py-2 bg-transparent text-foreground/80 font-header text-xs lg:text-sm font-semibold tracking-[0.1em] uppercase transition-all duration-500 hover:text-foreground hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.3)] block truncate min-w-0 outline-none focus-visible:text-primary" data-api-unique-id="customerloginview-r7e6661e2e25ca9ab-s2615369230" data-api-unique-page-name="src/frontend/components/CustomerLoginView">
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