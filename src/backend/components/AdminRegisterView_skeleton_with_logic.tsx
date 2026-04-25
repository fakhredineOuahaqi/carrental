'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { AdminRegister, AdminLogin, AdminDashboard } from '@/backend/route-params';
import { registerAdmin } from '@/backend/actions/AdminRegister';
import { toast } from 'sonner';
import { useAdminSession } from '@/tools/BackendSession';
export default function AdminRegisterPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    set
  } = useAdminSession();

  // Parse any potential route parameters (none expected for this specific entry, but following standard pattern)
  const {} = AdminRegister.getParams(searchParams);

  // ===== State =====
  const [formData, setFormData] = useState({
    member_account: '',
    member_email: '',
    member_password: '',
    confirm_password: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // ===== Handlers =====
  const handleFormChange = <K extends keyof typeof formData,>(field: K, value: (typeof formData)[K]) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Basic client-side validation
    if (!formData.member_account || !formData.member_email || !formData.member_password || !formData.confirm_password) {
      toast.error('Please fill in all required fields.');
      return;
    }
    if (formData.member_password !== formData.confirm_password) {
      toast.error('Passwords do not match.');
      return;
    }
    try {
      setIsSubmitting(true);
      const result = await registerAdmin({
        member_account: formData.member_account,
        member_email: formData.member_email,
        member_password: formData.member_password
      });

      // Update session store with newly created admin credentials
      set({
        token: result.token,
        user_id: result.user_id,
        username: result.member_account
      });
      toast.success('Registration successful. Redirecting to dashboard...');
      AdminDashboard.navigateTo(router);
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message);
      } else {
        toast.error('An unexpected error occurred during registration.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  // ===== Render =====
  return <main data-api-unique-id='adminregisterview-skeleton-with-logic-r28a55e78f7f5d7d6-s2783050051' data-api-unique-page-name='src/backend/components/AdminRegisterView_skeleton_with_logic'>
      <section data-api-unique-id='adminregisterview-skeleton-with-logic-rb1667a6734623d64-s2783050051' data-api-unique-page-name='src/backend/components/AdminRegisterView_skeleton_with_logic'>
        <header data-api-unique-id='adminregisterview-skeleton-with-logic-r25049a0aa9b06618-s2783050051' data-api-unique-page-name='src/backend/components/AdminRegisterView_skeleton_with_logic'>
          <h1 data-api-unique-id='adminregisterview-skeleton-with-logic-r9810fe7736c0b361-s2783050051' data-api-unique-page-name='src/backend/components/AdminRegisterView_skeleton_with_logic'>MoroRide</h1>
          <h2 data-api-unique-id='adminregisterview-skeleton-with-logic-r8cc52830f5695a36-s2783050051' data-api-unique-page-name='src/backend/components/AdminRegisterView_skeleton_with_logic'>Initialize Administrator Access</h2>
          <p data-api-unique-id='adminregisterview-skeleton-with-logic-rc2a48bd4018b4e2b-s2783050051' data-api-unique-page-name='src/backend/components/AdminRegisterView_skeleton_with_logic'>Restricted Executive System</p>
        </header>

        <form onSubmit={handleSubmit} data-api-unique-id='adminregisterview-skeleton-with-logic-rfe0ceb8c39a4e287-s2783050051' data-api-unique-page-name='src/backend/components/AdminRegisterView_skeleton_with_logic'>
          <fieldset data-api-unique-id='adminregisterview-skeleton-with-logic-r15c224faad4b1666-s2783050051' data-api-unique-page-name='src/backend/components/AdminRegisterView_skeleton_with_logic'>
            <legend data-api-unique-id='adminregisterview-skeleton-with-logic-r3e7eb0f085db6e88-s2783050051' data-api-unique-page-name='src/backend/components/AdminRegisterView_skeleton_with_logic'>Account Credentials</legend>
            
            <div data-api-unique-id='adminregisterview-skeleton-with-logic-refca87f9c60b8892-s2783050051' data-api-unique-page-name='src/backend/components/AdminRegisterView_skeleton_with_logic'>
              <label htmlFor="member_account" data-api-unique-id='adminregisterview-skeleton-with-logic-rb70e8dcef69665f4-s2783050051' data-api-unique-page-name='src/backend/components/AdminRegisterView_skeleton_with_logic'>Admin Account</label>
              <input id="member_account" type="text" required disabled={isSubmitting} value={formData.member_account} onChange={e => handleFormChange('member_account', e.target.value)} data-api-unique-id='adminregisterview-skeleton-with-logic-r819a6faacc615bd5-s2783050051' data-api-unique-page-name='src/backend/components/AdminRegisterView_skeleton_with_logic' />
            </div>

            <div data-api-unique-id='adminregisterview-skeleton-with-logic-r735419a21750a97e-s2783050051' data-api-unique-page-name='src/backend/components/AdminRegisterView_skeleton_with_logic'>
              <label htmlFor="member_email" data-api-unique-id='adminregisterview-skeleton-with-logic-r3371dab1ed916098-s2783050051' data-api-unique-page-name='src/backend/components/AdminRegisterView_skeleton_with_logic'>Admin Email</label>
              <input id="member_email" type="email" required disabled={isSubmitting} value={formData.member_email} onChange={e => handleFormChange('member_email', e.target.value)} data-api-unique-id='adminregisterview-skeleton-with-logic-r47154612cc1e3462-s2783050051' data-api-unique-page-name='src/backend/components/AdminRegisterView_skeleton_with_logic' />
            </div>
          </fieldset>

          <fieldset data-api-unique-id='adminregisterview-skeleton-with-logic-r2ac5982547342991-s2783050051' data-api-unique-page-name='src/backend/components/AdminRegisterView_skeleton_with_logic'>
            <legend data-api-unique-id='adminregisterview-skeleton-with-logic-r3767c0689a96e288-s2783050051' data-api-unique-page-name='src/backend/components/AdminRegisterView_skeleton_with_logic'>Security Configuration</legend>

            <div data-api-unique-id='adminregisterview-skeleton-with-logic-ra5a74e5058d961d4-s2783050051' data-api-unique-page-name='src/backend/components/AdminRegisterView_skeleton_with_logic'>
              <label htmlFor="member_password" data-api-unique-id='adminregisterview-skeleton-with-logic-r23aa90fc921372e7-s2783050051' data-api-unique-page-name='src/backend/components/AdminRegisterView_skeleton_with_logic'>Password</label>
              <input id="member_password" type="password" required disabled={isSubmitting} value={formData.member_password} onChange={e => handleFormChange('member_password', e.target.value)} data-api-unique-id='adminregisterview-skeleton-with-logic-r40a3f6eb11969dd0-s2783050051' data-api-unique-page-name='src/backend/components/AdminRegisterView_skeleton_with_logic' />
            </div>

            <div data-api-unique-id='adminregisterview-skeleton-with-logic-r75cd3f2c29d1a061-s2783050051' data-api-unique-page-name='src/backend/components/AdminRegisterView_skeleton_with_logic'>
              <label htmlFor="confirm_password" data-api-unique-id='adminregisterview-skeleton-with-logic-r276150d8cc546a50-s2783050051' data-api-unique-page-name='src/backend/components/AdminRegisterView_skeleton_with_logic'>Confirm Password</label>
              <input id="confirm_password" type="password" required disabled={isSubmitting} value={formData.confirm_password} onChange={e => handleFormChange('confirm_password', e.target.value)} data-api-unique-id='adminregisterview-skeleton-with-logic-rd5c1dca6d74836ee-s2783050051' data-api-unique-page-name='src/backend/components/AdminRegisterView_skeleton_with_logic' />
            </div>
          </fieldset>

          <div data-api-unique-id='adminregisterview-skeleton-with-logic-rdc6446b7e5552945-s2783050051' data-api-unique-page-name='src/backend/components/AdminRegisterView_skeleton_with_logic'>
            <button type="submit" disabled={isSubmitting} data-api-unique-id='adminregisterview-skeleton-with-logic-r074830fb5ef721eb-s2783050051' data-api-unique-page-name='src/backend/components/AdminRegisterView_skeleton_with_logic'>
              {isSubmitting ? 'Authorizing...' : 'Authorize & Create Account'}
            </button>
          </div>
        </form>

        <footer data-api-unique-id='adminregisterview-skeleton-with-logic-rb94ee0d9536989b4-s2783050051' data-api-unique-page-name='src/backend/components/AdminRegisterView_skeleton_with_logic'>
          <p data-api-unique-id='adminregisterview-skeleton-with-logic-ra2b3d6c3b2bf0f2d-s2783050051' data-api-unique-page-name='src/backend/components/AdminRegisterView_skeleton_with_logic'>System Administrator Initialization Completed?</p>
          <button type="button" disabled={isSubmitting} onClick={() => AdminLogin.navigateTo(router)} data-api-unique-id='adminregisterview-skeleton-with-logic-r6af31a0c295cdcda-s2783050051' data-api-unique-page-name='src/backend/components/AdminRegisterView_skeleton_with_logic'>
            Access Login Gateway
          </button>
        </footer>
      </section>
    </main>;
}