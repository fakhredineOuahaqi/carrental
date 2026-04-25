'use client'
import { useState, useEffect, useCallback, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import { AdminProfile } from '@/backend/route-params';
import type { AdminProfileData, MemberStatus } from '@/backend/actions/AdminProfile';
import { getAdminProfile, updateAdminProfile, updateAdminPassword } from '@/backend/actions/AdminProfile';
import { toast } from "sonner";
import { upload_image_file } from '@/tools/tools';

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

// Export States
export interface AdminProfileState {
  /** 个人资料原始数据 */
  profileData: AdminProfileData | null;
  /** 页面初始化加载状态 */
  isLoading: boolean;
  /** 正在保存个人信息 */
  isSavingProfile: boolean;
  /** 正在更新密码 */
  isSavingPassword: boolean;
  /** 个人信息表单字段 */
  profileForm: ProfileFormFields;
  /** 密码修改表单字段 */
  passwordForm: PasswordFormFields;
  /** 成员注册日期（格式化后） */
  memberSinceDate: string;
  /** 密码强度提示文字 */
  passwordStrengthStatus: string;
  /** 状态枚举标签映射 */
  statusLabels: Record<MemberStatus, string>;
}

// Export Handlers
export interface AdminProfileHandlers {
  /** 修改资料表单字段 */
  handleProfileFormChange: <K extends keyof ProfileFormFields>(field: K, value: ProfileFormFields[K]) => void;
  /** 修改密码表单字段 */
  handlePasswordFormChange: <K extends keyof PasswordFormFields>(field: K, value: PasswordFormFields[K]) => void;
  /** 处理头像上传 */
  handleAvatarUpload: (e: React.ChangeEvent<HTMLInputElement>) => Promise<void>;
  /** 移除头像 */
  handleRemoveAvatar: () => void;
  /** 提交保存资料 */
  handleSaveProfile: () => Promise<void>;
  /** 提交修改密码 */
  handleUpdatePassword: () => Promise<void>;
}

export const useAdminProfile = (): {
  state: AdminProfileState;
  handlers: AdminProfileHandlers;
} => {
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
    member_avatarUrl: '',
  });

  const [passwordForm, setPasswordForm] = useState<PasswordFormFields>({
    current_password_plain: '',
    new_password_plain: '',
    confirm_password_plain: '',
  });

  const STATUS_LABELS: Record<MemberStatus, string> = {
    ACTIVE: 'Active',
    DISABLED: 'Disabled',
  };

  // ===== Logic =====
  const loadProfile = useCallback(async () => {
    try {
      setIsLoading(true);
      const data = await getAdminProfile();
      setProfileData(data.profile);
      setProfileForm({
        member_email: data.profile.member_email,
        member_name: data.profile.member_name || '',
        member_avatarUrl: data.profile.member_avatarUrl || '',
      });
    } catch (error) {
      // Framework RPC intercepts completely
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProfile();
  }, [loadProfile]);

  const handleProfileFormChange = <K extends keyof ProfileFormFields>(field: K, value: ProfileFormFields[K]) => {
    setProfileForm((prev) => ({ ...prev, [field]: value }));
  };

  const handlePasswordFormChange = <K extends keyof PasswordFormFields>(field: K, value: PasswordFormFields[K]) => {
    setPasswordForm((prev) => ({ ...prev, [field]: value }));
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
        member_avatarUrl: profileForm.member_avatarUrl || null,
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
        new_password_plain: passwordForm.new_password_plain,
      });
      toast.success("Password updated successfully");
      setPasswordForm({
        current_password_plain: '',
        new_password_plain: '',
        confirm_password_plain: '',
      });
    } catch (error) {
      // Handled by RPC hook
    } finally {
      setIsSavingPassword(false);
    }
  };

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

  return {
    state: {
      profileData,
      isLoading,
      isSavingProfile,
      isSavingPassword,
      profileForm,
      passwordForm,
      memberSinceDate,
      passwordStrengthStatus,
      statusLabels: STATUS_LABELS
    },
    handlers: {
      handleProfileFormChange,
      handlePasswordFormChange,
      handleAvatarUpload,
      handleRemoveAvatar,
      handleSaveProfile,
      handleUpdatePassword,
    }
  };
};
