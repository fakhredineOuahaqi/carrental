'use client';

import React from 'react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { Label } from "@/components/ui/label";
import { User, Mail, Phone, ShieldCheck, Eye, EyeOff, CheckCircle2, AlertTriangle, BadgeCheck, Lock, KeyRound, Loader2 } from "lucide-react";
import EditableImg from "@/@base/EditableImg";
import type { CustomerProfileState, CustomerProfileHandlers } from '@/frontend/hooks/useCustomerProfile';
interface Props {
  state: CustomerProfileState;
  handlers: CustomerProfileHandlers;
}
export const CustomerProfileView = ({
  state,
  handlers
}: Props) => {
  // Global Shared Styling Tokens mapped to complete strings to avoid interpolation bans
  const INPUT_BASE_STYLES = "w-full bg-[#161616] border border-[#2a2a2a] rounded-[2px] h-14 text-[#f5f5f5] placeholder:text-[#888888] font-body text-base transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37] hover:border-[#888888]/50 disabled:opacity-50 disabled:cursor-not-allowed min-w-0 truncate";
  const LABEL_BASE_STYLES = "font-body text-xs font-semibold tracking-[0.2em] uppercase text-[#888888] mb-3 block truncate w-full";

  // Standard Render - Accessing internal state loading before rendering main interface
  if (state.isPageLoading) {
    return <div className="min-h-screen w-full relative bg-[#080808] flex items-center justify-center overflow-hidden" data-api-unique-id="customerprofileview-r074316b971589538-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">
        {/* Cinematic Backdrop Layer */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden" data-api-unique-id="customerprofileview-r63e6cac2c8e13d53-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">
             <EditableImg propKey="loading-bg" needLargeImage={true} description="Abstract close up of a luxury car mechanical dash at midnight, extreme deep blacks, out of focus, floating light specs, titanium finish" keywords="luxury car interface dark blur" className="w-full h-full object-cover" data-api-unique-id="customerprofileview-rf7a1a0d4a6b32ead-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView" />
             <div className="absolute inset-0 bg-gradient-to-b from-[#080808]/90 via-[#080808]/80 to-[#080808] backdrop-blur-[16px]" data-api-unique-id="customerprofileview-r10d20d170894fc1e-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView" />
             <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{
          backgroundImage: "url('data:image/svg+xml,%3Csvg viewBox=\"0 0 200 200\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cfilter id=\"noiseFilter\"%3E%3CfeTurbulence type=\"fractalNoise\" baseFrequency=\"0.65\" numOctaves=\"3\" stitchTiles=\"stitch\"/%3E%3C/filter%3E%3Crect width=\"100%25\" height=\"100%25\" filter=\"url(%23noiseFilter)\"/%3E%3C/svg%3E')"
        }} data-api-unique-id="customerprofileview-ra2b17a330e4ec24a-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView" />
        </div>
        
        {/* Accessing Loading UI */}
        <div className="relative z-10 flex flex-col items-center justify-center space-y-6" data-api-unique-id="customerprofileview-rfff1fa87a5d051f8-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">
           <Loader2 className="w-12 h-12 text-[#d4af37] animate-spin" strokeWidth={1} data-api-unique-id="customerprofileview-r44a13fce07702efe-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView" />
           <p className="font-header text-sm tracking-[0.3em] uppercase text-[#888888] text-center px-4 max-w-sm" data-api-unique-id="customerprofileview-rbc55a0d5e8385572-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">Accessing Secure Dossier</p>
        </div>
      </div>;
  }
  return <div className="min-h-screen w-full relative bg-[#080808] text-[#f5f5f5] selection:bg-[#d4af37]/30 flex flex-col items-center" data-api-unique-id="customerprofileview-rb0ecab27b09a20fb-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">
      
      {/* 1. Global Page Wrapper - Cinematic Deep Space Anchor */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden" data-api-unique-id="customerprofileview-r68ef3649c9abe505-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">
          <EditableImg propKey="profile-hero-bg" needLargeImage={true} description="Abstract cinematic interior of a premium luxury vehicle at midnight, deep heavy shadows, brushed platinum dashboard highlights, stark contrast" keywords="luxury sports car dark interior cinematic" className="w-full h-full object-cover" data-api-unique-id="customerprofileview-r361705b5847d71f9-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView" />
          {/* Opaque layering ensures text readability without modifying image filters directly */}
          <div className="absolute inset-0 bg-[#080808]/85 backdrop-blur-[24px]" data-api-unique-id="customerprofileview-r46bc6a66e6ae9d58-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView" />
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{
        backgroundImage: "url('data:image/svg+xml,%3Csvg viewBox=\"0 0 200 200\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cfilter id=\"noiseFilter\"%3E%3CfeTurbulence type=\"fractalNoise\" baseFrequency=\"0.65\" numOctaves=\"3\" stitchTiles=\"stitch\"/%3E%3C/filter%3E%3Crect width=\"100%25\" height=\"100%25\" filter=\"url(%23noiseFilter)\"/%3E%3C/svg%3E')"
      }} data-api-unique-id="customerprofileview-r8e24a05b6ca0dde4-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView" />
      </div>

      <main className="relative z-10 w-full flex flex-col items-center" data-api-unique-id="customerprofileview-r3671e5030fcb7300-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">
        
        {/* 2. Hero Section */}
        <section className="w-full relative overflow-hidden" data-controller-name="Executive Profile Hero" data-api-unique-id="customerprofileview-r6f3a37fd4c7df8e1-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">
          <div className="container mx-auto px-8 py-24 flex flex-col items-center text-center" data-api-unique-id="customerprofileview-r3a26d734c895b61a-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">
            <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full bg-[#111111]/80 backdrop-blur-md shadow-[inset_0_1px_0_0_#ffffff1a,0_8px_16px_-4px_rgba(0,0,0,0.5)]" data-api-unique-id="customerprofileview-raeb98910259d5215-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">
               <ShieldCheck className="w-4 h-4 text-[#d4af37]" data-api-unique-id="customerprofileview-r7aba73e08e4eff3d-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView" />
               <span className="font-body text-xs font-semibold tracking-[0.3em] uppercase text-[#d4af37] truncate mt-[1px]" data-api-unique-id="customerprofileview-r18fa0dd3689e0d32-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">
                 Authorized Access Level
               </span>
            </div>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight uppercase text-[#f5f5f5] drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)] truncate max-w-full" data-api-unique-id="customerprofileview-r04c7f329acf3e76b-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">
              Executive Profile
            </h1>
            <p className="font-body text-base md:text-lg text-[#888888] mt-6 max-w-2xl mx-auto leading-relaxed line-clamp-2" data-api-unique-id="customerprofileview-r9435c40e53df67e7-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">
              Manage your personal dossier, coordinate communications, and fortify security credentials within the premium enclave.
            </p>
          </div>
        </section>

        {/* 3. Operation Feedback Module (Conditional) */}
        {state.feedback && <section className="w-full relative overflow-hidden flex justify-center pb-8" data-api-unique-id="customerprofileview-rfe636dd5e20ce9b9-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">
            <div className="container mx-auto px-8 flex justify-center" data-api-unique-id="customerprofileview-rd295f6a7180dcba5-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">
               <div className="grid grid-cols-12 w-full gap-0" data-api-unique-id="customerprofileview-rf587394dcf177f3a-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">
                  <div className="col-span-12 md:col-start-2 md:col-span-10 xl:col-start-3 xl:col-span-8 min-w-0" data-api-unique-id="customerprofileview-r8663745b1b83f175-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">
                      <Alert variant={state.feedback.isError ? "destructive" : "default"} className={`rounded-[4px] backdrop-blur-3xl shadow-[0_16px_32px_-8px_#000000_inset_0_1px_0_0_#ffffff1a] overflow-hidden ${state.feedback.isError ? 'bg-[#8c1c13]/10 border-[#8c1c13] text-[#f5f5f5]' : 'bg-[#111111]/80 border-[#2a2a2a] text-[#f5f5f5]'}`} data-api-unique-id="customerprofileview-re32f913aef34047f-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">
                          {state.feedback.isError ? <AlertTriangle className="h-5 w-5 text-[#d4af37] shrink-0" data-api-unique-id="customerprofileview-rf9b8e29e60e42606-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView" /> : <CheckCircle2 className="h-5 w-5 text-[#f5f5f5] shrink-0" data-api-unique-id="customerprofileview-r9ea8ea2b9663d949-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView" />}
                          <AlertTitle className="font-header text-sm font-semibold tracking-wide uppercase truncate pl-2" data-api-unique-id="customerprofileview-r19ea24ef0ddba988-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">
                              {state.feedback.title}
                          </AlertTitle>
                          <AlertDescription className="font-body text-sm text-[#888888] line-clamp-2 mt-1 pl-2" data-api-unique-id="customerprofileview-rc14ba4d82f136d29-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">
                              {state.feedback.desc}
                          </AlertDescription>
                      </Alert>
                  </div>
               </div>
            </div>
          </section>}

        {/* 4. Main Profile Management Interface */}
        <section className="w-full relative overflow-hidden pb-32" data-controller-name="Profile Management Interface" data-api-unique-id="customerprofileview-r6e7968d4065f770a-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">
          <div className="container mx-auto px-4 md:px-8" data-api-unique-id="customerprofileview-r5343c03d1671f721-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">
            <div className="grid grid-cols-12 gap-0 w-full" data-api-unique-id="customerprofileview-ra0a74466b7d6eee4-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">
              <div className="col-span-12 lg:col-start-1 lg:col-span-12 xl:col-start-2 xl:col-span-10 min-w-0" data-api-unique-id="customerprofileview-r120f66d606fbe6bc-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">
                
                {/* Massive Cinematic Glassmorphism Container */}
                <div className="w-full relative rounded-lg bg-[#0a0a0a99] backdrop-blur-[24px] shadow-[inset_0_1px_0_0_#ffffff1a,inset_1px_0_0_0_#ffffff0d,0_48px_100px_-24px_rgba(0,0,0,1)] overflow-hidden border border-[#2a2a2a]/30" data-api-unique-id="customerprofileview-r713d636bd7db3b1a-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">
                  
                  <div className="grid grid-cols-1 lg:grid-cols-[1fr_1px_1fr] relative" data-api-unique-id="customerprofileview-r64b83892cd6814ad-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">
                    
                    {/* COLUMN A: Personal Information Module */}
                    <article className="p-8 md:p-12 lg:p-16 flex flex-col relative z-10 w-full min-w-0" data-api-unique-id="customerprofileview-r3c9c98d87d44147e-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">
                      <header className="mb-10 flex items-center justify-between pointer-events-none" data-api-unique-id="customerprofileview-r72528fea5b240b5d-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">
                        <div className="flex flex-col min-w-0" data-api-unique-id="customerprofileview-r00821b369bc24fc1-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">
                           <span className="font-body text-xs font-semibold tracking-[0.2em] uppercase text-[#d4af37] mb-2 truncate" data-api-unique-id="customerprofileview-r5528b256d0546892-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">Identity</span>
                           <h2 className="font-header text-3xl font-bold uppercase tracking-tight text-[#f5f5f5] truncate" data-api-unique-id="customerprofileview-r7dae9ba1e6a80ddc-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">Personal Coordinates</h2>
                        </div>
                        <div className="size-14 rounded-full bg-[#1a1a1a]/80 backdrop-blur-md flex items-center justify-center text-[#d4af37] shadow-[inset_0_1px_0_0_#ffffff0d] shrink-0 ml-6 hidden sm:flex" data-api-unique-id="customerprofileview-rfed25d78c610b61c-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">
                           <User className="w-6 h-6 stroke-[1.5px]" data-api-unique-id="customerprofileview-rf06acbb372d91813-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView" />
                        </div>
                      </header>

                      <fieldset disabled={state.isSavingProfile} className="flex flex-col flex-1 space-y-8 w-full group min-w-0" data-api-unique-id="customerprofileview-r50094105bcb4a94c-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">
                        
                        {/* Full Name Input Group */}
                        <div className="flex flex-col min-w-0 space-y-1 relative" data-api-unique-id="customerprofileview-rbd6751b1cce5c796-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">
                          <Label htmlFor="member_name" className={LABEL_BASE_STYLES} data-api-unique-id="customerprofileview-rea522b1cac088319-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">Full Name</Label>
                          <Input id="member_name" type="text" value={state.profileForm.member_name} onChange={e => handlers.handleProfileChange('member_name', e.target.value)} placeholder="Authorized Signatory Name" className={`${INPUT_BASE_STYLES} px-5`} data-api-unique-id="customerprofileview-r4507c7d96adbc9f5-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView" />
                        </div>

                        {/* Email Address Input Group */}
                        <div className="flex flex-col min-w-0 space-y-1 relative" data-api-unique-id="customerprofileview-r143dd178c833804c-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">
                          <Label htmlFor="member_email" className={LABEL_BASE_STYLES} data-api-unique-id="customerprofileview-re324144c574c2879-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">Primary Email Address</Label>
                          <div className="relative w-full" data-api-unique-id="customerprofileview-r87525e4ab61f5e76-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">
                            <Input id="member_email" type="email" value={state.profileForm.member_email} onChange={e => handlers.handleProfileChange('member_email', e.target.value)} placeholder="executive@domain.com" className={`${INPUT_BASE_STYLES} px-5 pr-14`} data-api-unique-id="customerprofileview-r94367427336d4f11-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView" />
                            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-[#d4af37] flex items-center justify-center bg-[#161616]" data-api-unique-id="customerprofileview-rd2071c8d7f130182-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">
                               <BadgeCheck className="w-5 h-5 stroke-[1.5px]" data-api-unique-id="customerprofileview-r8838369b9608dd69-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView" />
                            </div>
                          </div>
                        </div>

                        {/* Contact Number Input Group */}
                        <div className="flex flex-col min-w-0 space-y-1 relative" data-api-unique-id="customerprofileview-r92a6fe8d08cc03d7-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">
                          <Label htmlFor="member_phone" className={LABEL_BASE_STYLES} data-api-unique-id="customerprofileview-r45136f408136082e-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">Direct Communication Line</Label>
                          <div className="relative w-full" data-api-unique-id="customerprofileview-rc604e917c6ea942b-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">
                            <div className="absolute left-[1px] top-[1px] bottom-[1px] w-[64px] bg-[#1a1a1a] rounded-l-[1px] border-r border-[#2a2a2a] flex items-center justify-center pointer-events-none" data-api-unique-id="customerprofileview-r85765ac15a9759e6-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">
                               <span className="font-body text-xs font-semibold text-[#888888] tracking-widest" data-api-unique-id="customerprofileview-rbb98a0fe89a11c36-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">+212</span>
                            </div>
                            <Input id="member_phone" type="tel" value={state.profileForm.member_phone} onChange={e => handlers.handleProfileChange('member_phone', e.target.value)} placeholder="600 000 000" className={`${INPUT_BASE_STYLES} pl-[84px] pr-5`} data-api-unique-id="customerprofileview-r5e8fd590a947c2a0-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView" />
                            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-[#555555]" data-api-unique-id="customerprofileview-r206fc75d105b0c2f-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">
                               <Phone className="w-5 h-5 stroke-[1.5px]" data-api-unique-id="customerprofileview-r6122ec5e013bbeb0-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView" />
                            </div>
                          </div>
                        </div>

                        {/* Primary CTA Bottom Aligned */}
                        <div className="pt-8 mt-auto w-full" data-api-unique-id="customerprofileview-r9c370397f5c1eb52-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">
                          <Button onClick={handlers.submitProfile} disabled={state.isSavingProfile} className="w-full h-14 bg-[#d4af37] text-[#080808] border-none rounded-[2px] px-8 py-5 flex items-center justify-center font-body font-bold text-sm tracking-[0.1em] uppercase transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#b8860b] hover:shadow-[0_0_24px_-4px_#d4af3766] hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808] active:scale-[0.98] truncate" data-api-unique-id="customerprofileview-r25c4a28efa9197a2-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">
                            {state.isSavingProfile ? <span className="flex items-center gap-3 truncate" data-api-unique-id="customerprofileview-rf407610ef1e81d39-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">
                                  <Loader2 className="w-4 h-4 animate-spin text-[#080808] shrink-0" data-api-unique-id="customerprofileview-r7818cf53546c66dc-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView" /> Restructuring Dossier...
                               </span> : <span className="truncate" data-api-unique-id="customerprofileview-r9e85e8b2a385c46a-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">Confirm Personal Details</span>}
                          </Button>
                        </div>
                      </fieldset>
                    </article>

                    {/* True Etched Vertical Divider for Grid Split Pane (Avoids red-line borders) */}
                    <div className="hidden lg:block w-[1px] bg-gradient-to-b from-transparent via-[#ffffff10] to-transparent h-[75%] my-auto" data-api-unique-id="customerprofileview-r3703448c14ae45cd-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView" />

                    {/* COLUMN B: Security & Authentication Module */}
                    <article className="p-8 md:p-12 lg:p-16 flex flex-col relative z-10 w-full min-w-0" data-api-unique-id="customerprofileview-rb8cf9e4e656d8449-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">
                      <header className="mb-10 flex items-center justify-between pointer-events-none" data-api-unique-id="customerprofileview-raca142085752b5fc-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">
                        <div className="flex flex-col min-w-0" data-api-unique-id="customerprofileview-r5f82eceb3bb50b82-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">
                           <span className="font-body text-xs font-semibold tracking-[0.2em] uppercase text-[#888888] mb-2 truncate" data-api-unique-id="customerprofileview-r69c2b73c304f14f6-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">Infrastructure</span>
                           <h2 className="font-header text-3xl font-bold uppercase tracking-tight text-[#f5f5f5] truncate" data-api-unique-id="customerprofileview-rcef03e60d7bf77a6-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">Security Credentials</h2>
                        </div>
                        <div className="size-14 rounded-full bg-[#1a1a1a]/80 backdrop-blur-md flex items-center justify-center text-[#888888] shadow-[inset_0_1px_0_0_#ffffff0d] shrink-0 ml-6 hidden sm:flex" data-api-unique-id="customerprofileview-r07269a857569fcce-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">
                           <KeyRound className="w-6 h-6 stroke-[1.5px]" data-api-unique-id="customerprofileview-r869f11090da0d3b8-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView" />
                        </div>
                      </header>

                      <fieldset disabled={state.isSavingPassword} className="flex flex-col flex-1 space-y-8 w-full group min-w-0" data-api-unique-id="customerprofileview-r63507b368ad74a65-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">
                        
                        {/* Current Password Input Group */}
                        <div className="flex flex-col min-w-0 space-y-1 relative" data-api-unique-id="customerprofileview-r91c09b7db1e9e135-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">
                          <Label htmlFor="current_password" className={LABEL_BASE_STYLES} data-api-unique-id="customerprofileview-r94aa50fc141d4f29-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">Active Access Code (Current)</Label>
                          <div className="relative w-full" data-api-unique-id="customerprofileview-r2459e0a8bcef8ced-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">
                            <Input id="current_password" type={state.showCurrentPassword ? "text" : "password"} value={state.passwordForm.current_password} onChange={e => handlers.handlePasswordChange('current_password', e.target.value)} placeholder="••••••••••••" className={`${INPUT_BASE_STYLES} px-5 pr-[4.5rem] !font-mono tracking-widest`} data-api-unique-id="customerprofileview-r797039c011a9b5f7-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView" />
                            <Button type="button" variant="ghost" onClick={() => handlers.setShowCurrentPassword(!state.showCurrentPassword)} className="absolute right-1.5 top-1/2 -translate-y-1/2 h-11 w-12 flex items-center justify-center text-[#555555] hover:text-[#f5f5f5] hover:bg-transparent transition-colors rounded-[2px] focus-visible:ring-2 focus-visible:ring-[#d4af37] outline-none shrink-0" data-api-unique-id="customerprofileview-r6f934b52334e7614-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">
                              {state.showCurrentPassword ? <EyeOff className="w-4 h-4" data-api-unique-id="customerprofileview-r14baa82f1628930a-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView" /> : <Eye className="w-4 h-4" data-api-unique-id="customerprofileview-r6757c2b59fa70a5d-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView" />}
                              <span className="sr-only" data-api-unique-id="customerprofileview-r76cf6f8c1d79274c-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">Toggle password visibility</span>
                            </Button>
                          </div>
                        </div>

                        {/* New Password Input Group */}
                        <div className="flex flex-col min-w-0 space-y-1 relative" data-api-unique-id="customerprofileview-ra694e68b37325149-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">
                          <Label htmlFor="new_password" className={LABEL_BASE_STYLES} data-api-unique-id="customerprofileview-rda8762b8b7f163b1-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">New Protocol Cipher</Label>
                          <div className="relative w-full" data-api-unique-id="customerprofileview-r07adf85ff2197de4-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">
                            <Input id="new_password" type={state.showNewPassword ? "text" : "password"} value={state.passwordForm.new_password} onChange={e => handlers.handlePasswordChange('new_password', e.target.value)} placeholder="••••••••••••" className={`${INPUT_BASE_STYLES} px-5 pr-[4.5rem] !font-mono tracking-widest`} data-api-unique-id="customerprofileview-r5d55944e404b073f-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView" />
                            <Button type="button" variant="ghost" onClick={() => handlers.setShowNewPassword(!state.showNewPassword)} className="absolute right-1.5 top-1/2 -translate-y-1/2 h-11 w-12 flex items-center justify-center text-[#555555] hover:text-[#f5f5f5] hover:bg-transparent transition-colors rounded-[2px] focus-visible:ring-2 focus-visible:ring-[#d4af37] outline-none shrink-0" data-api-unique-id="customerprofileview-rb3ef51201e1ca073-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">
                              {state.showNewPassword ? <EyeOff className="w-4 h-4" data-api-unique-id="customerprofileview-r4a218413b0117627-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView" /> : <Eye className="w-4 h-4" data-api-unique-id="customerprofileview-r18cfb7e75ff36b04-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView" />}
                              <span className="sr-only" data-api-unique-id="customerprofileview-r6864140d52e340ee-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">Toggle password visibility</span>
                            </Button>
                          </div>
                        </div>

                        {/* Confirm Password Input Group */}
                        <div className="flex flex-col min-w-0 space-y-1 relative" data-api-unique-id="customerprofileview-r0d111b0b0b6b2121-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">
                          <Label htmlFor="confirm_password" className={LABEL_BASE_STYLES} data-api-unique-id="customerprofileview-r9e88864ca53ed25b-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">Re-enter New Protocol</Label>
                          <div className="relative w-full" data-api-unique-id="customerprofileview-r2e9812e599c24fd7-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">
                            <Input id="confirm_password" type={state.showConfirmPassword ? "text" : "password"} value={state.passwordForm.confirm_password} onChange={e => handlers.handlePasswordChange('confirm_password', e.target.value)} placeholder="••••••••••••" className={`${INPUT_BASE_STYLES} px-5 pr-[4.5rem] !font-mono tracking-widest`} data-api-unique-id="customerprofileview-rfc2a1fa4c5864b02-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView" />
                            <Button type="button" variant="ghost" onClick={() => handlers.setShowConfirmPassword(!state.showConfirmPassword)} className="absolute right-1.5 top-1/2 -translate-y-1/2 h-11 w-12 flex items-center justify-center text-[#555555] hover:text-[#f5f5f5] hover:bg-transparent transition-colors rounded-[2px] focus-visible:ring-2 focus-visible:ring-[#d4af37] outline-none shrink-0" data-api-unique-id="customerprofileview-r49cc8a9ad4c924fc-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">
                              {state.showConfirmPassword ? <EyeOff className="w-4 h-4" data-api-unique-id="customerprofileview-rcbcbe1bdafcbac3a-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView" /> : <Eye className="w-4 h-4" data-api-unique-id="customerprofileview-r3ca35cd4fd063926-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView" />}
                              <span className="sr-only" data-api-unique-id="customerprofileview-r6be043712b679e2a-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">Toggle password visibility</span>
                            </Button>
                          </div>
                        </div>

                        {/* Secondary CTA Bottom Aligned */}
                        <div className="pt-8 mt-auto w-full" data-api-unique-id="customerprofileview-r463c6794fe9f5f53-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">
                          <Button onClick={handlers.submitPassword} disabled={state.isSavingPassword} className="w-full h-14 bg-transparent text-[#f5f5f5] border border-[#2a2a2a] rounded-[2px] px-8 py-5 flex items-center justify-center font-body font-bold text-sm tracking-[0.1em] uppercase transition-all duration-500 hover:bg-[#1a1a1a] hover:border-[#888888]/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808] active:scale-[0.98] truncate" data-api-unique-id="customerprofileview-r92ac47d270da7363-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">
                            {state.isSavingPassword ? <span className="flex items-center gap-3 truncate text-[#888888]" data-api-unique-id="customerprofileview-ra44204a510d85881-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">
                                  <Loader2 className="w-4 h-4 animate-spin shrink-0" data-api-unique-id="customerprofileview-re7c5ff666d0ee40a-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView" /> Compiling Credentials...
                               </span> : <span className="flex items-center gap-2 truncate" data-api-unique-id="customerprofileview-r4c4ff50dc4d64b33-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView">
                                  <Lock className="w-4 h-4 text-[#888888] shrink-0" data-api-unique-id="customerprofileview-r042af4886efa131f-s2755817050" data-api-unique-page-name="src/frontend/components/CustomerProfileView" /> Update Security Matrix
                               </span>}
                          </Button>
                        </div>
                      </fieldset>
                    </article>

                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>
    </div>;
};