'use client';

import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import EditableImg from '@/@base/EditableImg';
import { ShieldCheck, UserCircle, KeyRound, Upload, Trash2, Calendar, User } from 'lucide-react';
import type { AdminProfileState, AdminProfileHandlers } from '@/backend/hooks/useAdminProfile';
interface Props {
  state: AdminProfileState;
  handlers: AdminProfileHandlers;
}
export const AdminProfileView = ({
  state,
  handlers
}: Props) => {
  const {
    profileData,
    isLoading,
    isSavingProfile,
    isSavingPassword,
    profileForm,
    passwordForm,
    memberSinceDate,
    passwordStrengthStatus,
    statusLabels
  } = state;
  if (isLoading) {
    return <section data-controller-name="Profile Loading State" className="w-full min-h-screen bg-background flex items-center justify-center" data-api-unique-id="adminprofileview-rc43ada09e08402d3-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">
        <div className="container mx-auto px-8 py-8" data-api-unique-id="adminprofileview-r43c450684824786a-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">
          <Card className="border-border bg-card overflow-hidden" data-api-unique-id="adminprofileview-rf797b0577c4fecc5-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">
            <CardHeader className="space-y-4 pb-8" data-api-unique-id="adminprofileview-r85d2f983b052401c-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">
              <Skeleton className="h-8 w-48 bg-muted" data-api-unique-id="adminprofileview-r0eae5be6106c1e9b-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView" />
              <div className="flex gap-2" data-api-unique-id="adminprofileview-r07a77fe220fbe918-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">
                <Skeleton className="h-6 w-20 bg-muted" data-api-unique-id="adminprofileview-re7bc08aa7ebf1b8e-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView" />
                <Skeleton className="h-6 w-20 bg-muted" data-api-unique-id="adminprofileview-r2d89348a133c30c3-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView" />
              </div>
            </CardHeader>
            <CardContent className="grid grid-cols-1 lg:grid-cols-2 gap-12 pt-0" data-api-unique-id="adminprofileview-r85461dd904f022c4-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">
              <div className="space-y-6" data-api-unique-id="adminprofileview-r8c1835bde45f24dd-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">
                <Skeleton className="h-32 w-32 rounded-full bg-muted" data-api-unique-id="adminprofileview-r55cdd56a7441a7bd-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView" />
                <div className="space-y-4" data-api-unique-id="adminprofileview-rf0be9b28d01005a3-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">
                  <Skeleton className="h-10 w-full bg-muted" data-api-unique-id="adminprofileview-re7e576e52eb8cd73-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView" />
                  <Skeleton className="h-10 w-full bg-muted" data-api-unique-id="adminprofileview-r496a339ff3e974f8-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView" />
                </div>
              </div>
              <div className="space-y-6" data-api-unique-id="adminprofileview-r7a72199551e7c90e-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">
                <Skeleton className="h-10 w-full bg-muted" data-api-unique-id="adminprofileview-r3f0aff87febbb13b-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView" />
                <Skeleton className="h-10 w-full bg-muted" data-api-unique-id="adminprofileview-r13eb150f2a701973-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView" />
              </div>
            </CardContent>
          </Card>
        </div>
      </section>;
  }
  if (!profileData) {
    return <section data-controller-name="Profile Error State" className="w-full min-h-screen bg-background flex items-center justify-center" data-api-unique-id="adminprofileview-ra3af99dae4cbe838-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">
        <div className="container mx-auto px-8 py-8" data-api-unique-id="adminprofileview-re6383fbf9bf8db11-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">
          <Card className="border-destructive/50 bg-card" data-api-unique-id="adminprofileview-rf36ff8608fc8b8ff-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">
            <CardContent className="p-12 text-center" data-api-unique-id="adminprofileview-r3454972aaadca5a0-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">
              <p className="text-muted-foreground font-header" data-api-unique-id="adminprofileview-r50ee62f89601627e-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">Failed to load profile data. Please try again later.</p>
            </CardContent>
          </Card>
        </div>
      </section>;
  }
  return <section data-controller-name="Master Profile Panel" className="w-full min-h-screen bg-background flex items-center justify-center overflow-hidden" data-api-unique-id="adminprofileview-r80c3f1afdffdff77-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">
      <div className="container mx-auto px-8 py-8" data-api-unique-id="adminprofileview-r8a87dd8cf5a1f4fd-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">
        <Card className="border-border bg-card shadow-md transition-all duration-300" data-api-unique-id="adminprofileview-re57462f024df928e-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">
          <CardHeader className="px-8 pt-8 pb-6 flex flex-row items-center justify-between space-y-0" data-api-unique-id="adminprofileview-re98410e1fbc3f55e-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">
            <div className="space-y-1.5" data-api-unique-id="adminprofileview-rd53ae289f7e6a21e-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">
              <CardTitle className="text-3xl font-header font-bold tracking-tight text-foreground flex items-center gap-3" data-api-unique-id="adminprofileview-r8ddc8a13cf6747ea-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">
                <UserCircle className="w-8 h-8 text-primary" data-api-unique-id="adminprofileview-r23ab7a6031d7adad-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView" />
                Admin Profile
              </CardTitle>
              <div className="flex items-center gap-3" data-api-unique-id="adminprofileview-red3d0cf54409a402-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">
                <Badge variant="secondary" className="bg-secondary text-secondary-foreground font-body px-3 py-0.5 border-none" data-api-unique-id="adminprofileview-r9589d84181c760d2-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">
                  ADMIN
                </Badge>
                <Badge variant="default" className="bg-primary text-primary-foreground font-body px-3 py-0.5 hover:bg-primary/90 border-none" data-api-unique-id="adminprofileview-r134f102f4cab29eb-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">
                  {statusLabels['ACTIVE'] || 'ACTIVE'}
                </Badge>
              </div>
            </div>
            <div className="hidden md:block text-right" data-api-unique-id="adminprofileview-r025add51ea4b1828-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">
              <p className="text-xs text-muted-foreground font-body uppercase tracking-widest" data-api-unique-id="adminprofileview-rd3c77c0c7d952637-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">System Access Level</p>
              <p className="text-sm font-semibold text-foreground font-header uppercase" data-api-unique-id="adminprofileview-r7a1ac221107fd6da-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">Full Management</p>
            </div>
          </CardHeader>

          <Separator className="bg-border/50" data-api-unique-id="adminprofileview-r394dd41636c51a4e-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView" />

          <CardContent className="p-8" data-api-unique-id="adminprofileview-re645464b1cb38422-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 relative" data-api-unique-id="adminprofileview-r5b31d57e154ef4ae-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">
              {/* Left Column: Identity Management */}
              <div data-controller-name="Identity Management" className="space-y-8" data-api-unique-id="adminprofileview-rfb758ca27f193087-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">
                <div className="flex items-center gap-3 border-b border-border/50 pb-4" data-api-unique-id="adminprofileview-r797e27e6770e1ad6-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">
                  <User className="w-5 h-5 text-primary" data-api-unique-id="adminprofileview-r8b018801aa7a6956-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView" />
                  <h2 className="text-xl font-header font-semibold text-foreground" data-api-unique-id="adminprofileview-r703121a87d845b8a-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">Identity Management</h2>
                </div>

                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-8" data-api-unique-id="adminprofileview-rd41d69d5228ea568-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">
                  <div className="relative group" data-api-unique-id="adminprofileview-r1afa8f2142f90f67-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">
                    <Avatar className="h-32 w-32 border-2 border-primary/20 bg-accent ring-4 ring-background shadow-xl" data-api-unique-id="adminprofileview-rd6252b6555751b39-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">
                      <div className="w-full h-full relative overflow-hidden" data-api-unique-id="adminprofileview-r0460d5e9b881852f-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">
                        <EditableImg propKey="member_avatarUrl" keywords={profileForm.member_avatarUrl} description={`Profile photo of ${profileForm.member_name}`} className="object-cover" data-api-unique-id="adminprofileview-r785e6f348fc3ece0-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView" />
                      </div>
                      <AvatarFallback className="bg-accent text-accent-foreground text-3xl font-header" data-api-unique-id="adminprofileview-rb8476a5f59488d28-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">
                        {profileForm.member_name?.charAt(0) || 'A'}
                      </AvatarFallback>
                    </Avatar>
                  </div>

                  <div className="flex flex-col gap-3 w-full sm:w-auto" data-api-unique-id="adminprofileview-r84c53eb9ba4b2a12-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">
                    <div className="relative" data-api-unique-id="adminprofileview-r881343262263f180-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">
                      <Input id="avatar-upload" type="file" accept="image/*" onChange={handlers.handleAvatarUpload} className="hidden" data-api-unique-id="adminprofileview-rd1c0361907f425d0-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView" />
                      <Button asChild variant="secondary" className="w-full sm:w-auto bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground flex items-center gap-2 cursor-pointer h-10" data-api-unique-id="adminprofileview-rbadc53db67737af3-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">
                        <label htmlFor="avatar-upload" data-api-unique-id="adminprofileview-r846438a3372b4c71-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">
                          <Upload className="w-4 h-4" data-api-unique-id="adminprofileview-r64047c2bce6f73ab-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView" />
                          Upload Photo
                        </label>
                      </Button>
                    </div>
                    <Button variant="destructive" onClick={handlers.handleRemoveAvatar} disabled={!profileForm.member_avatarUrl} className="w-full sm:w-auto bg-destructive text-destructive-foreground hover:bg-destructive/90 flex items-center gap-2 h-10" data-api-unique-id="adminprofileview-r67e0d1e45bdbb509-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">
                      <Trash2 className="w-4 h-4" data-api-unique-id="adminprofileview-r11ea96197dfd2f5c-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView" />
                      Remove Photo
                    </Button>
                  </div>
                </div>

                <div className="space-y-5" data-api-unique-id="adminprofileview-r6977fff50adcd741-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">
                  <div className="grid gap-2.5" data-api-unique-id="adminprofileview-r08c3b750cd33d7ec-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">
                    <Label className="text-sm font-header font-medium text-muted-foreground" data-api-unique-id="adminprofileview-r6c5334a92328c629-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">Full Name</Label>
                    <Input className="h-11 bg-input border-border focus:ring-primary font-body px-4" value={profileForm.member_name} onChange={e => handlers.handleProfileFormChange('member_name', e.target.value)} placeholder="Enter full name" data-api-unique-id="adminprofileview-rf7fccce929e9845d-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView" />
                  </div>

                  <div className="grid gap-2.5" data-api-unique-id="adminprofileview-r43cedd7c0154d686-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">
                    <Label className="text-sm font-header font-medium text-muted-foreground" data-api-unique-id="adminprofileview-rd1cf8d1be641c41c-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">Email Address</Label>
                    <Input className="h-11 bg-input border-border focus:ring-primary font-body px-4" type="email" value={profileForm.member_email} onChange={e => handlers.handleProfileFormChange('member_email', e.target.value)} placeholder="Enter email address" data-api-unique-id="adminprofileview-r638cd6734248b56d-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView" />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2" data-api-unique-id="adminprofileview-rbb15278fa51dd63a-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">
                    <div className="grid gap-2.5" data-api-unique-id="adminprofileview-rc9435e6ed5eef454-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">
                      <Label className="text-sm font-header font-medium text-muted-foreground flex items-center gap-2" data-api-unique-id="adminprofileview-r6eec18fff0b54a9d-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">
                        <ShieldCheck className="w-3.5 h-3.5" data-api-unique-id="adminprofileview-r0718d3a35004ad84-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView" />
                        Account Username
                      </Label>
                      <Input className="h-11 bg-accent/50 border-border text-muted-foreground font-body px-4 cursor-not-allowed" value={profileData.member_account} disabled data-api-unique-id="adminprofileview-rdce869463c5fd077-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView" />
                    </div>
                    <div className="grid gap-2.5" data-api-unique-id="adminprofileview-rbaf8ba3456f1e870-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">
                      <Label className="text-sm font-header font-medium text-muted-foreground flex items-center gap-2" data-api-unique-id="adminprofileview-r2ede542009aa2cd3-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">
                        <Calendar className="w-3.5 h-3.5" data-api-unique-id="adminprofileview-r80de98690e025d34-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView" />
                        Member Since
                      </Label>
                      <Input className="h-11 bg-accent/50 border-border text-muted-foreground font-body px-4 cursor-not-allowed" value={memberSinceDate} disabled data-api-unique-id="adminprofileview-rfadc808ad6881630-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView" />
                    </div>
                  </div>
                </div>

                <div className="pt-4" data-api-unique-id="adminprofileview-rc62ee119704d9ff4-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">
                  <Button onClick={handlers.handleSaveProfile} disabled={isSavingProfile} className="w-full lg:w-fit bg-primary text-primary-foreground hover:bg-primary/90 font-header font-semibold px-10 h-12 shadow-sm" data-api-unique-id="adminprofileview-rc06a54009c8b3cdb-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">
                    {isSavingProfile ? 'Saving Changes...' : 'Save Profile Changes'}
                  </Button>
                </div>
              </div>

              {/* Desktop Vertical Divider */}
              <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-[1px] bg-border/40 -translate-x-1/2" data-api-unique-id="adminprofileview-r053984153586189c-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView" />

              {/* Right Column: Security & Authentication */}
              <div data-controller-name="Security & Authentication" className="space-y-8" data-api-unique-id="adminprofileview-r90766e71d057aaa6-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">
                <div className="flex items-center gap-3 border-b border-border/50 pb-4" data-api-unique-id="adminprofileview-r9062e11624d40725-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">
                  <KeyRound className="w-5 h-5 text-primary" data-api-unique-id="adminprofileview-rba77dc278d5ef334-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView" />
                  <h2 className="text-xl font-header font-semibold text-foreground" data-api-unique-id="adminprofileview-r94218c2393265760-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">Security & Authentication</h2>
                </div>

                <div className="space-y-5" data-api-unique-id="adminprofileview-rbf9a353c81be499e-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">
                  <div className="grid gap-2.5" data-api-unique-id="adminprofileview-r8f5f98715c42fe1d-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">
                    <Label className="text-sm font-header font-medium text-muted-foreground" data-api-unique-id="adminprofileview-r9b90411f9f680abe-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">Current Password</Label>
                    <Input className="h-11 bg-input border-border focus:ring-primary font-body px-4" type="password" value={passwordForm.current_password_plain} onChange={e => handlers.handlePasswordFormChange('current_password_plain', e.target.value)} placeholder="••••••••" data-api-unique-id="adminprofileview-r4dffca2c68572aa8-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView" />
                  </div>

                  <div className="grid gap-2.5" data-api-unique-id="adminprofileview-ra078d07be0b15270-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">
                    <Label className="text-sm font-header font-medium text-muted-foreground" data-api-unique-id="adminprofileview-r1cc913c977249bf1-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">New Password</Label>
                    <Input className="h-11 bg-input border-border focus:ring-primary font-body px-4" type="password" value={passwordForm.new_password_plain} onChange={e => handlers.handlePasswordFormChange('new_password_plain', e.target.value)} placeholder="••••••••" data-api-unique-id="adminprofileview-r159e842d91219487-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView" />
                    {passwordStrengthStatus && <div className="flex items-center gap-2 mt-1" data-api-unique-id="adminprofileview-r9ba738bae665f5f7-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">
                        <div className="h-1.5 flex-1 bg-muted rounded-full overflow-hidden" data-api-unique-id="adminprofileview-r340bcf4924a33e0d-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">
                          <div className={`h-full transition-all duration-500 ${passwordStrengthStatus.toLowerCase().includes('strong') ? 'bg-green-500 w-full' : passwordStrengthStatus.toLowerCase().includes('medium') ? 'bg-yellow-500 w-2/3' : 'bg-destructive w-1/3'}`} data-api-unique-id="adminprofileview-rb7ed83bbc8c72c11-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView" />
                        </div>
                        <span className="text-xs font-medium font-body text-muted-foreground min-w-[60px]" data-api-unique-id="adminprofileview-rc5c9e371450193dd-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">
                          {passwordStrengthStatus}
                        </span>
                      </div>}
                  </div>

                  <div className="grid gap-2.5" data-api-unique-id="adminprofileview-r271e3d07cd95b749-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">
                    <Label className="text-sm font-header font-medium text-muted-foreground" data-api-unique-id="adminprofileview-ra00e4e407eb8c8cd-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">Confirm New Password</Label>
                    <Input className="h-11 bg-input border-border focus:ring-primary font-body px-4" type="password" value={passwordForm.confirm_password_plain} onChange={e => handlers.handlePasswordFormChange('confirm_password_plain', e.target.value)} placeholder="••••••••" data-api-unique-id="adminprofileview-re3d2d1ba4fbd84b6-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView" />
                  </div>
                </div>

                <div className="pt-4 lg:pt-[104px]" data-api-unique-id="adminprofileview-r02016f47a7b43db0-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">
                  <Button onClick={handlers.handleUpdatePassword} disabled={isSavingPassword} className="w-full lg:w-fit bg-primary text-primary-foreground hover:bg-primary/90 font-header font-semibold px-10 h-12 shadow-sm" data-api-unique-id="adminprofileview-r8cbbd2bcfe87dfd3-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">
                    {isSavingPassword ? 'Updating...' : 'Update Password'}
                  </Button>
                </div>

                <div className="bg-accent/30 p-4 rounded-lg border border-border/50" data-api-unique-id="adminprofileview-re452b9873231f314-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">
                  <h4 className="text-sm font-header font-semibold text-foreground mb-2 flex items-center gap-2" data-api-unique-id="adminprofileview-rf016a39997cc3d23-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">
                    <ShieldCheck className="w-4 h-4 text-primary" data-api-unique-id="adminprofileview-r0c865097e5c705bf-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView" />
                    Security Protocol
                  </h4>
                  <p className="text-xs text-muted-foreground leading-relaxed font-body" data-api-unique-id="adminprofileview-r03a2b4e19bd4b003-s3241233860" data-api-unique-page-name="src/backend/components/AdminProfileView">
                    We recommend a password at least 12 characters long, including uppercase letters, numbers, and symbols. Changing your password will not end your current session.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>;
};