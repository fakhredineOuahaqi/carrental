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
  return <section data-controller-name="Admin Authentication" className="relative min-h-screen w-full flex items-center justify-center bg-background overflow-hidden">
      {/* Cinematic Background Layer */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <EditableImg propKey="admin_auth_bg" keywords="luxury car interior dark" className="w-full h-full object-cover opacity-20 grayscale brightness-50" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
      </div>

      {/* Main Content Container */}
      <div className="container relative z-10 mx-auto px-4 md:px-8 flex items-center justify-center">
        <Card className="w-full max-w-[440px] border-border bg-card/60 backdrop-blur-xl shadow-2xl transition-all duration-500">
          <CardHeader className="space-y-1.5 pb-8 text-center pt-8">
            <div className="flex justify-center mb-6">
              <div className="flex items-center justify-center w-14 h-14 rounded-full bg-secondary border border-border shadow-inner">
                <ShieldCheck className="w-7 h-7 text-primary" />
              </div>
            </div>
            <div className="space-y-1">
              <p className="font-display text-sm font-semibold tracking-widest text-primary uppercase">
                MoroRide Admin
              </p>
              <CardTitle className="text-3xl font-header font-bold tracking-tight text-foreground">
                Portal Access
              </CardTitle>
            </div>
            <CardDescription className="text-muted-foreground font-body text-sm pt-1">
              Enter credentials to manage luxury operations
            </CardDescription>
          </CardHeader>
          
          <CardContent className="px-8">
            <form onSubmit={handlers.handleSubmit} className="space-y-5">
              <fieldset disabled={state.isLoading} className="space-y-5 group transition-opacity duration-300 disabled:opacity-60">
                <div className="space-y-2">
                  <Label htmlFor="account" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground ml-1">
                    Account
                  </Label>
                  <Input data-auto="account" id="account" type="text" value={state.formData.account} onChange={e => handlers.handleFieldChange('account', e.target.value)} placeholder="Admin username or email" required className="h-11 bg-input/50 border-border focus:ring-1 focus:ring-primary focus:border-primary transition-all px-4" />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="password" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground ml-1">
                    Password
                  </Label>
                  <Input data-auto="password" id="password" type="password" value={state.formData.password} onChange={e => handlers.handleFieldChange('password', e.target.value)} placeholder="Enter security key" required className="h-11 bg-input/50 border-border focus:ring-1 focus:ring-primary focus:border-primary transition-all px-4" />
                </div>

                {state.inlineError && <Alert variant="destructive" className="bg-destructive/10 border-destructive/20 py-3">
                    <AlertCircle className="h-4 w-4" />
                    <AlertTitle className="text-xs font-bold uppercase tracking-tight">Security Alert</AlertTitle>
                    <AlertDescription className="text-xs opacity-90 leading-relaxed">
                      {state.inlineError}
                    </AlertDescription>
                  </Alert>}

                <Button data-auto="submit" type="submit" disabled={state.isLoading} className="w-full h-11 bg-primary text-primary-foreground hover:bg-primary/90 font-semibold tracking-wide shadow-xs transition-all active:scale-[0.98] flex items-center justify-center gap-2">
                  {state.isLoading ? <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Authenticating...
                    </> : 'Sign In to Dashboard'}
                </Button>
              </fieldset>
            </form>
          </CardContent>
          
          <CardFooter className="flex flex-col space-y-4 px-8 pb-10 pt-4">
            <div className="relative w-full">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-border" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-2 text-muted-foreground">New Access</span>
              </div>
            </div>
            
            <div className="flex items-center justify-center gap-1.5 text-sm">
              <span className="text-muted-foreground">System access required?</span>
              <Button variant="link" onClick={handlers.handleGoToRegister} disabled={state.isLoading} className="p-0 h-auto font-semibold text-primary hover:text-primary/80 transition-colors">
                Register
              </Button>
            </div>
          </CardFooter>
        </Card>
      </div>

      {/* Decorative Accents */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/30 to-transparent opacity-50" />
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-border" />
    </section>;
};
