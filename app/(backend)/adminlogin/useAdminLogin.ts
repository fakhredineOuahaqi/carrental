'use client'
import { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { AdminRegister, AdminDashboard } from '@/backend/route-params';
import { adminLogin, type AdminLoginInput } from '@/backend/actions/AdminLogin';
import { useAdminSession } from '@/tools/BackendSession';
import { toast } from "sonner";
import type React from 'react';

// Export States
export interface AdminLoginState {
  formData: AdminLoginInput; // 登录表单数据（包含账号和密码）
  isLoading: boolean; // 登录请求的加载状态
  inlineError: string | null; // 页面显示的错误提示信息
}

// Export Handlers
export interface AdminLoginHandlers {
  handleFieldChange: <K extends keyof AdminLoginInput>(field: K, value: AdminLoginInput[K]) => void; // 处理输入框内容变化
  handleSubmit: (e: React.FormEvent) => Promise<void>; // 处理登录表单提交逻辑
  handleGoToRegister: () => void; // 处理点击注册按钮，跳转至注册页面
}

export const useAdminLogin = (): {
  state: AdminLoginState
  handlers: AdminLoginHandlers
} => {
  const [formData, setFormData] = useState<AdminLoginInput>({
    account: '',
    password: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [inlineError, setInlineError] = useState<string | null>(null);

  const router = useRouter();
  const { set } = useAdminSession();

  const handleFieldChange = useCallback(<K extends keyof AdminLoginInput>(field: K, value: AdminLoginInput[K]) => {
    setFormData(prev => ({ ...prev, [field]: value }));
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

  return {
    state: {
      formData,
      isLoading,
      inlineError
    },
    handlers: {
      handleFieldChange,
      handleSubmit,
      handleGoToRegister
    }
  };
};
