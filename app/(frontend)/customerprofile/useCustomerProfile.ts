'use client'
import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { CustomerProfile } from '@/frontend/route-params';
import type { 
  CustomerProfileInfo, 
  UpdateProfileInput, 
  UpdatePasswordInput 
} from '@/frontend/actions/CustomerProfile';
import { 
  getCustomerProfile, 
  updateCustomerProfile, 
  updateCustomerPassword 
} from '@/frontend/actions/CustomerProfile';
import { toast } from "sonner";
import { useUserSession } from '@/tools/FrontendSession';

// Inner Constant: 反馈消息映射
const FEEDBACK_MESSAGES: Record<string, { title: string; desc: string; isError: boolean }> = {
  'PROFILE_UPDATED': { title: 'Success', desc: 'Profile details successfully updated.', isError: false },
  'PROFILE_FAILED': { title: 'Operation Failed', desc: 'Failed to update personal coordinates. Please check your information.', isError: true },
  'PASSWORD_UPDATED': { title: 'Security Updated', desc: 'Your security credentials have been successfully changed.', isError: false },
  'PASSWORD_FAILED': { title: 'Authentication Failed', desc: 'Check your current password and ensure your new passwords match.', isError: true },
};

export interface CustomerProfileState {
  /** 页面是否正在加载初始数据 */
  isPageLoading: boolean;
  /** 是否正在保存个人资料 */
  isSavingProfile: boolean;
  /** 是否正在修改密码 */
  isSavingPassword: boolean;
  /** 个人资料表单数据 */
  profileForm: UpdateProfileInput;
  /** 密码修改表单数据 */
  passwordForm: UpdatePasswordInput;
  /** 是否显示当前密码 */
  showCurrentPassword: boolean;
  /** 是否显示新密码 */
  showNewPassword: boolean;
  /** 是否显示确认新密码 */
  showConfirmPassword: boolean;
  /** 当前的操作反馈提示信息 */
  feedback: { title: string; desc: string; isError: boolean } | undefined;
}

export interface CustomerProfileHandlers {
  /** 处理个人资料表单字段变更 */
  handleProfileChange: <K extends keyof UpdateProfileInput>(field: K, value: UpdateProfileInput[K]) => void;
  /** 处理密码表单字段变更 */
  handlePasswordChange: <K extends keyof UpdatePasswordInput>(field: K, value: UpdatePasswordInput[K]) => void;
  /** 提交个人资料更新 */
  submitProfile: () => Promise<void>;
  /** 提交密码更新 */
  submitPassword: () => Promise<void>;
  /** 切换当前密码可见性 */
  setShowCurrentPassword: (val: boolean) => void;
  /** 切换新密码可见性 */
  setShowNewPassword: (val: boolean) => void;
  /** 切换确认密码可见性 */
  setShowConfirmPassword: (val: boolean) => void;
}

export const useCustomerProfile = (): { state: CustomerProfileState, handlers: CustomerProfileHandlers } => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { status } = useMemo(() => CustomerProfile.getParams(searchParams), [searchParams]);
  const session = useUserSession();

  const [isPageLoading, setIsPageLoading] = useState(true);
  const [isSavingProfile, setIsSavingProfile] = useState(false);
  const [isSavingPassword, setIsSavingPassword] = useState(false);

  const [profileForm, setProfileForm] = useState<UpdateProfileInput>({
    member_name: '',
    member_email: '',
    member_phone: ''
  });

  const [passwordForm, setPasswordForm] = useState<UpdatePasswordInput>({
    current_password: '',
    new_password: '',
    confirm_password: ''
  });

  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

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
        }
      }
    };
    fetchProfile();
    return () => {
      isMounted = false;
    };
  }, []);

  const handleProfileChange = useCallback(<K extends keyof UpdateProfileInput>(field: K, value: UpdateProfileInput[K]) => {
    setProfileForm(prev => ({ ...prev, [field]: value }));
  }, []);

  const handlePasswordChange = useCallback(<K extends keyof UpdatePasswordInput>(field: K, value: UpdatePasswordInput[K]) => {
    setPasswordForm(prev => ({ ...prev, [field]: value }));
  }, []);

  const submitProfile = async () => {
    if (!profileForm.member_email.trim()) {
      toast.error('Primary email address is required.');
      return;
    }
    setIsSavingProfile(true);
    try {
      const updatedProfile = await updateCustomerProfile(profileForm);
      if (updatedProfile.member_name && updatedProfile.member_name !== session.username) {
        session.set({ username: updatedProfile.member_name });
      }
      toast.success('Profile details saved.');
      CustomerProfile.navigateWithStatus(router, { status: 'PROFILE_UPDATED' });
    } catch (error: any) {
      CustomerProfile.navigateWithStatus(router, { status: 'PROFILE_FAILED' });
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
      CustomerProfile.navigateWithStatus(router, { status: 'PASSWORD_UPDATED' });
    } catch (error: any) {
      CustomerProfile.navigateWithStatus(router, { status: 'PASSWORD_FAILED' });
    } finally {
      setIsSavingPassword(false);
    }
  };

  const feedback = useMemo(() => status ? FEEDBACK_MESSAGES[status] : undefined, [status]);

  const state: CustomerProfileState = {
    isPageLoading,
    isSavingProfile,
    isSavingPassword,
    profileForm,
    passwordForm,
    showCurrentPassword,
    showNewPassword,
    showConfirmPassword,
    feedback
  };

  const handlers: CustomerProfileHandlers = {
    handleProfileChange,
    handlePasswordChange,
    submitProfile,
    submitPassword,
    setShowCurrentPassword,
    setShowNewPassword,
    setShowConfirmPassword
  };

  return { state, handlers };
};
