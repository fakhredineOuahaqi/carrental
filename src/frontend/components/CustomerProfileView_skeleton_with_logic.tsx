'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { CustomerProfile } from '@/frontend/route-params';
import type { CustomerProfileInfo, UpdateProfileInput, UpdatePasswordInput } from '@/frontend/actions/CustomerProfile';
import { getCustomerProfile, updateCustomerProfile, updateCustomerPassword } from '@/frontend/actions/CustomerProfile';
import { toast } from "sonner";
import { useUserSession } from '@/tools/FrontendSession';

// shadcn imports (assuming standard paths)
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { Label } from "@/components/ui/label";

// ===== 枚举映射 =====
// This page does not use direct Prisma enums for rendering, 
// but we define status mapping for the Feedback Module
const FEEDBACK_MESSAGES: Record<string, {
  title: string;
  desc: string;
  isError: boolean;
}> = {
  'PROFILE_UPDATED': {
    title: 'Success',
    desc: 'Profile details successfully updated.',
    isError: false
  },
  'PROFILE_FAILED': {
    title: 'Operation Failed',
    desc: 'Failed to update personal coordinates. Please check your information.',
    isError: true
  },
  'PASSWORD_UPDATED': {
    title: 'Security Updated',
    desc: 'Your security credentials have been successfully changed.',
    isError: false
  },
  'PASSWORD_FAILED': {
    title: 'Authentication Failed',
    desc: 'Check your current password and ensure your new passwords match.',
    isError: true
  }
};
export default function CustomerProfilePage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    status
  } = useMemo(() => CustomerProfile.getParams(searchParams), [searchParams]);
  const session = useUserSession();

  // ===== State =====
  const [isPageLoading, setIsPageLoading] = useState(true);
  const [isSavingProfile, setIsSavingProfile] = useState(false);
  const [isSavingPassword, setIsSavingPassword] = useState(false);

  // Profile Form State
  const [profileForm, setProfileForm] = useState<UpdateProfileInput>({
    member_name: '',
    member_email: '',
    member_phone: ''
  });

  // Password Form State
  const [passwordForm, setPasswordForm] = useState<UpdatePasswordInput>({
    current_password: '',
    new_password: '',
    confirm_password: ''
  });

  // Visibility toggles for passwords
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // ===== Effects =====
  useEffect(() => {
    let isMounted = true;
    const fetchProfile = async () => {
      try {
        const data: CustomerProfileInfo = await getCustomerProfile();
        if (isMounted) {
          setProfileForm({
            member_name: data.member_name || '',
            member_email: data.member_email,
            member_phone: data.member_phone || ''
          });
          setIsPageLoading(false);
        }
      } catch (error) {
        if (isMounted) {
          setIsPageLoading(false);
          // RPC framework will handle the toast for fetch errors
        }
      }
    };
    fetchProfile();
    return () => {
      isMounted = false;
    };
  }, []);

  // ===== Handlers =====
  const handleProfileChange = useCallback(<K extends keyof UpdateProfileInput,>(field: K, value: UpdateProfileInput[K]) => {
    setProfileForm(prev => ({
      ...prev,
      [field]: value
    }));
  }, []);
  const handlePasswordChange = useCallback(<K extends keyof UpdatePasswordInput,>(field: K, value: UpdatePasswordInput[K]) => {
    setPasswordForm(prev => ({
      ...prev,
      [field]: value
    }));
  }, []);
  const submitProfile = async () => {
    if (!profileForm.member_email.trim()) {
      toast.error('Primary email address is required.');
      return;
    }
    setIsSavingProfile(true);
    try {
      const updatedProfile = await updateCustomerProfile(profileForm);
      // Sync username to session if name was updated
      if (updatedProfile.member_name && updatedProfile.member_name !== session.username) {
        session.set({
          username: updatedProfile.member_name
        });
      }
      toast.success('Profile details saved.');
      CustomerProfile.navigateWithStatus(router, {
        status: 'PROFILE_UPDATED'
      });
    } catch (error: any) {
      // Catch specific errors to show dynamic feedback banner as per requirements
      CustomerProfile.navigateWithStatus(router, {
        status: 'PROFILE_FAILED'
      });
    } finally {
      setIsSavingProfile(false);
    }
  };
  const submitPassword = async () => {
    if (!passwordForm.current_password || !passwordForm.new_password || !passwordForm.confirm_password) {
      toast.error('All security credential fields are required.');
      return;
    }
    if (passwordForm.new_password !== passwordForm.confirm_password) {
      toast.error('New password and confirmation do not match.');
      return;
    }
    setIsSavingPassword(true);
    try {
      await updateCustomerPassword(passwordForm);
      toast.success('Security credentials updated.');
      setPasswordForm({
        current_password: '',
        new_password: '',
        confirm_password: ''
      });
      CustomerProfile.navigateWithStatus(router, {
        status: 'PASSWORD_UPDATED'
      });
    } catch (error: any) {
      CustomerProfile.navigateWithStatus(router, {
        status: 'PASSWORD_FAILED'
      });
    } finally {
      setIsSavingPassword(false);
    }
  };

  // ===== Render =====

  if (isPageLoading) {
    return <main data-api-unique-id='customerprofileview-skeleton-with-logic-rdebb033f53e54134-s3034381579' data-api-unique-page-name='src/frontend/components/CustomerProfileView_skeleton_with_logic'>
        <section data-api-unique-id='customerprofileview-skeleton-with-logic-rf4ca7ca9849d34bf-s3034381579' data-api-unique-page-name='src/frontend/components/CustomerProfileView_skeleton_with_logic'>
          <p data-api-unique-id='customerprofileview-skeleton-with-logic-rfac6fdcf86f7e8e5-s3034381579' data-api-unique-page-name='src/frontend/components/CustomerProfileView_skeleton_with_logic'>Loading your profile dossier...</p>
        </section>
      </main>;
  }
  const feedback = FEEDBACK_MESSAGES[status];
  return <main data-api-unique-id='customerprofileview-skeleton-with-logic-r7849e324d4986dcf-s3034381579' data-api-unique-page-name='src/frontend/components/CustomerProfileView_skeleton_with_logic'>
      {/* 2. Hero Section */}
      <header data-api-unique-id='customerprofileview-skeleton-with-logic-re68a75764b9a0031-s3034381579' data-api-unique-page-name='src/frontend/components/CustomerProfileView_skeleton_with_logic'>
        <h1 data-api-unique-id='customerprofileview-skeleton-with-logic-ra9db959016df77ff-s3034381579' data-api-unique-page-name='src/frontend/components/CustomerProfileView_skeleton_with_logic'>EXECUTIVE PROFILE</h1>
        <p data-api-unique-id='customerprofileview-skeleton-with-logic-rb73574c9bb42f6f4-s3034381579' data-api-unique-page-name='src/frontend/components/CustomerProfileView_skeleton_with_logic'>Manage your personal dossier, contact coordinates, and security credentials.</p>
      </header>

      {/* 3. Operation Feedback Module */}
      {feedback && <section data-api-unique-id='customerprofileview-skeleton-with-logic-r33f70cd2449c1d5d-s3034381579' data-api-unique-page-name='src/frontend/components/CustomerProfileView_skeleton_with_logic'>
          <Alert variant={feedback.isError ? "destructive" : "default"} data-api-unique-id='customerprofileview-skeleton-with-logic-r61bf83b6d86b36e5-s3034381579' data-api-unique-page-name='src/frontend/components/CustomerProfileView_skeleton_with_logic'>
            <AlertTitle data-api-unique-id='customerprofileview-skeleton-with-logic-r4878b5f38b62b640-s3034381579' data-api-unique-page-name='src/frontend/components/CustomerProfileView_skeleton_with_logic'>{feedback.title}</AlertTitle>
            <AlertDescription data-api-unique-id='customerprofileview-skeleton-with-logic-r471a1d2571259b69-s3034381579' data-api-unique-page-name='src/frontend/components/CustomerProfileView_skeleton_with_logic'>{feedback.desc}</AlertDescription>
          </Alert>
        </section>}

      {/* 4. Main Profile Management Interface */}
      <section data-api-unique-id='customerprofileview-skeleton-with-logic-rd4b06063532b3f83-s3034381579' data-api-unique-page-name='src/frontend/components/CustomerProfileView_skeleton_with_logic'>
        <div data-api-unique-id='customerprofileview-skeleton-with-logic-r8f85188a068b591e-s3034381579' data-api-unique-page-name='src/frontend/components/CustomerProfileView_skeleton_with_logic'>
          {/* Column A: Personal Information Module */}
          <article data-api-unique-id='customerprofileview-skeleton-with-logic-rb41f0c5afa315cd7-s3034381579' data-api-unique-page-name='src/frontend/components/CustomerProfileView_skeleton_with_logic'>
            <header data-api-unique-id='customerprofileview-skeleton-with-logic-rc8fab46f94713d46-s3034381579' data-api-unique-page-name='src/frontend/components/CustomerProfileView_skeleton_with_logic'>
              <h2 data-api-unique-id='customerprofileview-skeleton-with-logic-r647563a8cd0a6c17-s3034381579' data-api-unique-page-name='src/frontend/components/CustomerProfileView_skeleton_with_logic'>Personal Coordinates</h2>
            </header>
            
            <fieldset disabled={isSavingProfile} data-api-unique-id='customerprofileview-skeleton-with-logic-r7d3401b434669b84-s3034381579' data-api-unique-page-name='src/frontend/components/CustomerProfileView_skeleton_with_logic'>
              <div data-api-unique-id='customerprofileview-skeleton-with-logic-r13ac3ab8f353ba34-s3034381579' data-api-unique-page-name='src/frontend/components/CustomerProfileView_skeleton_with_logic'>
                <Label htmlFor="member_name" data-api-unique-id='customerprofileview-skeleton-with-logic-r99760ddd46598b0e-s3034381579' data-api-unique-page-name='src/frontend/components/CustomerProfileView_skeleton_with_logic'>Full Name</Label>
                <Input id="member_name" type="text" value={profileForm.member_name} onChange={e => handleProfileChange('member_name', e.target.value)} placeholder="Enter your full name" data-api-unique-id='customerprofileview-skeleton-with-logic-rc9b860ad05f44ced-s3034381579' data-api-unique-page-name='src/frontend/components/CustomerProfileView_skeleton_with_logic' />
              </div>

              <div data-api-unique-id='customerprofileview-skeleton-with-logic-rfe2c82904086cee8-s3034381579' data-api-unique-page-name='src/frontend/components/CustomerProfileView_skeleton_with_logic'>
                <Label htmlFor="member_email" data-api-unique-id='customerprofileview-skeleton-with-logic-r9e2c421ba759f321-s3034381579' data-api-unique-page-name='src/frontend/components/CustomerProfileView_skeleton_with_logic'>Primary Email Address</Label>
                <Input id="member_email" type="email" value={profileForm.member_email} onChange={e => handleProfileChange('member_email', e.target.value)} placeholder="name@example.com" data-api-unique-id='customerprofileview-skeleton-with-logic-r765490ee69571f0f-s3034381579' data-api-unique-page-name='src/frontend/components/CustomerProfileView_skeleton_with_logic' />
              </div>

              <div data-api-unique-id='customerprofileview-skeleton-with-logic-r9fe6772b44564738-s3034381579' data-api-unique-page-name='src/frontend/components/CustomerProfileView_skeleton_with_logic'>
                <Label htmlFor="member_phone" data-api-unique-id='customerprofileview-skeleton-with-logic-rb4b26bc75c2e1f77-s3034381579' data-api-unique-page-name='src/frontend/components/CustomerProfileView_skeleton_with_logic'>Phone Number</Label>
                <Input id="member_phone" type="tel" value={profileForm.member_phone} onChange={e => handleProfileChange('member_phone', e.target.value)} placeholder="+212 600 000 000" data-api-unique-id='customerprofileview-skeleton-with-logic-rc40f3cf8cca9afda-s3034381579' data-api-unique-page-name='src/frontend/components/CustomerProfileView_skeleton_with_logic' />
              </div>

              <Button onClick={submitProfile} disabled={isSavingProfile} variant="default" data-api-unique-id='customerprofileview-skeleton-with-logic-r108396671498cbd2-s3034381579' data-api-unique-page-name='src/frontend/components/CustomerProfileView_skeleton_with_logic'>
                {isSavingProfile ? 'Saving...' : 'Save Personal Details'}
              </Button>
            </fieldset>
          </article>

          {/* Vertical Divider implicitly handled by structural CSS downstream */}
          <hr data-api-unique-id='customerprofileview-skeleton-with-logic-r19a3be7bdb6071d9-s3034381579' data-api-unique-page-name='src/frontend/components/CustomerProfileView_skeleton_with_logic' />

          {/* Column B: Security & Authentication Module */}
          <article data-api-unique-id='customerprofileview-skeleton-with-logic-r538574f802cac8ea-s3034381579' data-api-unique-page-name='src/frontend/components/CustomerProfileView_skeleton_with_logic'>
            <header data-api-unique-id='customerprofileview-skeleton-with-logic-r816dd26855898580-s3034381579' data-api-unique-page-name='src/frontend/components/CustomerProfileView_skeleton_with_logic'>
              <h2 data-api-unique-id='customerprofileview-skeleton-with-logic-ra92e56dffa53025f-s3034381579' data-api-unique-page-name='src/frontend/components/CustomerProfileView_skeleton_with_logic'>Security Credentials</h2>
            </header>

            <fieldset disabled={isSavingPassword} data-api-unique-id='customerprofileview-skeleton-with-logic-r18fef37960eb0bec-s3034381579' data-api-unique-page-name='src/frontend/components/CustomerProfileView_skeleton_with_logic'>
              <div data-api-unique-id='customerprofileview-skeleton-with-logic-r4355e118f4a98ca0-s3034381579' data-api-unique-page-name='src/frontend/components/CustomerProfileView_skeleton_with_logic'>
                <Label htmlFor="current_password" data-api-unique-id='customerprofileview-skeleton-with-logic-r8afb6f2b79f488f8-s3034381579' data-api-unique-page-name='src/frontend/components/CustomerProfileView_skeleton_with_logic'>Current Password</Label>
                <div data-api-unique-id='customerprofileview-skeleton-with-logic-r0adbf6e9ebd31a8a-s3034381579' data-api-unique-page-name='src/frontend/components/CustomerProfileView_skeleton_with_logic'>
                  <Input id="current_password" type={showCurrentPassword ? "text" : "password"} value={passwordForm.current_password} onChange={e => handlePasswordChange('current_password', e.target.value)} placeholder="Enter current password" data-api-unique-id='customerprofileview-skeleton-with-logic-r6c667875d57eb3bc-s3034381579' data-api-unique-page-name='src/frontend/components/CustomerProfileView_skeleton_with_logic' />
                  <Button type="button" variant="ghost" size="sm" onClick={() => setShowCurrentPassword(!showCurrentPassword)} data-api-unique-id='customerprofileview-skeleton-with-logic-r39a7ec586bbc9238-s3034381579' data-api-unique-page-name='src/frontend/components/CustomerProfileView_skeleton_with_logic'>
                    {showCurrentPassword ? 'Hide' : 'Reveal'}
                  </Button>
                </div>
              </div>

              <div data-api-unique-id='customerprofileview-skeleton-with-logic-rc1476324a5e3f556-s3034381579' data-api-unique-page-name='src/frontend/components/CustomerProfileView_skeleton_with_logic'>
                <Label htmlFor="new_password" data-api-unique-id='customerprofileview-skeleton-with-logic-r2ba4f4d2a7bfb17d-s3034381579' data-api-unique-page-name='src/frontend/components/CustomerProfileView_skeleton_with_logic'>New Password</Label>
                <div data-api-unique-id='customerprofileview-skeleton-with-logic-raee0f4a58c837c75-s3034381579' data-api-unique-page-name='src/frontend/components/CustomerProfileView_skeleton_with_logic'>
                  <Input id="new_password" type={showNewPassword ? "text" : "password"} value={passwordForm.new_password} onChange={e => handlePasswordChange('new_password', e.target.value)} placeholder="Enter new password" data-api-unique-id='customerprofileview-skeleton-with-logic-r8e32d28e84458d4b-s3034381579' data-api-unique-page-name='src/frontend/components/CustomerProfileView_skeleton_with_logic' />
                  <Button type="button" variant="ghost" size="sm" onClick={() => setShowNewPassword(!showNewPassword)} data-api-unique-id='customerprofileview-skeleton-with-logic-r40462c419a6d7b91-s3034381579' data-api-unique-page-name='src/frontend/components/CustomerProfileView_skeleton_with_logic'>
                    {showNewPassword ? 'Hide' : 'Reveal'}
                  </Button>
                </div>
              </div>

              <div data-api-unique-id='customerprofileview-skeleton-with-logic-rd465e6be9673910c-s3034381579' data-api-unique-page-name='src/frontend/components/CustomerProfileView_skeleton_with_logic'>
                <Label htmlFor="confirm_password" data-api-unique-id='customerprofileview-skeleton-with-logic-rd74162b1037ab994-s3034381579' data-api-unique-page-name='src/frontend/components/CustomerProfileView_skeleton_with_logic'>Confirm New Password</Label>
                <div data-api-unique-id='customerprofileview-skeleton-with-logic-r65efe75830f8d49a-s3034381579' data-api-unique-page-name='src/frontend/components/CustomerProfileView_skeleton_with_logic'>
                  <Input id="confirm_password" type={showConfirmPassword ? "text" : "password"} value={passwordForm.confirm_password} onChange={e => handlePasswordChange('confirm_password', e.target.value)} placeholder="Confirm new password" data-api-unique-id='customerprofileview-skeleton-with-logic-rfe9c1e493d4c79eb-s3034381579' data-api-unique-page-name='src/frontend/components/CustomerProfileView_skeleton_with_logic' />
                  <Button type="button" variant="ghost" size="sm" onClick={() => setShowConfirmPassword(!showConfirmPassword)} data-api-unique-id='customerprofileview-skeleton-with-logic-r99823b62b127e98e-s3034381579' data-api-unique-page-name='src/frontend/components/CustomerProfileView_skeleton_with_logic'>
                    {showConfirmPassword ? 'Hide' : 'Reveal'}
                  </Button>
                </div>
              </div>

              <Button onClick={submitPassword} disabled={isSavingPassword} variant="outline" data-api-unique-id='customerprofileview-skeleton-with-logic-ra8a26c1c5fbb8c11-s3034381579' data-api-unique-page-name='src/frontend/components/CustomerProfileView_skeleton_with_logic'>
                {isSavingPassword ? 'Updating...' : 'Update Password'}
              </Button>
            </fieldset>
          </article>
        </div>
      </section>
    </main>;
}