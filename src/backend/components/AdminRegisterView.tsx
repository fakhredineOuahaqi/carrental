'use client';

import React from 'react';
import type { AdminRegisterState, AdminRegisterHandlers } from '@/backend/hooks/useAdminRegister';
import { Card, CardContent, CardHeader, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { ShieldCheck, User, Mail, Lock } from 'lucide-react';
import EditableImg from '@/@base/EditableImg';
interface Props {
  state: AdminRegisterState;
  handlers: AdminRegisterHandlers;
}

/**
 * AdminRegisterView
 * A premium, dark-themed registration interface for MoroRide administrators.
 * Features strict alignment, cinematic background, and high-contrast typography.
 */
export const AdminRegisterView = ({
  state,
  handlers
}: Props) => {
  return <main className="relative min-h-screen w-full flex items-center justify-center bg-background overflow-hidden" data-api-unique-id="adminregisterview-r7c0750660d69397e-s3814896939" data-api-unique-page-name="src/backend/components/AdminRegisterView">
      {/* Background Layer - Cinematic Atmosphere */}
      <div className="absolute inset-0 z-0" data-api-unique-id="adminregisterview-r8a9e34c95ae90e3c-s3814896939" data-api-unique-page-name="src/backend/components/AdminRegisterView">
        <EditableImg propKey="admin_register_bg" keywords="luxury dark aesthetic car interior" description="Atmospheric dark luxury vehicle background with subtle lighting" needLargeImage={true} className="w-full h-full object-cover opacity-30 grayscale" data-api-unique-id="adminregisterview-raa3e5f48ab0f013a-s3814896939" data-api-unique-page-name="src/backend/components/AdminRegisterView" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" data-api-unique-id="adminregisterview-r681240e8fba78e37-s3814896939" data-api-unique-page-name="src/backend/components/AdminRegisterView" />
      </div>

      <section data-controller-name="Admin Access Initialization" className="relative z-10 w-full flex items-center justify-center" data-api-unique-id="adminregisterview-rb73c82ae5a5ca109-s3814896939" data-api-unique-page-name="src/backend/components/AdminRegisterView">
        <div className="container mx-auto px-8 py-8 flex items-center justify-center" data-api-unique-id="adminregisterview-rca8dc31de2d84c63-s3814896939" data-api-unique-page-name="src/backend/components/AdminRegisterView">
          <Card className="w-full max-w-md border-border bg-card shadow-md animate-in fade-in zoom-in duration-500" data-api-unique-id="adminregisterview-r36d1c18eb6d51e74-s3814896939" data-api-unique-page-name="src/backend/components/AdminRegisterView">
            {/* 2.1 Brand & Header Module */}
            <CardHeader className="space-y-2 text-center pt-8" data-api-unique-id="adminregisterview-r4639bf7e8dd25256-s3814896939" data-api-unique-page-name="src/backend/components/AdminRegisterView">
              <div className="flex justify-center mb-4" data-api-unique-id="adminregisterview-rc47634075d84dc8f-s3814896939" data-api-unique-page-name="src/backend/components/AdminRegisterView">
                <div className="p-3 rounded-full bg-secondary border border-border" data-api-unique-id="adminregisterview-re54ab5d314315cfb-s3814896939" data-api-unique-page-name="src/backend/components/AdminRegisterView">
                  <ShieldCheck className="w-8 h-8 text-primary" data-api-unique-id="adminregisterview-r32e6276709cebd4f-s3814896939" data-api-unique-page-name="src/backend/components/AdminRegisterView" />
                </div>
              </div>
              <h1 className="font-display text-2xl font-semibold tracking-tight text-foreground" data-api-unique-id="adminregisterview-rdb5d2779e7898260-s3814896939" data-api-unique-page-name="src/backend/components/AdminRegisterView">
                MoroRide
              </h1>
              <div className="space-y-1" data-api-unique-id="adminregisterview-rcff771b87a0a1f17-s3814896939" data-api-unique-page-name="src/backend/components/AdminRegisterView">
                <h2 className="font-header text-lg font-medium text-foreground" data-api-unique-id="adminregisterview-r358045ae8039efc2-s3814896939" data-api-unique-page-name="src/backend/components/AdminRegisterView">
                  Initialize Administrator Access
                </h2>
                <p className="font-body text-xs text-muted-foreground uppercase tracking-widest" data-api-unique-id="adminregisterview-red51ab1fe415e35a-s3814896939" data-api-unique-page-name="src/backend/components/AdminRegisterView">
                  Restricted Executive System
                </p>
              </div>
            </CardHeader>

            <CardContent className="px-8 pb-6" data-api-unique-id="adminregisterview-rcb79b36841cfd0ff-s3814896939" data-api-unique-page-name="src/backend/components/AdminRegisterView">
              <form onSubmit={handlers.handleSubmit} className="space-y-5" data-api-unique-id="adminregisterview-rab34e0a94be29ae5-s3814896939" data-api-unique-page-name="src/backend/components/AdminRegisterView">
                {/* 2.2 Credentials Form Module */}
                <div className="space-y-4" data-api-unique-id="adminregisterview-rf067ccf5a8691c34-s3814896939" data-api-unique-page-name="src/backend/components/AdminRegisterView">
                  <div className="space-y-2" data-api-unique-id="adminregisterview-rd4957bea6713eac2-s3814896939" data-api-unique-page-name="src/backend/components/AdminRegisterView">
                    <Label htmlFor="member_account" className="font-body text-sm font-medium text-secondary-foreground" data-api-unique-id="adminregisterview-r7009f77d000ffb3d-s3814896939" data-api-unique-page-name="src/backend/components/AdminRegisterView">
                      Admin Account
                    </Label>
                    <div className="relative group" data-api-unique-id="adminregisterview-ra4c48ff36920eff6-s3814896939" data-api-unique-page-name="src/backend/components/AdminRegisterView">
                      <Input id="member_account" type="text" placeholder="Assign system username" className="font-body bg-input border-border h-11 px-4 focus:ring-1 focus:ring-primary focus:border-primary transition-all" required disabled={state.isSubmitting} value={state.formData.member_account} onChange={e => handlers.handleFormChange('member_account', e.target.value)} data-api-unique-id="adminregisterview-r1217c000f42eed7d-s3814896939" data-api-unique-page-name="src/backend/components/AdminRegisterView" />
                    </div>
                  </div>

                  <div className="space-y-2" data-api-unique-id="adminregisterview-rfa5f49c5fbc55300-s3814896939" data-api-unique-page-name="src/backend/components/AdminRegisterView">
                    <Label htmlFor="member_email" className="font-body text-sm font-medium text-secondary-foreground" data-api-unique-id="adminregisterview-re9f023664f649515-s3814896939" data-api-unique-page-name="src/backend/components/AdminRegisterView">
                      Admin Email
                    </Label>
                    <div className="relative group" data-api-unique-id="adminregisterview-r0094d424ba06fc22-s3814896939" data-api-unique-page-name="src/backend/components/AdminRegisterView">
                      <Input id="member_email" type="email" placeholder="executive@mororide.com" className="font-body bg-input border-border h-11 px-4 focus:ring-1 focus:ring-primary focus:border-primary transition-all" required disabled={state.isSubmitting} value={state.formData.member_email} onChange={e => handlers.handleFormChange('member_email', e.target.value)} data-api-unique-id="adminregisterview-r04fdb65a9875fa78-s3814896939" data-api-unique-page-name="src/backend/components/AdminRegisterView" />
                    </div>
                  </div>

                  {/* Authentication Grid */}
                  <div className="grid grid-cols-1 gap-4" data-api-unique-id="adminregisterview-r0851274e3534696e-s3814896939" data-api-unique-page-name="src/backend/components/AdminRegisterView">
                    <div className="space-y-2" data-api-unique-id="adminregisterview-r1bcca29ed43e8ea3-s3814896939" data-api-unique-page-name="src/backend/components/AdminRegisterView">
                      <Label htmlFor="member_password" className="font-body text-sm font-medium text-secondary-foreground" data-api-unique-id="adminregisterview-rd92695fd14566420-s3814896939" data-api-unique-page-name="src/backend/components/AdminRegisterView">
                        Security Password
                      </Label>
                      <Input id="member_password" type="password" placeholder="••••••••" className="font-body bg-input border-border h-11 px-4 focus:ring-1 focus:ring-primary focus:border-primary transition-all" required disabled={state.isSubmitting} value={state.formData.member_password} onChange={e => handlers.handleFormChange('member_password', e.target.value)} data-api-unique-id="adminregisterview-rfdd3579519c6fb2b-s3814896939" data-api-unique-page-name="src/backend/components/AdminRegisterView" />
                    </div>

                    <div className="space-y-2" data-api-unique-id="adminregisterview-rddaa88f07fb55c6c-s3814896939" data-api-unique-page-name="src/backend/components/AdminRegisterView">
                      <Label htmlFor="confirm_password" className="font-body text-sm font-medium text-secondary-foreground" data-api-unique-id="adminregisterview-rea3f55594515ddb3-s3814896939" data-api-unique-page-name="src/backend/components/AdminRegisterView">
                        Confirm Access Key
                      </Label>
                      <Input id="confirm_password" type="password" placeholder="••••••••" className="font-body bg-input border-border h-11 px-4 focus:ring-1 focus:ring-primary focus:border-primary transition-all" required disabled={state.isSubmitting} value={state.formData.confirm_password} onChange={e => handlers.handleFormChange('confirm_password', e.target.value)} data-api-unique-id="adminregisterview-r89c13a8132676fa8-s3814896939" data-api-unique-page-name="src/backend/components/AdminRegisterView" />
                    </div>
                  </div>
                </div>

                {/* 2.3 Primary Action Module */}
                <div className="pt-2" data-api-unique-id="adminregisterview-rbf1c32aef0124576-s3814896939" data-api-unique-page-name="src/backend/components/AdminRegisterView">
                  <Button type="submit" disabled={state.isSubmitting} className="w-full h-11 bg-primary text-primary-foreground font-header font-semibold hover:bg-primary/90 transition-colors shadow-xs" data-api-unique-id="adminregisterview-r5f56b6b98ba7108f-s3814896939" data-api-unique-page-name="src/backend/components/AdminRegisterView">
                    {state.isSubmitting ? <span className="flex items-center gap-2" data-api-unique-id="adminregisterview-r76b509fbe694ed5b-s3814896939" data-api-unique-page-name="src/backend/components/AdminRegisterView">
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" data-api-unique-id="adminregisterview-r92b87e27d2ba3cc9-s3814896939" data-api-unique-page-name="src/backend/components/AdminRegisterView" />
                        Authorizing...
                      </span> : 'Authorize & Create Account'}
                  </Button>
                </div>
              </form>
            </CardContent>

            {/* 2.4 Secondary Navigation Footer */}
            <CardFooter className="flex flex-col items-center border-t border-border bg-secondary/30 px-8 py-6 rounded-b-lg" data-api-unique-id="adminregisterview-refdad53f965d8a3f-s3814896939" data-api-unique-page-name="src/backend/components/AdminRegisterView">
              <p className="font-body text-sm text-muted-foreground mb-2" data-api-unique-id="adminregisterview-r5d7d2d6601468c18-s3814896939" data-api-unique-page-name="src/backend/components/AdminRegisterView">
                Already hold an active credential?
              </p>
              <Button variant="ghost" type="button" className="font-body text-primary hover:text-primary-foreground hover:bg-primary transition-all p-0 h-auto" disabled={state.isSubmitting} onClick={handlers.handleNavigateToLogin} data-api-unique-id="adminregisterview-r0acbf22d451299d4-s3814896939" data-api-unique-page-name="src/backend/components/AdminRegisterView">
                Access Login Gateway
              </Button>
            </CardFooter>
          </Card>
        </div>
      </section>
    </main>;
};