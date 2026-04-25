'use client'

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { CustomerLogin, CustomerRegister, CustomerDashboard } from '@/frontend/route-params';
import { loginCustomer } from '@/frontend/actions/CustomerLogin';
import type { LoginCustomerInput } from '@/frontend/actions/CustomerLogin';
import { useUserSession } from '@/tools/FrontendSession';
import { toast } from "sonner";

// Inner Type
interface FormFields {
  identifier: string;
  password: string;
}

export interface CustomerLoginState {
  /** 表单字段数据 */
  formValues: FormFields;
  /** 是否正在提交登录中 */
  isSubmitting: boolean;
  /** 错误提示信息 */
  errorMessage: string | null;
  /** 是否有待处理的预订（根据 redirect 参数判断） */
  hasPendingBooking: boolean | "" | null | undefined;
}

export interface CustomerLoginHandlers {
  /** 处理表单字段变更 */
  handleFormFieldChange: <K extends keyof FormFields>(field: K, value: FormFields[K]) => void;
  /** 处理登录提交逻辑 */
  handleIgniteSession: (e: React.FormEvent) => Promise<void>;
  /** 跳转至注册页面 */
  navigateToRegistration: () => void;
}

export const useCustomerLogin = (): {
  state: CustomerLoginState;
  handlers: CustomerLoginHandlers;
} => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { redirect } = CustomerLogin.getParams(searchParams);
  
  const { set: setSession } = useUserSession();

  // ===== State =====
  const [formValues, setFormValues] = useState<FormFields>({
    identifier: '',
    password: '',
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // A redirect parameter implies the user was intercepted during a booking interaction
  const hasPendingBooking = redirect && redirect.trim().length > 0;

  // ===== Handlers =====
  const handleFormFieldChange = <K extends keyof FormFields>(field: K, value: FormFields[K]) => {
    setFormValues(prev => ({ ...prev, [field]: value }));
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
        password: formValues.password,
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

  return {
    state: {
      formValues,
      isSubmitting,
      errorMessage,
      hasPendingBooking,
    },
    handlers: {
      handleFormFieldChange,
      handleIgniteSession,
      navigateToRegistration,
    },
  };
};
