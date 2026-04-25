'use client'
import React from 'react'
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert"
import { Label } from "@/components/ui/label"
import { 
  User, 
  Mail, 
  Phone, 
  ShieldCheck, 
  Eye, 
  EyeOff, 
  CheckCircle2, 
  AlertTriangle, 
  BadgeCheck, 
  Lock, 
  KeyRound, 
  Loader2 
} from "lucide-react"
import EditableImg from "@/@base/EditableImg"
import type { CustomerProfileState, CustomerProfileHandlers } from '@/frontend/hooks/useCustomerProfile'

interface Props {
  state: CustomerProfileState
  handlers: CustomerProfileHandlers
}

export const CustomerProfileView = ({ state, handlers }: Props) => {
  // Global Shared Styling Tokens mapped to complete strings to avoid interpolation bans
  const INPUT_BASE_STYLES = "w-full bg-[#161616] border border-[#2a2a2a] rounded-[2px] h-14 text-[#f5f5f5] placeholder:text-[#888888] font-body text-base transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37] hover:border-[#888888]/50 disabled:opacity-50 disabled:cursor-not-allowed min-w-0 truncate"
  const LABEL_BASE_STYLES = "font-body text-xs font-semibold tracking-[0.2em] uppercase text-[#888888] mb-3 block truncate w-full"

  // Standard Render - Accessing internal state loading before rendering main interface
  if (state.isPageLoading) {
    return (
      <div className="min-h-screen w-full relative bg-[#080808] flex items-center justify-center overflow-hidden">
        {/* Cinematic Backdrop Layer */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
             <EditableImg 
               propKey="loading-bg" 
               needLargeImage={true} 
               description="Abstract close up of a luxury car mechanical dash at midnight, extreme deep blacks, out of focus, floating light specs, titanium finish" 
               keywords="luxury car interface dark blur" 
               className="w-full h-full object-cover" 
             />
             <div className="absolute inset-0 bg-gradient-to-b from-[#080808]/90 via-[#080808]/80 to-[#080808] backdrop-blur-[16px]" />
             <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: "url('data:image/svg+xml,%3Csvg viewBox=\"0 0 200 200\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cfilter id=\"noiseFilter\"%3E%3CfeTurbulence type=\"fractalNoise\" baseFrequency=\"0.65\" numOctaves=\"3\" stitchTiles=\"stitch\"/%3E%3C/filter%3E%3Crect width=\"100%25\" height=\"100%25\" filter=\"url(%23noiseFilter)\"/%3E%3C/svg%3E')" }} />
        </div>
        
        {/* Accessing Loading UI */}
        <div className="relative z-10 flex flex-col items-center justify-center space-y-6">
           <Loader2 className="w-12 h-12 text-[#d4af37] animate-spin" strokeWidth={1} />
           <p className="font-header text-sm tracking-[0.3em] uppercase text-[#888888] text-center px-4 max-w-sm">Accessing Secure Dossier</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen w-full relative bg-[#080808] text-[#f5f5f5] selection:bg-[#d4af37]/30 flex flex-col items-center">
      
      {/* 1. Global Page Wrapper - Cinematic Deep Space Anchor */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
          <EditableImg 
            propKey="profile-hero-bg" 
            needLargeImage={true} 
            description="Abstract cinematic interior of a premium luxury vehicle at midnight, deep heavy shadows, brushed platinum dashboard highlights, stark contrast" 
            keywords="luxury sports car dark interior cinematic" 
            className="w-full h-full object-cover" 
          />
          {/* Opaque layering ensures text readability without modifying image filters directly */}
          <div className="absolute inset-0 bg-[#080808]/85 backdrop-blur-[24px]" />
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: "url('data:image/svg+xml,%3Csvg viewBox=\"0 0 200 200\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cfilter id=\"noiseFilter\"%3E%3CfeTurbulence type=\"fractalNoise\" baseFrequency=\"0.65\" numOctaves=\"3\" stitchTiles=\"stitch\"/%3E%3C/filter%3E%3Crect width=\"100%25\" height=\"100%25\" filter=\"url(%23noiseFilter)\"/%3E%3C/svg%3E')" }} />
      </div>

      <main className="relative z-10 w-full flex flex-col items-center">
        
        {/* 2. Hero Section */}
        <section className="w-full relative overflow-hidden" data-controller-name="Executive Profile Hero">
          <div className="container mx-auto px-8 py-24 flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full bg-[#111111]/80 backdrop-blur-md shadow-[inset_0_1px_0_0_#ffffff1a,0_8px_16px_-4px_rgba(0,0,0,0.5)]">
               <ShieldCheck className="w-4 h-4 text-[#d4af37]" />
               <span className="font-body text-xs font-semibold tracking-[0.3em] uppercase text-[#d4af37] truncate mt-[1px]">
                 Authorized Access Level
               </span>
            </div>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight uppercase text-[#f5f5f5] drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)] truncate max-w-full">
              Executive Profile
            </h1>
            <p className="font-body text-base md:text-lg text-[#888888] mt-6 max-w-2xl mx-auto leading-relaxed line-clamp-2">
              Manage your personal dossier, coordinate communications, and fortify security credentials within the premium enclave.
            </p>
          </div>
        </section>

        {/* 3. Operation Feedback Module (Conditional) */}
        {state.feedback && (
          <section className="w-full relative overflow-hidden flex justify-center pb-8">
            <div className="container mx-auto px-8 flex justify-center">
               <div className="grid grid-cols-12 w-full gap-0">
                  <div className="col-span-12 md:col-start-2 md:col-span-10 xl:col-start-3 xl:col-span-8 min-w-0">
                      <Alert variant={state.feedback.isError ? "destructive" : "default"} className={`rounded-[4px] backdrop-blur-3xl shadow-[0_16px_32px_-8px_#000000_inset_0_1px_0_0_#ffffff1a] overflow-hidden ${state.feedback.isError ? 'bg-[#8c1c13]/10 border-[#8c1c13] text-[#f5f5f5]' : 'bg-[#111111]/80 border-[#2a2a2a] text-[#f5f5f5]'}`}>
                          {state.feedback.isError ? <AlertTriangle className="h-5 w-5 text-[#d4af37] shrink-0" /> : <CheckCircle2 className="h-5 w-5 text-[#f5f5f5] shrink-0" />}
                          <AlertTitle className="font-header text-sm font-semibold tracking-wide uppercase truncate pl-2">
                              {state.feedback.title}
                          </AlertTitle>
                          <AlertDescription className="font-body text-sm text-[#888888] line-clamp-2 mt-1 pl-2">
                              {state.feedback.desc}
                          </AlertDescription>
                      </Alert>
                  </div>
               </div>
            </div>
          </section>
        )}

        {/* 4. Main Profile Management Interface */}
        <section className="w-full relative overflow-hidden pb-32" data-controller-name="Profile Management Interface">
          <div className="container mx-auto px-4 md:px-8">
            <div className="grid grid-cols-12 gap-0 w-full">
              <div className="col-span-12 lg:col-start-1 lg:col-span-12 xl:col-start-2 xl:col-span-10 min-w-0">
                
                {/* Massive Cinematic Glassmorphism Container */}
                <div className="w-full relative rounded-lg bg-[#0a0a0a99] backdrop-blur-[24px] shadow-[inset_0_1px_0_0_#ffffff1a,inset_1px_0_0_0_#ffffff0d,0_48px_100px_-24px_rgba(0,0,0,1)] overflow-hidden border border-[#2a2a2a]/30">
                  
                  <div className="grid grid-cols-1 lg:grid-cols-[1fr_1px_1fr] relative">
                    
                    {/* COLUMN A: Personal Information Module */}
                    <article className="p-8 md:p-12 lg:p-16 flex flex-col relative z-10 w-full min-w-0">
                      <header className="mb-10 flex items-center justify-between pointer-events-none">
                        <div className="flex flex-col min-w-0">
                           <span className="font-body text-xs font-semibold tracking-[0.2em] uppercase text-[#d4af37] mb-2 truncate">Identity</span>
                           <h2 className="font-header text-3xl font-bold uppercase tracking-tight text-[#f5f5f5] truncate">Personal Coordinates</h2>
                        </div>
                        <div className="size-14 rounded-full bg-[#1a1a1a]/80 backdrop-blur-md flex items-center justify-center text-[#d4af37] shadow-[inset_0_1px_0_0_#ffffff0d] shrink-0 ml-6 hidden sm:flex">
                           <User className="w-6 h-6 stroke-[1.5px]" />
                        </div>
                      </header>

                      <fieldset disabled={state.isSavingProfile} className="flex flex-col flex-1 space-y-8 w-full group min-w-0">
                        
                        {/* Full Name Input Group */}
                        <div className="flex flex-col min-w-0 space-y-1 relative">
                          <Label htmlFor="member_name" className={LABEL_BASE_STYLES}>Full Name</Label>
                          <Input 
                            id="member_name"
                            type="text" 
                            value={state.profileForm.member_name} 
                            onChange={(e) => handlers.handleProfileChange('member_name', e.target.value)} 
                            placeholder="Authorized Signatory Name"
                            className={`${INPUT_BASE_STYLES} px-5`}
                          />
                        </div>

                        {/* Email Address Input Group */}
                        <div className="flex flex-col min-w-0 space-y-1 relative">
                          <Label htmlFor="member_email" className={LABEL_BASE_STYLES}>Primary Email Address</Label>
                          <div className="relative w-full">
                            <Input 
                              id="member_email"
                              type="email" 
                              value={state.profileForm.member_email} 
                              onChange={(e) => handlers.handleProfileChange('member_email', e.target.value)} 
                              placeholder="executive@domain.com"
                              className={`${INPUT_BASE_STYLES} px-5 pr-14`}
                            />
                            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-[#d4af37] flex items-center justify-center bg-[#161616]">
                               <BadgeCheck className="w-5 h-5 stroke-[1.5px]" />
                            </div>
                          </div>
                        </div>

                        {/* Contact Number Input Group */}
                        <div className="flex flex-col min-w-0 space-y-1 relative">
                          <Label htmlFor="member_phone" className={LABEL_BASE_STYLES}>Direct Communication Line</Label>
                          <div className="relative w-full">
                            <div className="absolute left-[1px] top-[1px] bottom-[1px] w-[64px] bg-[#1a1a1a] rounded-l-[1px] border-r border-[#2a2a2a] flex items-center justify-center pointer-events-none">
                               <span className="font-body text-xs font-semibold text-[#888888] tracking-widest">+212</span>
                            </div>
                            <Input 
                              id="member_phone"
                              type="tel" 
                              value={state.profileForm.member_phone} 
                              onChange={(e) => handlers.handleProfileChange('member_phone', e.target.value)} 
                              placeholder="600 000 000"
                              className={`${INPUT_BASE_STYLES} pl-[84px] pr-5`}
                            />
                            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-[#555555]">
                               <Phone className="w-5 h-5 stroke-[1.5px]" />
                            </div>
                          </div>
                        </div>

                        {/* Primary CTA Bottom Aligned */}
                        <div className="pt-8 mt-auto w-full">
                          <Button 
                            onClick={handlers.submitProfile} 
                            disabled={state.isSavingProfile}
                            className="w-full h-14 bg-[#d4af37] text-[#080808] border-none rounded-[2px] px-8 py-5 flex items-center justify-center font-body font-bold text-sm tracking-[0.1em] uppercase transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#b8860b] hover:shadow-[0_0_24px_-4px_#d4af3766] hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808] active:scale-[0.98] truncate"
                          >
                            {state.isSavingProfile ? (
                               <span className="flex items-center gap-3 truncate">
                                  <Loader2 className="w-4 h-4 animate-spin text-[#080808] shrink-0" /> Restructuring Dossier...
                               </span>
                            ) : (
                               <span className="truncate">Confirm Personal Details</span>
                            )}
                          </Button>
                        </div>
                      </fieldset>
                    </article>

                    {/* True Etched Vertical Divider for Grid Split Pane (Avoids red-line borders) */}
                    <div className="hidden lg:block w-[1px] bg-gradient-to-b from-transparent via-[#ffffff10] to-transparent h-[75%] my-auto" />

                    {/* COLUMN B: Security & Authentication Module */}
                    <article className="p-8 md:p-12 lg:p-16 flex flex-col relative z-10 w-full min-w-0">
                      <header className="mb-10 flex items-center justify-between pointer-events-none">
                        <div className="flex flex-col min-w-0">
                           <span className="font-body text-xs font-semibold tracking-[0.2em] uppercase text-[#888888] mb-2 truncate">Infrastructure</span>
                           <h2 className="font-header text-3xl font-bold uppercase tracking-tight text-[#f5f5f5] truncate">Security Credentials</h2>
                        </div>
                        <div className="size-14 rounded-full bg-[#1a1a1a]/80 backdrop-blur-md flex items-center justify-center text-[#888888] shadow-[inset_0_1px_0_0_#ffffff0d] shrink-0 ml-6 hidden sm:flex">
                           <KeyRound className="w-6 h-6 stroke-[1.5px]" />
                        </div>
                      </header>

                      <fieldset disabled={state.isSavingPassword} className="flex flex-col flex-1 space-y-8 w-full group min-w-0">
                        
                        {/* Current Password Input Group */}
                        <div className="flex flex-col min-w-0 space-y-1 relative">
                          <Label htmlFor="current_password" className={LABEL_BASE_STYLES}>Active Access Code (Current)</Label>
                          <div className="relative w-full">
                            <Input 
                              id="current_password"
                              type={state.showCurrentPassword ? "text" : "password"} 
                              value={state.passwordForm.current_password} 
                              onChange={(e) => handlers.handlePasswordChange('current_password', e.target.value)} 
                              placeholder="••••••••••••"
                              className={`${INPUT_BASE_STYLES} px-5 pr-[4.5rem] !font-mono tracking-widest`}
                            />
                            <Button 
                              type="button" 
                              variant="ghost" 
                              onClick={() => handlers.setShowCurrentPassword(!state.showCurrentPassword)}
                              className="absolute right-1.5 top-1/2 -translate-y-1/2 h-11 w-12 flex items-center justify-center text-[#555555] hover:text-[#f5f5f5] hover:bg-transparent transition-colors rounded-[2px] focus-visible:ring-2 focus-visible:ring-[#d4af37] outline-none shrink-0"
                            >
                              {state.showCurrentPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                              <span className="sr-only">Toggle password visibility</span>
                            </Button>
                          </div>
                        </div>

                        {/* New Password Input Group */}
                        <div className="flex flex-col min-w-0 space-y-1 relative">
                          <Label htmlFor="new_password" className={LABEL_BASE_STYLES}>New Protocol Cipher</Label>
                          <div className="relative w-full">
                            <Input 
                              id="new_password"
                              type={state.showNewPassword ? "text" : "password"} 
                              value={state.passwordForm.new_password} 
                              onChange={(e) => handlers.handlePasswordChange('new_password', e.target.value)} 
                              placeholder="••••••••••••"
                              className={`${INPUT_BASE_STYLES} px-5 pr-[4.5rem] !font-mono tracking-widest`}
                            />
                            <Button 
                              type="button" 
                              variant="ghost"
                              onClick={() => handlers.setShowNewPassword(!state.showNewPassword)}
                              className="absolute right-1.5 top-1/2 -translate-y-1/2 h-11 w-12 flex items-center justify-center text-[#555555] hover:text-[#f5f5f5] hover:bg-transparent transition-colors rounded-[2px] focus-visible:ring-2 focus-visible:ring-[#d4af37] outline-none shrink-0"
                            >
                              {state.showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                              <span className="sr-only">Toggle password visibility</span>
                            </Button>
                          </div>
                        </div>

                        {/* Confirm Password Input Group */}
                        <div className="flex flex-col min-w-0 space-y-1 relative">
                          <Label htmlFor="confirm_password" className={LABEL_BASE_STYLES}>Re-enter New Protocol</Label>
                          <div className="relative w-full">
                            <Input 
                              id="confirm_password"
                              type={state.showConfirmPassword ? "text" : "password"} 
                              value={state.passwordForm.confirm_password} 
                              onChange={(e) => handlers.handlePasswordChange('confirm_password', e.target.value)} 
                              placeholder="••••••••••••"
                              className={`${INPUT_BASE_STYLES} px-5 pr-[4.5rem] !font-mono tracking-widest`}
                            />
                            <Button 
                              type="button" 
                              variant="ghost"
                              onClick={() => handlers.setShowConfirmPassword(!state.showConfirmPassword)}
                              className="absolute right-1.5 top-1/2 -translate-y-1/2 h-11 w-12 flex items-center justify-center text-[#555555] hover:text-[#f5f5f5] hover:bg-transparent transition-colors rounded-[2px] focus-visible:ring-2 focus-visible:ring-[#d4af37] outline-none shrink-0"
                            >
                              {state.showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                              <span className="sr-only">Toggle password visibility</span>
                            </Button>
                          </div>
                        </div>

                        {/* Secondary CTA Bottom Aligned */}
                        <div className="pt-8 mt-auto w-full">
                          <Button 
                            onClick={handlers.submitPassword} 
                            disabled={state.isSavingPassword}
                            className="w-full h-14 bg-transparent text-[#f5f5f5] border border-[#2a2a2a] rounded-[2px] px-8 py-5 flex items-center justify-center font-body font-bold text-sm tracking-[0.1em] uppercase transition-all duration-500 hover:bg-[#1a1a1a] hover:border-[#888888]/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808] active:scale-[0.98] truncate"
                          >
                            {state.isSavingPassword ? (
                               <span className="flex items-center gap-3 truncate text-[#888888]">
                                  <Loader2 className="w-4 h-4 animate-spin shrink-0" /> Compiling Credentials...
                               </span>
                            ) : (
                               <span className="flex items-center gap-2 truncate">
                                  <Lock className="w-4 h-4 text-[#888888] shrink-0" /> Update Security Matrix
                               </span>
                            )}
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
    </div>
  )
}
