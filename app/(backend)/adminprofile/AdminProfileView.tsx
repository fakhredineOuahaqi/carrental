'use client'

import React from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import EditableImg from '@/@base/EditableImg'
import { ShieldCheck, UserCircle, KeyRound, Upload, Trash2, Calendar, User } from 'lucide-react'
import type { AdminProfileState, AdminProfileHandlers } from '@/backend/hooks/useAdminProfile'

interface Props {
  state: AdminProfileState
  handlers: AdminProfileHandlers
}

export const AdminProfileView = ({ state, handlers }: Props) => {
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
  } = state

  if (isLoading) {
    return (
      <section data-controller-name="Profile Loading State" className="w-full min-h-screen bg-background flex items-center justify-center">
        <div className="container mx-auto px-8 py-8">
          <Card className="border-border bg-card overflow-hidden">
            <CardHeader className="space-y-4 pb-8">
              <Skeleton className="h-8 w-48 bg-muted" />
              <div className="flex gap-2">
                <Skeleton className="h-6 w-20 bg-muted" />
                <Skeleton className="h-6 w-20 bg-muted" />
              </div>
            </CardHeader>
            <CardContent className="grid grid-cols-1 lg:grid-cols-2 gap-12 pt-0">
              <div className="space-y-6">
                <Skeleton className="h-32 w-32 rounded-full bg-muted" />
                <div className="space-y-4">
                  <Skeleton className="h-10 w-full bg-muted" />
                  <Skeleton className="h-10 w-full bg-muted" />
                </div>
              </div>
              <div className="space-y-6">
                <Skeleton className="h-10 w-full bg-muted" />
                <Skeleton className="h-10 w-full bg-muted" />
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    )
  }

  if (!profileData) {
    return (
      <section data-controller-name="Profile Error State" className="w-full min-h-screen bg-background flex items-center justify-center">
        <div className="container mx-auto px-8 py-8">
          <Card className="border-destructive/50 bg-card">
            <CardContent className="p-12 text-center">
              <p className="text-muted-foreground font-header">Failed to load profile data. Please try again later.</p>
            </CardContent>
          </Card>
        </div>
      </section>
    )
  }

  return (
    <section data-controller-name="Master Profile Panel" className="w-full min-h-screen bg-background flex items-center justify-center overflow-hidden">
      <div className="container mx-auto px-8 py-8">
        <Card className="border-border bg-card shadow-md transition-all duration-300">
          <CardHeader className="px-8 pt-8 pb-6 flex flex-row items-center justify-between space-y-0">
            <div className="space-y-1.5">
              <CardTitle className="text-3xl font-header font-bold tracking-tight text-foreground flex items-center gap-3">
                <UserCircle className="w-8 h-8 text-primary" />
                Admin Profile
              </CardTitle>
              <div className="flex items-center gap-3">
                <Badge variant="secondary" className="bg-secondary text-secondary-foreground font-body px-3 py-0.5 border-none">
                  ADMIN
                </Badge>
                <Badge variant="default" className="bg-primary text-primary-foreground font-body px-3 py-0.5 hover:bg-primary/90 border-none">
                  {statusLabels['ACTIVE'] || 'ACTIVE'}
                </Badge>
              </div>
            </div>
            <div className="hidden md:block text-right">
              <p className="text-xs text-muted-foreground font-body uppercase tracking-widest">System Access Level</p>
              <p className="text-sm font-semibold text-foreground font-header uppercase">Full Management</p>
            </div>
          </CardHeader>

          <Separator className="bg-border/50" />

          <CardContent className="p-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 relative">
              {/* Left Column: Identity Management */}
              <div data-controller-name="Identity Management" className="space-y-8">
                <div className="flex items-center gap-3 border-b border-border/50 pb-4">
                  <User className="w-5 h-5 text-primary" />
                  <h2 className="text-xl font-header font-semibold text-foreground">Identity Management</h2>
                </div>

                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-8">
                  <div className="relative group">
                    <Avatar className="h-32 w-32 border-2 border-primary/20 bg-accent ring-4 ring-background shadow-xl">
                      <div className="w-full h-full relative overflow-hidden">
                        <EditableImg
                          propKey="member_avatarUrl"
                          keywords={profileForm.member_avatarUrl}
                          description={`Profile photo of ${profileForm.member_name}`}
                          className="object-cover"
                        />
                      </div>
                      <AvatarFallback className="bg-accent text-accent-foreground text-3xl font-header">
                        {profileForm.member_name?.charAt(0) || 'A'}
                      </AvatarFallback>
                    </Avatar>
                  </div>

                  <div className="flex flex-col gap-3 w-full sm:w-auto">
                    <div className="relative">
                      <Input
                        id="avatar-upload"
                        type="file"
                        accept="image/*"
                        onChange={handlers.handleAvatarUpload}
                        className="hidden"
                      />
                      <Button
                        asChild
                        variant="secondary"
                        className="w-full sm:w-auto bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground flex items-center gap-2 cursor-pointer h-10"
                      >
                        <label htmlFor="avatar-upload">
                          <Upload className="w-4 h-4" />
                          Upload Photo
                        </label>
                      </Button>
                    </div>
                    <Button
                      variant="destructive"
                      onClick={handlers.handleRemoveAvatar}
                      disabled={!profileForm.member_avatarUrl}
                      className="w-full sm:w-auto bg-destructive text-destructive-foreground hover:bg-destructive/90 flex items-center gap-2 h-10"
                    >
                      <Trash2 className="w-4 h-4" />
                      Remove Photo
                    </Button>
                  </div>
                </div>

                <div className="space-y-5">
                  <div className="grid gap-2.5">
                    <Label className="text-sm font-header font-medium text-muted-foreground">Full Name</Label>
                    <Input
                      className="h-11 bg-input border-border focus:ring-primary font-body px-4"
                      value={profileForm.member_name}
                      onChange={(e) => handlers.handleProfileFormChange('member_name', e.target.value)}
                      placeholder="Enter full name"
                    />
                  </div>

                  <div className="grid gap-2.5">
                    <Label className="text-sm font-header font-medium text-muted-foreground">Email Address</Label>
                    <Input
                      className="h-11 bg-input border-border focus:ring-primary font-body px-4"
                      type="email"
                      value={profileForm.member_email}
                      onChange={(e) => handlers.handleProfileFormChange('member_email', e.target.value)}
                      placeholder="Enter email address"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                    <div className="grid gap-2.5">
                      <Label className="text-sm font-header font-medium text-muted-foreground flex items-center gap-2">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        Account Username
                      </Label>
                      <Input
                        className="h-11 bg-accent/50 border-border text-muted-foreground font-body px-4 cursor-not-allowed"
                        value={profileData.member_account}
                        disabled
                      />
                    </div>
                    <div className="grid gap-2.5">
                      <Label className="text-sm font-header font-medium text-muted-foreground flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5" />
                        Member Since
                      </Label>
                      <Input
                        className="h-11 bg-accent/50 border-border text-muted-foreground font-body px-4 cursor-not-allowed"
                        value={memberSinceDate}
                        disabled
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-4">
                  <Button
                    onClick={handlers.handleSaveProfile}
                    disabled={isSavingProfile}
                    className="w-full lg:w-fit bg-primary text-primary-foreground hover:bg-primary/90 font-header font-semibold px-10 h-12 shadow-sm"
                  >
                    {isSavingProfile ? 'Saving Changes...' : 'Save Profile Changes'}
                  </Button>
                </div>
              </div>

              {/* Desktop Vertical Divider */}
              <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-[1px] bg-border/40 -translate-x-1/2" />

              {/* Right Column: Security & Authentication */}
              <div data-controller-name="Security & Authentication" className="space-y-8">
                <div className="flex items-center gap-3 border-b border-border/50 pb-4">
                  <KeyRound className="w-5 h-5 text-primary" />
                  <h2 className="text-xl font-header font-semibold text-foreground">Security & Authentication</h2>
                </div>

                <div className="space-y-5">
                  <div className="grid gap-2.5">
                    <Label className="text-sm font-header font-medium text-muted-foreground">Current Password</Label>
                    <Input
                      className="h-11 bg-input border-border focus:ring-primary font-body px-4"
                      type="password"
                      value={passwordForm.current_password_plain}
                      onChange={(e) => handlers.handlePasswordFormChange('current_password_plain', e.target.value)}
                      placeholder="••••••••"
                    />
                  </div>

                  <div className="grid gap-2.5">
                    <Label className="text-sm font-header font-medium text-muted-foreground">New Password</Label>
                    <Input
                      className="h-11 bg-input border-border focus:ring-primary font-body px-4"
                      type="password"
                      value={passwordForm.new_password_plain}
                      onChange={(e) => handlers.handlePasswordFormChange('new_password_plain', e.target.value)}
                      placeholder="••••••••"
                    />
                    {passwordStrengthStatus && (
                      <div className="flex items-center gap-2 mt-1">
                        <div className="h-1.5 flex-1 bg-muted rounded-full overflow-hidden">
                          <div 
                            className={`h-full transition-all duration-500 ${
                              passwordStrengthStatus.toLowerCase().includes('strong') ? 'bg-green-500 w-full' : 
                              passwordStrengthStatus.toLowerCase().includes('medium') ? 'bg-yellow-500 w-2/3' : 'bg-destructive w-1/3'
                            }`} 
                          />
                        </div>
                        <span className="text-xs font-medium font-body text-muted-foreground min-w-[60px]">
                          {passwordStrengthStatus}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="grid gap-2.5">
                    <Label className="text-sm font-header font-medium text-muted-foreground">Confirm New Password</Label>
                    <Input
                      className="h-11 bg-input border-border focus:ring-primary font-body px-4"
                      type="password"
                      value={passwordForm.confirm_password_plain}
                      onChange={(e) => handlers.handlePasswordFormChange('confirm_password_plain', e.target.value)}
                      placeholder="••••••••"
                    />
                  </div>
                </div>

                <div className="pt-4 lg:pt-[104px]">
                  <Button
                    onClick={handlers.handleUpdatePassword}
                    disabled={isSavingPassword}
                    className="w-full lg:w-fit bg-primary text-primary-foreground hover:bg-primary/90 font-header font-semibold px-10 h-12 shadow-sm"
                  >
                    {isSavingPassword ? 'Updating...' : 'Update Password'}
                  </Button>
                </div>

                <div className="bg-accent/30 p-4 rounded-lg border border-border/50">
                  <h4 className="text-sm font-header font-semibold text-foreground mb-2 flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-primary" />
                    Security Protocol
                  </h4>
                  <p className="text-xs text-muted-foreground leading-relaxed font-body">
                    We recommend a password at least 12 characters long, including uppercase letters, numbers, and symbols. Changing your password will not end your current session.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
