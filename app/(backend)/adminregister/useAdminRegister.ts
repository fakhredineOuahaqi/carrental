'use client'

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { AdminRegister, AdminLogin, AdminDashboard } from '@/backend/route-params';
import { registerAdmin } from '@/backend/actions/AdminRegister';
import { toast } from 'sonner';
import { useAdminSession } from '@/tools/BackendSession';

export interface AdminRegisterState {
  /** 表单数据 */
  formData: {
    member_account: string;
    member_email: string;
    member_password: string;
    confirm_password: string;
  };
  /** 提交状态 */
  isSubmitting: boolean;
}

export interface AdminRegisterHandlers {
  /** 处理输入框内容变化 */
  handleFormChange: (field: 'member_account' | 'member_email' | 'member_password' | 'confirm_password', value: string) => void;
  /** 处理表单提交逻辑 */
  handleSubmit: (e: React.FormEvent) => Promise<void>;
  /** 跳转至登录页面 */
  handleNavigateToLogin: () => void;
}

export const useAdminRegister = (): { state: AdminRegisterState; handlers: AdminRegisterHandlers } => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { set } = useAdminSession();

  // Parse any potential route parameters
  const {} = AdminRegister.getParams(searchParams);

  // ===== State =====
  const [formData, setFormData] = useState({
    member_account: '',
    member_email: '',
    member_password: '',
    confirm_password: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // ===== Handlers =====
  const handleFormChange = (
    field: keyof typeof formData,
    value: string
  ) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Basic client-side validation
    if (
      !formData.member_account ||
      !formData.member_email ||
      !formData.member_password ||
      !formData.confirm_password
    ) {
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
        member_password: formData.member_password,
      });

      // Update session store with newly created admin credentials
      set({
        token: result.token,
        user_id: result.user_id,
        username: result.member_account,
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

  const handleNavigateToLogin = () => {
    AdminLogin.navigateTo(router);
  };

  return {
    state: {
      formData,
      isSubmitting,
    },
    handlers: {
      handleFormChange,
      handleSubmit,
      handleNavigateToLogin,
    },
  };
};
