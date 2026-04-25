'use client';

import { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { AdminRegister, AdminDashboard } from '@/backend/route-params';
import { adminLogin, type AdminLoginInput } from '@/backend/actions/AdminLogin';
import { useAdminSession } from '@/tools/BackendSession';
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
export default function AdminLoginPage() {
  // ===== State =====
  const [formData, setFormData] = useState<AdminLoginInput>({
    account: '',
    password: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [inlineError, setInlineError] = useState<string | null>(null);
  const router = useRouter();
  const {
    set
  } = useAdminSession();

  // ===== Handlers =====
  const handleFieldChange = useCallback(<K extends keyof AdminLoginInput,>(field: K, value: AdminLoginInput[K]) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  }, []);
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.account || !formData.password) {
      setInlineError('Account and password are required.');
      return;
    }
    setIsLoading(true);
    setInlineError(null);
    try {
      const result = await adminLogin(formData);

      // Update session store with returned token and user info
      set({
        token: result.token,
        user_id: result.session.userId,
        username: result.session.account
      });
      toast.success('Login successful');
      AdminDashboard.navigateTo(router);
    } catch (error: any) {
      const errorMessage = error.message || 'Authentication failed. Please check your credentials.';
      setInlineError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };
  const handleGoToRegister = useCallback(() => {
    AdminRegister.navigateTo(router);
  }, [router]);

  // ===== Render =====
  return <main data-api-unique-id='adminloginview-skeleton-with-logic-r4eb1e1e10051415f-s1715472190' data-api-unique-page-name='src/backend/components/AdminLoginView_skeleton_with_logic'>
      <div data-api-unique-id='adminloginview-skeleton-with-logic-rc380d29520e6cef7-s1715472190' data-api-unique-page-name='src/backend/components/AdminLoginView_skeleton_with_logic'>
        {/* Cinematic Background Layer Structure */}
        <div aria-hidden="true" data-api-unique-id='adminloginview-skeleton-with-logic-r258ddc7d0e92daff-s1715472190' data-api-unique-page-name='src/backend/components/AdminLoginView_skeleton_with_logic' />
        
        {/* Authentication Panel */}
        <Card data-api-unique-id='adminloginview-skeleton-with-logic-rd323efdb1725c61d-s1715472190' data-api-unique-page-name='src/backend/components/AdminLoginView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='adminloginview-skeleton-with-logic-r4f98998d216d08c2-s1715472190' data-api-unique-page-name='src/backend/components/AdminLoginView_skeleton_with_logic'>
            <div data-api-unique-id='adminloginview-skeleton-with-logic-raa30c0e843a00488-s1715472190' data-api-unique-page-name='src/backend/components/AdminLoginView_skeleton_with_logic'>MoroRide Admin</div>
            <CardTitle data-api-unique-id='adminloginview-skeleton-with-logic-ra3302be347f46e6d-s1715472190' data-api-unique-page-name='src/backend/components/AdminLoginView_skeleton_with_logic'>Portal Access</CardTitle>
            <CardDescription data-api-unique-id='adminloginview-skeleton-with-logic-r7d0eb8e6c93948e3-s1715472190' data-api-unique-page-name='src/backend/components/AdminLoginView_skeleton_with_logic'>Enter credentials to manage operations</CardDescription>
          </CardHeader>
          
          <CardContent data-api-unique-id='adminloginview-skeleton-with-logic-r06658a1d9de90fb7-s1715472190' data-api-unique-page-name='src/backend/components/AdminLoginView_skeleton_with_logic'>
            <form onSubmit={handleSubmit} data-api-unique-id='adminloginview-skeleton-with-logic-r30767bddf6668e0a-s1715472190' data-api-unique-page-name='src/backend/components/AdminLoginView_skeleton_with_logic'>
              <fieldset disabled={isLoading} data-api-unique-id='adminloginview-skeleton-with-logic-r22bde2fc994e7c37-s1715472190' data-api-unique-page-name='src/backend/components/AdminLoginView_skeleton_with_logic'>
                <div data-api-unique-id='adminloginview-skeleton-with-logic-r4529120c44f24233-s1715472190' data-api-unique-page-name='src/backend/components/AdminLoginView_skeleton_with_logic'>
                  <Label htmlFor="account" data-api-unique-id='adminloginview-skeleton-with-logic-r8b92f512744af133-s1715472190' data-api-unique-page-name='src/backend/components/AdminLoginView_skeleton_with_logic'>Account</Label>
                  <Input id="account" type="text" value={formData.account} onChange={e => handleFieldChange('account', e.target.value)} placeholder="Enter admin account" required data-api-unique-id='adminloginview-skeleton-with-logic-r99db95d5763581ef-s1715472190' data-api-unique-page-name='src/backend/components/AdminLoginView_skeleton_with_logic' />
                </div>
                
                <div data-api-unique-id='adminloginview-skeleton-with-logic-r2e567eb5ebdc3d89-s1715472190' data-api-unique-page-name='src/backend/components/AdminLoginView_skeleton_with_logic'>
                  <Label htmlFor="password" data-api-unique-id='adminloginview-skeleton-with-logic-r63fd70fc75578bbc-s1715472190' data-api-unique-page-name='src/backend/components/AdminLoginView_skeleton_with_logic'>Password</Label>
                  <Input id="password" type="password" value={formData.password} onChange={e => handleFieldChange('password', e.target.value)} placeholder="Enter your password" required data-api-unique-id='adminloginview-skeleton-with-logic-rfba7f8377bf77690-s1715472190' data-api-unique-page-name='src/backend/components/AdminLoginView_skeleton_with_logic' />
                </div>

                {inlineError && <div role="alert" data-api-unique-id='adminloginview-skeleton-with-logic-r63aad67a22d6ba4c-s1715472190' data-api-unique-page-name='src/backend/components/AdminLoginView_skeleton_with_logic'>
                    <span data-api-unique-id='adminloginview-skeleton-with-logic-r308f9edc5eabe8ef-s1715472190' data-api-unique-page-name='src/backend/components/AdminLoginView_skeleton_with_logic'>{inlineError}</span>
                  </div>}

                <Button type="submit" disabled={isLoading} data-api-unique-id='adminloginview-skeleton-with-logic-r0e8bf70e5984c9c7-s1715472190' data-api-unique-page-name='src/backend/components/AdminLoginView_skeleton_with_logic'>
                  {isLoading ? 'Authenticating...' : 'Sign In'}
                </Button>
              </fieldset>
            </form>
          </CardContent>
          
          <CardFooter data-api-unique-id='adminloginview-skeleton-with-logic-r215e4a715ea12a32-s1715472190' data-api-unique-page-name='src/backend/components/AdminLoginView_skeleton_with_logic'>
            <span data-api-unique-id='adminloginview-skeleton-with-logic-rbdac2d90698d664d-s1715472190' data-api-unique-page-name='src/backend/components/AdminLoginView_skeleton_with_logic'>System access required?</span>
            <Button variant="link" onClick={handleGoToRegister} disabled={isLoading} data-api-unique-id='adminloginview-skeleton-with-logic-r7b130bc78690b1af-s1715472190' data-api-unique-page-name='src/backend/components/AdminLoginView_skeleton_with_logic'>
              Register
            </Button>
          </CardFooter>
        </Card>
      </div>
    </main>;
}