'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import { AdminProfile } from '@/backend/route-params';
import type { AdminProfileData, MemberStatus } from '@/backend/actions/AdminProfile';
import { getAdminProfile, updateAdminProfile, updateAdminPassword } from '@/backend/actions/AdminProfile';
import { toast } from "sonner";
import { upload_image_file } from '@/tools/tools';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

// ===== 枚举映射 =====
const STATUS_LABELS: Record<MemberStatus, string> = {
  ACTIVE: 'Active',
  DISABLED: 'Disabled'
};

// ===== 类型定义 =====
interface ProfileFormFields {
  member_email: string;
  member_name: string;
  member_avatarUrl: string;
}
interface PasswordFormFields {
  current_password_plain: string;
  new_password_plain: string;
  confirm_password_plain: string;
}
export default function AdminProfilePage() {
  const searchParams = useSearchParams();
  const {} = useMemo(() => AdminProfile.getParams(searchParams), [searchParams]);

  // ===== State =====
  const [profileData, setProfileData] = useState<AdminProfileData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSavingProfile, setIsSavingProfile] = useState(false);
  const [isSavingPassword, setIsSavingPassword] = useState(false);
  const [profileForm, setProfileForm] = useState<ProfileFormFields>({
    member_email: '',
    member_name: '',
    member_avatarUrl: ''
  });
  const [passwordForm, setPasswordForm] = useState<PasswordFormFields>({
    current_password_plain: '',
    new_password_plain: '',
    confirm_password_plain: ''
  });

  // ===== Effects =====
  const loadProfile = useCallback(async () => {
    try {
      setIsLoading(true);
      const data = await getAdminProfile();
      setProfileData(data.profile);
      setProfileForm({
        member_email: data.profile.member_email,
        member_name: data.profile.member_name || '',
        member_avatarUrl: data.profile.member_avatarUrl || ''
      });
    } catch (error) {
      // Framework RPC intercepts completely, safe to ignore
    } finally {
      setIsLoading(false);
    }
  }, []);
  useEffect(() => {
    loadProfile();
  }, [loadProfile]);

  // ===== Handlers =====
  const handleProfileFormChange = <K extends keyof ProfileFormFields,>(field: K, value: ProfileFormFields[K]) => {
    setProfileForm(prev => ({
      ...prev,
      [field]: value
    }));
  };
  const handlePasswordFormChange = <K extends keyof PasswordFormFields,>(field: K, value: PasswordFormFields[K]) => {
    setPasswordForm(prev => ({
      ...prev,
      [field]: value
    }));
  };
  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const url = await upload_image_file(file);
      handleProfileFormChange('member_avatarUrl', url);
      toast.success("Avatar uploaded successfully");
    } catch (error) {
      toast.error("Failed to upload avatar");
    }
  };
  const handleRemoveAvatar = () => {
    handleProfileFormChange('member_avatarUrl', '');
  };
  const handleSaveProfile = async () => {
    try {
      setIsSavingProfile(true);
      await updateAdminProfile({
        member_email: profileForm.member_email,
        member_name: profileForm.member_name || null,
        member_avatarUrl: profileForm.member_avatarUrl || null
      });
      toast.success("Profile changes saved successfully");
      await loadProfile();
    } catch (error) {
      // Handled by RPC hook
    } finally {
      setIsSavingProfile(false);
    }
  };
  const handleUpdatePassword = async () => {
    if (!passwordForm.current_password_plain || !passwordForm.new_password_plain || !passwordForm.confirm_password_plain) {
      toast.error("Please fill in all password fields");
      return;
    }
    if (passwordForm.new_password_plain !== passwordForm.confirm_password_plain) {
      toast.error("New password and confirmation do not match");
      return;
    }
    try {
      setIsSavingPassword(true);
      await updateAdminPassword({
        current_password_plain: passwordForm.current_password_plain,
        new_password_plain: passwordForm.new_password_plain
      });
      toast.success("Password updated successfully");
      setPasswordForm({
        current_password_plain: '',
        new_password_plain: '',
        confirm_password_plain: ''
      });
    } catch (error) {
      // Handled by RPC hook
    } finally {
      setIsSavingPassword(false);
    }
  };

  // ===== Computed =====
  const memberSinceDate = useMemo(() => {
    if (!profileData?.member_createdAt) return '';
    const date = new Date(profileData.member_createdAt);
    return isNaN(date.getTime()) ? '' : date.toLocaleDateString();
  }, [profileData?.member_createdAt]);
  const passwordStrengthStatus = useMemo(() => {
    const length = passwordForm.new_password_plain.length;
    if (length === 0) return '';
    return length > 7 ? 'Strength: Good' : 'Strength: Weak';
  }, [passwordForm.new_password_plain]);

  // ===== Render =====
  if (isLoading) {
    return <main data-api-unique-id='adminprofileview-skeleton-with-logic-r7ce474e5cef0df9b-s3315076120' data-api-unique-page-name='src/backend/components/AdminProfileView_skeleton_with_logic'>
        <Card data-api-unique-id='adminprofileview-skeleton-with-logic-r3d04a3cc770c1fa9-s3315076120' data-api-unique-page-name='src/backend/components/AdminProfileView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='adminprofileview-skeleton-with-logic-r9cb37043c712084c-s3315076120' data-api-unique-page-name='src/backend/components/AdminProfileView_skeleton_with_logic'>
            <Skeleton data-api-unique-id='adminprofileview-skeleton-with-logic-r06e09359ecd1b911-s3315076120' data-api-unique-page-name='src/backend/components/AdminProfileView_skeleton_with_logic' />
            <Skeleton data-api-unique-id='adminprofileview-skeleton-with-logic-re73c99e070932cbf-s3315076120' data-api-unique-page-name='src/backend/components/AdminProfileView_skeleton_with_logic' />
          </CardHeader>
          <CardContent data-api-unique-id='adminprofileview-skeleton-with-logic-rf29a28e57e68cf65-s3315076120' data-api-unique-page-name='src/backend/components/AdminProfileView_skeleton_with_logic'>
            <Skeleton data-api-unique-id='adminprofileview-skeleton-with-logic-ra544c46f33689fcd-s3315076120' data-api-unique-page-name='src/backend/components/AdminProfileView_skeleton_with_logic' />
            <Skeleton data-api-unique-id='adminprofileview-skeleton-with-logic-rb9aef2d52d60edac-s3315076120' data-api-unique-page-name='src/backend/components/AdminProfileView_skeleton_with_logic' />
            <Skeleton data-api-unique-id='adminprofileview-skeleton-with-logic-rc414c32c1975f004-s3315076120' data-api-unique-page-name='src/backend/components/AdminProfileView_skeleton_with_logic' />
          </CardContent>
        </Card>
      </main>;
  }
  if (!profileData) {
    return <main data-api-unique-id='adminprofileview-skeleton-with-logic-rd7649020676b5e5e-s3315076120' data-api-unique-page-name='src/backend/components/AdminProfileView_skeleton_with_logic'>
        <Card data-api-unique-id='adminprofileview-skeleton-with-logic-rd93acf7f46d2ae4a-s3315076120' data-api-unique-page-name='src/backend/components/AdminProfileView_skeleton_with_logic'>
          <CardContent data-api-unique-id='adminprofileview-skeleton-with-logic-r86f33ec492a7c71a-s3315076120' data-api-unique-page-name='src/backend/components/AdminProfileView_skeleton_with_logic'>
            <p data-api-unique-id='adminprofileview-skeleton-with-logic-r197a5048ba88a69e-s3315076120' data-api-unique-page-name='src/backend/components/AdminProfileView_skeleton_with_logic'>Failed to load profile data.</p>
          </CardContent>
        </Card>
      </main>;
  }
  return <main data-api-unique-id='adminprofileview-skeleton-with-logic-ra94435e96ec2a54e-s3315076120' data-api-unique-page-name='src/backend/components/AdminProfileView_skeleton_with_logic'>
      <Card data-api-unique-id='adminprofileview-skeleton-with-logic-r3b4fd574da2f4c9c-s3315076120' data-api-unique-page-name='src/backend/components/AdminProfileView_skeleton_with_logic'>
        <CardHeader data-api-unique-id='adminprofileview-skeleton-with-logic-r552b4fac0b063467-s3315076120' data-api-unique-page-name='src/backend/components/AdminProfileView_skeleton_with_logic'>
          <CardTitle data-api-unique-id='adminprofileview-skeleton-with-logic-rdffd3ce14f43b78b-s3315076120' data-api-unique-page-name='src/backend/components/AdminProfileView_skeleton_with_logic'>Admin Profile</CardTitle>
          <div data-api-unique-id='adminprofileview-skeleton-with-logic-rd5acd0ee8fae3c41-s3315076120' data-api-unique-page-name='src/backend/components/AdminProfileView_skeleton_with_logic'>
            <Badge variant="secondary" data-api-unique-id='adminprofileview-skeleton-with-logic-r149295aab598a6ad-s3315076120' data-api-unique-page-name='src/backend/components/AdminProfileView_skeleton_with_logic'>ADMIN</Badge>
            <Badge variant="default" data-api-unique-id='adminprofileview-skeleton-with-logic-ra8d5de7c81d93de5-s3315076120' data-api-unique-page-name='src/backend/components/AdminProfileView_skeleton_with_logic'>{STATUS_LABELS['ACTIVE']}</Badge>
          </div>
        </CardHeader>
        
        <Separator data-api-unique-id='adminprofileview-skeleton-with-logic-rac587f9739a38df3-s3315076120' data-api-unique-page-name='src/backend/components/AdminProfileView_skeleton_with_logic' />
        
        <CardContent data-api-unique-id='adminprofileview-skeleton-with-logic-rb7b3dc7d39713e12-s3315076120' data-api-unique-page-name='src/backend/components/AdminProfileView_skeleton_with_logic'>
          <div data-api-unique-id='adminprofileview-skeleton-with-logic-r25fd18f3030ccb54-s3315076120' data-api-unique-page-name='src/backend/components/AdminProfileView_skeleton_with_logic'>
            <section data-api-unique-id='adminprofileview-skeleton-with-logic-r2df7fd951e4fe91e-s3315076120' data-api-unique-page-name='src/backend/components/AdminProfileView_skeleton_with_logic'>
              <header data-api-unique-id='adminprofileview-skeleton-with-logic-rfc9a1c17486b7a02-s3315076120' data-api-unique-page-name='src/backend/components/AdminProfileView_skeleton_with_logic'>
                <h2 data-api-unique-id='adminprofileview-skeleton-with-logic-r8bce1c22fa94c33d-s3315076120' data-api-unique-page-name='src/backend/components/AdminProfileView_skeleton_with_logic'>Identity Management</h2>
              </header>
              
              <article data-api-unique-id='adminprofileview-skeleton-with-logic-r95ec73aeac7cc4d3-s3315076120' data-api-unique-page-name='src/backend/components/AdminProfileView_skeleton_with_logic'>
                <div data-api-unique-id='adminprofileview-skeleton-with-logic-re998ea345d07027c-s3315076120' data-api-unique-page-name='src/backend/components/AdminProfileView_skeleton_with_logic'>
                  <Avatar data-api-unique-id='adminprofileview-skeleton-with-logic-r619e45c02dedffaf-s3315076120' data-api-unique-page-name='src/backend/components/AdminProfileView_skeleton_with_logic'>
                    <AvatarImage src={profileForm.member_avatarUrl} alt={profileForm.member_name || 'Admin'} data-api-unique-id='adminprofileview-skeleton-with-logic-rbb61cc12f3fba2cb-s3315076120' data-api-unique-page-name='src/backend/components/AdminProfileView_skeleton_with_logic' />
                    <AvatarFallback data-api-unique-id='adminprofileview-skeleton-with-logic-rf13a9aacaf5edf79-s3315076120' data-api-unique-page-name='src/backend/components/AdminProfileView_skeleton_with_logic'>{profileForm.member_name?.charAt(0) || 'A'}</AvatarFallback>
                  </Avatar>
                  
                  <div data-api-unique-id='adminprofileview-skeleton-with-logic-r6c16c04b0d4b6188-s3315076120' data-api-unique-page-name='src/backend/components/AdminProfileView_skeleton_with_logic'>
                    <Input type="file" accept="image/*" onChange={handleAvatarUpload} data-api-unique-id='adminprofileview-skeleton-with-logic-r36c8e6d47bd0020a-s3315076120' data-api-unique-page-name='src/backend/components/AdminProfileView_skeleton_with_logic' />
                    <Button variant="destructive" onClick={handleRemoveAvatar} disabled={!profileForm.member_avatarUrl} data-api-unique-id='adminprofileview-skeleton-with-logic-r9200f5ff5115a500-s3315076120' data-api-unique-page-name='src/backend/components/AdminProfileView_skeleton_with_logic'>
                      Remove Photo
                    </Button>
                  </div>
                </div>

                <div data-api-unique-id='adminprofileview-skeleton-with-logic-r5ffce261beb9deef-s3315076120' data-api-unique-page-name='src/backend/components/AdminProfileView_skeleton_with_logic'>
                  <Label data-api-unique-id='adminprofileview-skeleton-with-logic-ra9c759844e5295fc-s3315076120' data-api-unique-page-name='src/backend/components/AdminProfileView_skeleton_with_logic'>Full Name</Label>
                  <Input value={profileForm.member_name} onChange={e => handleProfileFormChange('member_name', e.target.value)} placeholder="Enter full name" data-api-unique-id='adminprofileview-skeleton-with-logic-r59b6161e6ce15227-s3315076120' data-api-unique-page-name='src/backend/components/AdminProfileView_skeleton_with_logic' />
                </div>

                <div data-api-unique-id='adminprofileview-skeleton-with-logic-r500613c4b893012b-s3315076120' data-api-unique-page-name='src/backend/components/AdminProfileView_skeleton_with_logic'>
                  <Label data-api-unique-id='adminprofileview-skeleton-with-logic-ra3dd656382b057f8-s3315076120' data-api-unique-page-name='src/backend/components/AdminProfileView_skeleton_with_logic'>Email Address</Label>
                  <Input type="email" value={profileForm.member_email} onChange={e => handleProfileFormChange('member_email', e.target.value)} placeholder="Enter email address" data-api-unique-id='adminprofileview-skeleton-with-logic-rf4e9db0fe2086961-s3315076120' data-api-unique-page-name='src/backend/components/AdminProfileView_skeleton_with_logic' />
                </div>

                <div data-api-unique-id='adminprofileview-skeleton-with-logic-r829d7e9f2046b9f1-s3315076120' data-api-unique-page-name='src/backend/components/AdminProfileView_skeleton_with_logic'>
                  <Label data-api-unique-id='adminprofileview-skeleton-with-logic-r89315e7a8efd309a-s3315076120' data-api-unique-page-name='src/backend/components/AdminProfileView_skeleton_with_logic'>Account Username</Label>
                  <Input value={profileData.member_account} disabled data-api-unique-id='adminprofileview-skeleton-with-logic-r6f89166f0cf3ce82-s3315076120' data-api-unique-page-name='src/backend/components/AdminProfileView_skeleton_with_logic' />
                </div>

                <div data-api-unique-id='adminprofileview-skeleton-with-logic-r26c2ff4993da8ca4-s3315076120' data-api-unique-page-name='src/backend/components/AdminProfileView_skeleton_with_logic'>
                  <Label data-api-unique-id='adminprofileview-skeleton-with-logic-ra09ceb417af09346-s3315076120' data-api-unique-page-name='src/backend/components/AdminProfileView_skeleton_with_logic'>Member Since</Label>
                  <Input value={memberSinceDate} disabled data-api-unique-id='adminprofileview-skeleton-with-logic-r93d552d9a4aacf8e-s3315076120' data-api-unique-page-name='src/backend/components/AdminProfileView_skeleton_with_logic' />
                </div>

                <Button onClick={handleSaveProfile} disabled={isSavingProfile} data-api-unique-id='adminprofileview-skeleton-with-logic-rfd48bd7b55d77a70-s3315076120' data-api-unique-page-name='src/backend/components/AdminProfileView_skeleton_with_logic'>
                  Save Profile Changes
                </Button>
              </article>
            </section>

            <Separator orientation="vertical" data-api-unique-id='adminprofileview-skeleton-with-logic-r3196520cbd1c23df-s3315076120' data-api-unique-page-name='src/backend/components/AdminProfileView_skeleton_with_logic' />

            <section data-api-unique-id='adminprofileview-skeleton-with-logic-r1e3008d775936d8c-s3315076120' data-api-unique-page-name='src/backend/components/AdminProfileView_skeleton_with_logic'>
              <header data-api-unique-id='adminprofileview-skeleton-with-logic-r8128f7e10cadd38e-s3315076120' data-api-unique-page-name='src/backend/components/AdminProfileView_skeleton_with_logic'>
                <h2 data-api-unique-id='adminprofileview-skeleton-with-logic-rf878351a2de21edf-s3315076120' data-api-unique-page-name='src/backend/components/AdminProfileView_skeleton_with_logic'>Change Password</h2>
              </header>
              
              <article data-api-unique-id='adminprofileview-skeleton-with-logic-r2cfb5bb59465c8f5-s3315076120' data-api-unique-page-name='src/backend/components/AdminProfileView_skeleton_with_logic'>
                <div data-api-unique-id='adminprofileview-skeleton-with-logic-rdce8d9a800cbeb20-s3315076120' data-api-unique-page-name='src/backend/components/AdminProfileView_skeleton_with_logic'>
                  <Label data-api-unique-id='adminprofileview-skeleton-with-logic-r188711766470119a-s3315076120' data-api-unique-page-name='src/backend/components/AdminProfileView_skeleton_with_logic'>Current Password</Label>
                  <Input type="password" value={passwordForm.current_password_plain} onChange={e => handlePasswordFormChange('current_password_plain', e.target.value)} placeholder="Enter current password" data-api-unique-id='adminprofileview-skeleton-with-logic-red3ec3fa71ee0770-s3315076120' data-api-unique-page-name='src/backend/components/AdminProfileView_skeleton_with_logic' />
                </div>

                <div data-api-unique-id='adminprofileview-skeleton-with-logic-rea4e3ae30230e66c-s3315076120' data-api-unique-page-name='src/backend/components/AdminProfileView_skeleton_with_logic'>
                  <Label data-api-unique-id='adminprofileview-skeleton-with-logic-rb2d1a90455167155-s3315076120' data-api-unique-page-name='src/backend/components/AdminProfileView_skeleton_with_logic'>New Password</Label>
                  <Input type="password" value={passwordForm.new_password_plain} onChange={e => handlePasswordFormChange('new_password_plain', e.target.value)} placeholder="Enter new password" data-api-unique-id='adminprofileview-skeleton-with-logic-rf1a6f7aead58b243-s3315076120' data-api-unique-page-name='src/backend/components/AdminProfileView_skeleton_with_logic' />
                  <p data-api-unique-id='adminprofileview-skeleton-with-logic-r78b82fbe83dcda94-s3315076120' data-api-unique-page-name='src/backend/components/AdminProfileView_skeleton_with_logic'>{passwordStrengthStatus}</p>
                </div>

                <div data-api-unique-id='adminprofileview-skeleton-with-logic-r43ad82f41e9cb004-s3315076120' data-api-unique-page-name='src/backend/components/AdminProfileView_skeleton_with_logic'>
                  <Label data-api-unique-id='adminprofileview-skeleton-with-logic-r0b09490b4ddae5da-s3315076120' data-api-unique-page-name='src/backend/components/AdminProfileView_skeleton_with_logic'>Confirm New Password</Label>
                  <Input type="password" value={passwordForm.confirm_password_plain} onChange={e => handlePasswordFormChange('confirm_password_plain', e.target.value)} placeholder="Confirm new password" data-api-unique-id='adminprofileview-skeleton-with-logic-r9756961411325113-s3315076120' data-api-unique-page-name='src/backend/components/AdminProfileView_skeleton_with_logic' />
                </div>

                <Button onClick={handleUpdatePassword} disabled={isSavingPassword} data-api-unique-id='adminprofileview-skeleton-with-logic-rf47a7e1de80dbcfd-s3315076120' data-api-unique-page-name='src/backend/components/AdminProfileView_skeleton_with_logic'>
                  Update Password
                </Button>
              </article>
            </section>
          </div>
        </CardContent>
      </Card>
    </main>;
}