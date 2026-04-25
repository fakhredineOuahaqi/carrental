'use client';

import React from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Loader2, AlertCircle, ShieldCheck } from "lucide-react";
import EditableImg from '@/@base/EditableImg';
import type { AdminLoginState, AdminLoginHandlers } from '@/backend/hooks/useAdminLogin';
interface Props {
  state: AdminLoginState;
  handlers: AdminLoginHandlers;
}
export const AdminLoginView = ({
  state,
  handlers
}: Props) => {
  return <section data-controller-name="Admin Authentication" className="relative min-h-screen w-full flex items-center justify-center bg-background overflow-hidden" data-api-unique-id="adminloginview-rbbffbc1bfdf3a431-s2480574544" data-api-unique-page-name="src/backend/components/AdminLoginView">
      {/* Cinematic Background Layer */}
      <div className="absolute inset-0 z-0 pointer-events-none" data-api-unique-id="adminloginview-r97fdb08a2fe0c53a-s2480574544" data-api-unique-page-name="src/backend/components/AdminLoginView">
        <EditableImg propKey="admin_auth_bg" keywords="luxury car interior dark" className="w-full h-full object-cover opacity-20 grayscale brightness-50" data-api-unique-id="adminloginview-r3f22314657185ecb-s2480574544" data-api-unique-page-name="src/backend/components/AdminLoginView" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" data-api-unique-id="adminloginview-r5da40c48bf50be8f-s2480574544" data-api-unique-page-name="src/backend/components/AdminLoginView" />
      </div>

      {/* Main Content Container */}
      <div className="container relative z-10 mx-auto px-4 md:px-8 flex items-center justify-center" data-api-unique-id="adminloginview-raea28e4da6447936-s2480574544" data-api-unique-page-name="src/backend/components/AdminLoginView">
        <Card className="w-full max-w-[440px] border-border bg-card/60 backdrop-blur-xl shadow-2xl transition-all duration-500" data-api-unique-id="adminloginview-r35ff306c3886e54e-s2480574544" data-api-unique-page-name="src/backend/components/AdminLoginView">
          <CardHeader className="space-y-1.5 pb-8 text-center pt-8" data-api-unique-id="adminloginview-rc3c816eb50007f65-s2480574544" data-api-unique-page-name="src/backend/components/AdminLoginView">
            <div className="flex justify-center mb-6" data-api-unique-id="adminloginview-r520511f0d1606666-s2480574544" data-api-unique-page-name="src/backend/components/AdminLoginView">
              <div className="flex items-center justify-center w-14 h-14 rounded-full bg-secondary border border-border shadow-inner" data-api-unique-id="adminloginview-r6166be85896088c3-s2480574544" data-api-unique-page-name="src/backend/components/AdminLoginView">
                <ShieldCheck className="w-7 h-7 text-primary" data-api-unique-id="adminloginview-r37898a3d4f038025-s2480574544" data-api-unique-page-name="src/backend/components/AdminLoginView" />
              </div>
            </div>
            <div className="space-y-1" data-api-unique-id="adminloginview-r6319ed5a4a0e7a1a-s2480574544" data-api-unique-page-name="src/backend/components/AdminLoginView">
              <p className="font-display text-sm font-semibold tracking-widest text-primary uppercase" data-api-unique-id="adminloginview-ra4f30845debbd876-s2480574544" data-api-unique-page-name="src/backend/components/AdminLoginView">
                MoroRide Admin
              </p>
              <CardTitle className="text-3xl font-header font-bold tracking-tight text-foreground" data-api-unique-id="adminloginview-r8c0e51d0e6e84cfa-s2480574544" data-api-unique-page-name="src/backend/components/AdminLoginView">
                Portal Access
              </CardTitle>
            </div>
            <CardDescription className="text-muted-foreground font-body text-sm pt-1" data-api-unique-id="adminloginview-rff4333dffca790cc-s2480574544" data-api-unique-page-name="src/backend/components/AdminLoginView">
              Enter credentials to manage luxury operations
            </CardDescription>
          </CardHeader>
          
          <CardContent className="px-8" data-api-unique-id="adminloginview-r1a860fbefeb2ed5c-s2480574544" data-api-unique-page-name="src/backend/components/AdminLoginView">
            <form onSubmit={handlers.handleSubmit} className="space-y-5" data-api-unique-id="adminloginview-r281d722da54f4e15-s2480574544" data-api-unique-page-name="src/backend/components/AdminLoginView">
              <fieldset disabled={state.isLoading} className="space-y-5 group transition-opacity duration-300 disabled:opacity-60" data-api-unique-id="adminloginview-r57fb254dad0f061a-s2480574544" data-api-unique-page-name="src/backend/components/AdminLoginView">
                <div className="space-y-2" data-api-unique-id="adminloginview-ra490c6451904cd4d-s2480574544" data-api-unique-page-name="src/backend/components/AdminLoginView">
                  <Label htmlFor="account" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground ml-1" data-api-unique-id="adminloginview-recafbbfbc349126e-s2480574544" data-api-unique-page-name="src/backend/components/AdminLoginView">
                    Account
                  </Label>
                  <Input data-auto="account" id="account" type="text" value={state.formData.account} onChange={e => handlers.handleFieldChange('account', e.target.value)} placeholder="Admin username or email" required className="h-11 bg-input/50 border-border focus:ring-1 focus:ring-primary focus:border-primary transition-all px-4" data-api-unique-id="adminloginview-r597bc744cd9feee8-s2480574544" data-api-unique-page-name="src/backend/components/AdminLoginView" />
                </div>
                
                <div className="space-y-2" data-api-unique-id="adminloginview-r9eb90bd92b5d1959-s2480574544" data-api-unique-page-name="src/backend/components/AdminLoginView">
                  <Label htmlFor="password" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground ml-1" data-api-unique-id="adminloginview-rbba6b1409559d2cc-s2480574544" data-api-unique-page-name="src/backend/components/AdminLoginView">
                    Password
                  </Label>
                  <Input data-auto="password" id="password" type="password" value={state.formData.password} onChange={e => handlers.handleFieldChange('password', e.target.value)} placeholder="Enter security key" required className="h-11 bg-input/50 border-border focus:ring-1 focus:ring-primary focus:border-primary transition-all px-4" data-api-unique-id="adminloginview-r821bacaf04a0c505-s2480574544" data-api-unique-page-name="src/backend/components/AdminLoginView" />
                </div>

                {state.inlineError && <Alert variant="destructive" className="bg-destructive/10 border-destructive/20 py-3" data-api-unique-id="adminloginview-rbb86a52b3fb98a7d-s2480574544" data-api-unique-page-name="src/backend/components/AdminLoginView">
                    <AlertCircle className="h-4 w-4" data-api-unique-id="adminloginview-r7d53556ca37e43a5-s2480574544" data-api-unique-page-name="src/backend/components/AdminLoginView" />
                    <AlertTitle className="text-xs font-bold uppercase tracking-tight" data-api-unique-id="adminloginview-r7380352e0f8866cc-s2480574544" data-api-unique-page-name="src/backend/components/AdminLoginView">Security Alert</AlertTitle>
                    <AlertDescription className="text-xs opacity-90 leading-relaxed" data-api-unique-id="adminloginview-ra37dbfb1ed2afa84-s2480574544" data-api-unique-page-name="src/backend/components/AdminLoginView">
                      {state.inlineError}
                    </AlertDescription>
                  </Alert>}

                <Button data-auto="submit" type="submit" disabled={state.isLoading} className="w-full h-11 bg-primary text-primary-foreground hover:bg-primary/90 font-semibold tracking-wide shadow-xs transition-all active:scale-[0.98] flex items-center justify-center gap-2" data-api-unique-id="adminloginview-re1ead2bc12dd891c-s2480574544" data-api-unique-page-name="src/backend/components/AdminLoginView">
                  {state.isLoading ? <>
                      <Loader2 className="h-4 w-4 animate-spin" data-api-unique-id="adminloginview-r415b1432ab05a667-s2480574544" data-api-unique-page-name="src/backend/components/AdminLoginView" />
                      Authenticating...
                    </> : 'Sign In to Dashboard'}
                </Button>
              </fieldset>
            </form>
          </CardContent>
          
          <CardFooter className="flex flex-col space-y-4 px-8 pb-10 pt-4" data-api-unique-id="adminloginview-r2f41fdada06bd844-s2480574544" data-api-unique-page-name="src/backend/components/AdminLoginView">
            <div className="relative w-full" data-api-unique-id="adminloginview-r30d1c282f5ce9b8d-s2480574544" data-api-unique-page-name="src/backend/components/AdminLoginView">
              <div className="absolute inset-0 flex items-center" data-api-unique-id="adminloginview-r9a1d406cfd354fac-s2480574544" data-api-unique-page-name="src/backend/components/AdminLoginView">
                <span className="w-full border-t border-border" data-api-unique-id="adminloginview-r1d486b403283c4ff-s2480574544" data-api-unique-page-name="src/backend/components/AdminLoginView" />
              </div>
              <div className="relative flex justify-center text-xs uppercase" data-api-unique-id="adminloginview-re70bea90c4f183b0-s2480574544" data-api-unique-page-name="src/backend/components/AdminLoginView">
                <span className="bg-card px-2 text-muted-foreground" data-api-unique-id="adminloginview-rc0324b4753e894f9-s2480574544" data-api-unique-page-name="src/backend/components/AdminLoginView">New Access</span>
              </div>
            </div>
            
            <div className="flex items-center justify-center gap-1.5 text-sm" data-api-unique-id="adminloginview-r04d8ac874111fb26-s2480574544" data-api-unique-page-name="src/backend/components/AdminLoginView">
              <span className="text-muted-foreground" data-api-unique-id="adminloginview-r5d33faa6cc7710c4-s2480574544" data-api-unique-page-name="src/backend/components/AdminLoginView">System access required?</span>
              <Button variant="link" onClick={handlers.handleGoToRegister} disabled={state.isLoading} className="p-0 h-auto font-semibold text-primary hover:text-primary/80 transition-colors" data-api-unique-id="adminloginview-r27f1ad9f3e11db15-s2480574544" data-api-unique-page-name="src/backend/components/AdminLoginView">
                Register
              </Button>
            </div>
          </CardFooter>
        </Card>
      </div>

      {/* Decorative Accents */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/30 to-transparent opacity-50" data-api-unique-id="adminloginview-r7bcfa43b7fca6731-s2480574544" data-api-unique-page-name="src/backend/components/AdminLoginView" />
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-border" data-api-unique-id="adminloginview-r33a662e52b0b19be-s2480574544" data-api-unique-page-name="src/backend/components/AdminLoginView" />
    </section>;
};