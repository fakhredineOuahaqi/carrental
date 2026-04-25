'use client'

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
export const AdminRegisterView = ({ state, handlers }: Props) => {
  return (
    <main className="relative min-h-screen w-full flex items-center justify-center bg-background overflow-hidden">
      {/* Background Layer - Cinematic Atmosphere */}
      <div className="absolute inset-0 z-0">
        <EditableImg
          propKey="admin_register_bg"
          keywords="luxury dark aesthetic car interior"
          description="Atmospheric dark luxury vehicle background with subtle lighting"
          needLargeImage={true}
          className="w-full h-full object-cover opacity-30 grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
      </div>

      <section 
        data-controller-name="Admin Access Initialization"
        className="relative z-10 w-full flex items-center justify-center"
      >
        <div className="container mx-auto px-8 py-8 flex items-center justify-center">
          <Card className="w-full max-w-md border-border bg-card shadow-md animate-in fade-in zoom-in duration-500">
            {/* 2.1 Brand & Header Module */}
            <CardHeader className="space-y-2 text-center pt-8">
              <div className="flex justify-center mb-4">
                <div className="p-3 rounded-full bg-secondary border border-border">
                  <ShieldCheck className="w-8 h-8 text-primary" />
                </div>
              </div>
              <h1 className="font-display text-2xl font-semibold tracking-tight text-foreground">
                MoroRide
              </h1>
              <div className="space-y-1">
                <h2 className="font-header text-lg font-medium text-foreground">
                  Initialize Administrator Access
                </h2>
                <p className="font-body text-xs text-muted-foreground uppercase tracking-widest">
                  Restricted Executive System
                </p>
              </div>
            </CardHeader>

            <CardContent className="px-8 pb-6">
              <form onSubmit={handlers.handleSubmit} className="space-y-5">
                {/* 2.2 Credentials Form Module */}
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label 
                      htmlFor="member_account" 
                      className="font-body text-sm font-medium text-secondary-foreground"
                    >
                      Admin Account
                    </Label>
                    <div className="relative group">
                      <Input
                        id="member_account"
                        type="text"
                        placeholder="Assign system username"
                        className="font-body bg-input border-border h-11 px-4 focus:ring-1 focus:ring-primary focus:border-primary transition-all"
                        required
                        disabled={state.isSubmitting}
                        value={state.formData.member_account}
                        onChange={(e) => handlers.handleFormChange('member_account', e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label 
                      htmlFor="member_email" 
                      className="font-body text-sm font-medium text-secondary-foreground"
                    >
                      Admin Email
                    </Label>
                    <div className="relative group">
                      <Input
                        id="member_email"
                        type="email"
                        placeholder="executive@mororide.com"
                        className="font-body bg-input border-border h-11 px-4 focus:ring-1 focus:ring-primary focus:border-primary transition-all"
                        required
                        disabled={state.isSubmitting}
                        value={state.formData.member_email}
                        onChange={(e) => handlers.handleFormChange('member_email', e.target.value)}
                      />
                    </div>
                  </div>

                  {/* Authentication Grid */}
                  <div className="grid grid-cols-1 gap-4">
                    <div className="space-y-2">
                      <Label 
                        htmlFor="member_password" 
                        className="font-body text-sm font-medium text-secondary-foreground"
                      >
                        Security Password
                      </Label>
                      <Input
                        id="member_password"
                        type="password"
                        placeholder="••••••••"
                        className="font-body bg-input border-border h-11 px-4 focus:ring-1 focus:ring-primary focus:border-primary transition-all"
                        required
                        disabled={state.isSubmitting}
                        value={state.formData.member_password}
                        onChange={(e) => handlers.handleFormChange('member_password', e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label 
                        htmlFor="confirm_password" 
                        className="font-body text-sm font-medium text-secondary-foreground"
                      >
                        Confirm Access Key
                      </Label>
                      <Input
                        id="confirm_password"
                        type="password"
                        placeholder="••••••••"
                        className="font-body bg-input border-border h-11 px-4 focus:ring-1 focus:ring-primary focus:border-primary transition-all"
                        required
                        disabled={state.isSubmitting}
                        value={state.formData.confirm_password}
                        onChange={(e) => handlers.handleFormChange('confirm_password', e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                {/* 2.3 Primary Action Module */}
                <div className="pt-2">
                  <Button
                    type="submit"
                    disabled={state.isSubmitting}
                    className="w-full h-11 bg-primary text-primary-foreground font-header font-semibold hover:bg-primary/90 transition-colors shadow-xs"
                  >
                    {state.isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                        Authorizing...
                      </span>
                    ) : (
                      'Authorize & Create Account'
                    )}
                  </Button>
                </div>
              </form>
            </CardContent>

            {/* 2.4 Secondary Navigation Footer */}
            <CardFooter className="flex flex-col items-center border-t border-border bg-secondary/30 px-8 py-6 rounded-b-lg">
              <p className="font-body text-sm text-muted-foreground mb-2">
                Already hold an active credential?
              </p>
              <Button
                variant="ghost"
                type="button"
                className="font-body text-primary hover:text-primary-foreground hover:bg-primary transition-all p-0 h-auto"
                disabled={state.isSubmitting}
                onClick={handlers.handleNavigateToLogin}
              >
                Access Login Gateway
              </Button>
            </CardFooter>
          </Card>
        </div>
      </section>
    </main>
  );
};
