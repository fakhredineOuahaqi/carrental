'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { CustomerLogin, CustomerRegister, CustomerDashboard } from '@/frontend/route-params';
import { loginCustomer } from '@/frontend/actions/CustomerLogin';
import type { LoginCustomerInput } from '@/frontend/actions/CustomerLogin';
import { useUserSession } from '@/tools/FrontendSession';
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

// ===== 页面入参 =====
// From function_note

export default function CustomerLoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    redirect
  } = CustomerLogin.getParams(searchParams);
  const {
    set: setSession
  } = useUserSession();

  // ===== State =====
  interface FormFields {
    identifier: string;
    password: string;
  }
  const [formValues, setFormValues] = useState<FormFields>({
    identifier: '',
    password: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // A redirect parameter implies the user was intercepted during a booking interaction
  const hasPendingBooking = redirect && redirect.trim().length > 0;

  // ===== Handlers =====
  const handleFormFieldChange = <K extends keyof FormFields,>(field: K, value: FormFields[K]) => {
    setFormValues(prev => ({
      ...prev,
      [field]: value
    }));
    // Clear inline error when user starts typing again
    if (errorMessage) {
      setErrorMessage(null);
    }
  };
  const handleIgniteSession = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formValues.identifier || !formValues.password) {
      setErrorMessage('Please provide both account identifier and password.');
      return;
    }
    setIsSubmitting(true);
    setErrorMessage(null);
    try {
      const payload: LoginCustomerInput = {
        identifier: formValues.identifier,
        password: formValues.password
      };
      const result = await loginCustomer(payload);

      // Update global session store
      setSession({
        token: result.token,
        user_id: result.user.member_id,
        username: result.user.member_name || result.user.member_account,
        role: 'CUSTOMER'
      });

      // Navigate on success
      if (hasPendingBooking) {
        // Return to the saved booking flow (external dynamic route based on intercept logic)
        router.push(redirect);
      } else {
        // Default entry success flow
        CustomerDashboard.navigateTo(router);
      }
    } catch (error: any) {
      // Show inline error state without clearing entered account
      setErrorMessage(error.message || 'Authentication failed. Please check your credentials.');
      toast.error('Authentication Initialization Failed');
    } finally {
      setIsSubmitting(false);
    }
  };
  const navigateToRegistration = () => {
    CustomerRegister.navigateTo(router);
  };

  // ===== Render =====
  return <div data-api-unique-id='customerloginview-skeleton-with-logic-r65c3f3c91445b223-s19918833' data-api-unique-page-name='src/frontend/components/CustomerLoginView_skeleton_with_logic'>
      {/* 2-Column Dashboard Split */}
      <div data-api-unique-id='customerloginview-skeleton-with-logic-r72bee4947928e39f-s19918833' data-api-unique-page-name='src/frontend/components/CustomerLoginView_skeleton_with_logic'>
        {/* Left Column: Editorial */}
        <div data-api-unique-id='customerloginview-skeleton-with-logic-r0878d64d566a7590-s19918833' data-api-unique-page-name='src/frontend/components/CustomerLoginView_skeleton_with_logic'>
          <div data-api-unique-id='customerloginview-skeleton-with-logic-rd7e43a17cf7ecf40-s19918833' data-api-unique-page-name='src/frontend/components/CustomerLoginView_skeleton_with_logic'>
            <span data-api-unique-id='customerloginview-skeleton-with-logic-r25f813c71f9bdd13-s19918833' data-api-unique-page-name='src/frontend/components/CustomerLoginView_skeleton_with_logic'>MoroRide</span>
          </div>
          <h1 data-api-unique-id='customerloginview-skeleton-with-logic-r9ae1fe515a8ca8d7-s19918833' data-api-unique-page-name='src/frontend/components/CustomerLoginView_skeleton_with_logic'>RETURN TO THE JOURNEY</h1>
          <p data-api-unique-id='customerloginview-skeleton-with-logic-r550890c2350714e5-s19918833' data-api-unique-page-name='src/frontend/components/CustomerLoginView_skeleton_with_logic'>Your premium fleet awaits. Access your dashboard or resume your reservation.</p>

          {hasPendingBooking && <div role="alert" data-api-unique-id='customerloginview-skeleton-with-logic-rabae9c178fadd2da-s19918833' data-api-unique-page-name='src/frontend/components/CustomerLoginView_skeleton_with_logic'>
              <p data-api-unique-id='customerloginview-skeleton-with-logic-rd7fd4de2f42cee4c-s19918833' data-api-unique-page-name='src/frontend/components/CustomerLoginView_skeleton_with_logic'>You have a pending reservation in progress. Log in to continue.</p>
            </div>}
        </div>

        {/* Right Column: Ignition Form */}
        <div data-api-unique-id='customerloginview-skeleton-with-logic-rdc20f0dca8a87853-s19918833' data-api-unique-page-name='src/frontend/components/CustomerLoginView_skeleton_with_logic'>
          <h2 data-api-unique-id='customerloginview-skeleton-with-logic-r8cbf316785ee3dc8-s19918833' data-api-unique-page-name='src/frontend/components/CustomerLoginView_skeleton_with_logic'>SIGN IN TO ACCOUNT</h2>
          
          <form onSubmit={handleIgniteSession} data-api-unique-id='customerloginview-skeleton-with-logic-r0b45eb83323bb2d6-s19918833' data-api-unique-page-name='src/frontend/components/CustomerLoginView_skeleton_with_logic'>
            {/* Account Input Group */}
            <div data-api-unique-id='customerloginview-skeleton-with-logic-rd176b072f4065a52-s19918833' data-api-unique-page-name='src/frontend/components/CustomerLoginView_skeleton_with_logic'>
              <Label data-api-unique-id='customerloginview-skeleton-with-logic-r6327f759535fd988-s19918833' data-api-unique-page-name='src/frontend/components/CustomerLoginView_skeleton_with_logic'>EMAIL OR ACCOUNT ID</Label>
              <Input type="text" value={formValues.identifier} onChange={e => handleFormFieldChange('identifier', e.target.value)} disabled={isSubmitting} placeholder="Enter email or account ID" data-api-unique-id='customerloginview-skeleton-with-logic-rb13dc2941d2692b6-s19918833' data-api-unique-page-name='src/frontend/components/CustomerLoginView_skeleton_with_logic' />
            </div>

            {/* Password Input Group */}
            <div data-api-unique-id='customerloginview-skeleton-with-logic-ree3f50b1fa8f13b0-s19918833' data-api-unique-page-name='src/frontend/components/CustomerLoginView_skeleton_with_logic'>
              <div data-api-unique-id='customerloginview-skeleton-with-logic-rca4222d77c6791bc-s19918833' data-api-unique-page-name='src/frontend/components/CustomerLoginView_skeleton_with_logic'>
                <Label data-api-unique-id='customerloginview-skeleton-with-logic-r625b2e448661a3fe-s19918833' data-api-unique-page-name='src/frontend/components/CustomerLoginView_skeleton_with_logic'>PASSWORD</Label>
                <Button type="button" variant="link" size="sm" data-api-unique-id='customerloginview-skeleton-with-logic-r482845c280b2a16d-s19918833' data-api-unique-page-name='src/frontend/components/CustomerLoginView_skeleton_with_logic'>
                  FORGOT PASSWORD?
                </Button>
              </div>
              <Input type="password" value={formValues.password} onChange={e => handleFormFieldChange('password', e.target.value)} disabled={isSubmitting} placeholder="Enter password" data-api-unique-id='customerloginview-skeleton-with-logic-rd9fbfcf28ff7b22a-s19918833' data-api-unique-page-name='src/frontend/components/CustomerLoginView_skeleton_with_logic' />
            </div>

            {/* Inline Error State */}
            {errorMessage && <div aria-live="polite" data-api-unique-id='customerloginview-skeleton-with-logic-r83a773a35406cc15-s19918833' data-api-unique-page-name='src/frontend/components/CustomerLoginView_skeleton_with_logic'>
                <p data-api-unique-id='customerloginview-skeleton-with-logic-rcf201e92c2f13a33-s19918833' data-api-unique-page-name='src/frontend/components/CustomerLoginView_skeleton_with_logic'>{errorMessage}</p>
              </div>}

            {/* Action Area */}
            <div data-api-unique-id='customerloginview-skeleton-with-logic-rfea2cc21dcebdd6c-s19918833' data-api-unique-page-name='src/frontend/components/CustomerLoginView_skeleton_with_logic'>
              <Button type="submit" disabled={isSubmitting} size="lg" data-api-unique-id='customerloginview-skeleton-with-logic-r49f9c58dcb48cb87-s19918833' data-api-unique-page-name='src/frontend/components/CustomerLoginView_skeleton_with_logic'>
                {isSubmitting ? 'AUTHENTICATING...' : 'IGNITE SESSION'}
              </Button>
              
              <div data-api-unique-id='customerloginview-skeleton-with-logic-r8388ba6333119313-s19918833' data-api-unique-page-name='src/frontend/components/CustomerLoginView_skeleton_with_logic'>
                <hr data-api-unique-id='customerloginview-skeleton-with-logic-r426a8bdd26770ff5-s19918833' data-api-unique-page-name='src/frontend/components/CustomerLoginView_skeleton_with_logic' />
                <span data-api-unique-id='customerloginview-skeleton-with-logic-r415acddfa21597cc-s19918833' data-api-unique-page-name='src/frontend/components/CustomerLoginView_skeleton_with_logic'>OR</span>
                <hr data-api-unique-id='customerloginview-skeleton-with-logic-r28cbed5baeea9c32-s19918833' data-api-unique-page-name='src/frontend/components/CustomerLoginView_skeleton_with_logic' />
              </div>

              <Button type="button" variant="outline" size="lg" disabled={isSubmitting} onClick={navigateToRegistration} data-api-unique-id='customerloginview-skeleton-with-logic-rd3080c787ba62458-s19918833' data-api-unique-page-name='src/frontend/components/CustomerLoginView_skeleton_with_logic'>
                NEW TO MORORIDE? RESERVE YOUR FIRST VEHICLE
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>;
}