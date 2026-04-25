'use client'

import { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import {
  CustomerLogin,
  CustomerDashboard,
  CustomerBookingDetail
} from '@/frontend/route-params';
import { registerCustomer, submitDraftBooking } from '@/frontend/actions/CustomerRegister';
import { useUserSession } from '@/tools/FrontendSession';
import { toast } from 'sonner';

export interface CustomerRegisterState {
  /** 注册表单数据 */
  formData: {
    account: string;
    email: string;
    password: string;
    confirmPassword: string;
  };
  /** 是否正在提交请求 */
  isSubmitting: boolean;
}

export interface CustomerRegisterHandlers {
  /** 处理表单字段变更 */
  handleChange: (field: keyof CustomerRegisterState['formData'], value: string) => void;
  /** 执行注册逻辑 */
  handleSubmit: () => Promise<void>;
  /** 跳转至登录页面 */
  handleNavigateToLogin: () => void;
}

export const useCustomerRegister = (): { state: CustomerRegisterState, handlers: CustomerRegisterHandlers } => {
  const router = useRouter();
  const { set } = useUserSession();

  // ===== State =====
  const [formData, setFormData] = useState({
    account: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // ===== Handlers =====
  const handleChange = (field: keyof typeof formData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleNavigateToLogin = () => {
    CustomerLogin.navigateToDefault(router);
  };

  const handleSubmit = useCallback(async () => {
    if (!formData.account || !formData.email || !formData.password || !formData.confirmPassword) {
      toast.warning('Please fill out all mandatory registration fields.');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      toast.warning('The confirmed password does not match.');
      return;
    }

    try {
      setIsSubmitting(true);

      // 1. Execute Registration
      const regRes = await registerCustomer({
        register_account: formData.account,
        register_email: formData.email,
        register_password: formData.password
      });

      // 2. Persist Authenticated Session
      set({
        token: regRes.token,
        user_id: regRes.member_id,
        username: regRes.member_account,
        role: 'CUSTOMER'
      });

      toast.success('Your secure profile has been successfully initialized.');

      // 3. Draft Booking Verification Flow
      const draftDataRaw = localStorage.getItem('booking_draft_data');

      if (draftDataRaw) {
        try {
          const parsedDraft = JSON.parse(draftDataRaw);
          
          if (
            parsedDraft.carId &&
            parsedDraft.pickupLocationId &&
            parsedDraft.dropoffLocationId &&
            parsedDraft.pickupDate &&
            parsedDraft.returnDate
          ) {
            const draftRes = await submitDraftBooking({
              booking_carId: parsedDraft.carId,
              booking_pickupLocationId: parsedDraft.pickupLocationId,
              booking_dropoffLocationId: parsedDraft.dropoffLocationId,
              booking_pickupDate: parsedDraft.pickupDate,
              booking_returnDate: parsedDraft.returnDate
            });

            localStorage.removeItem('booking_draft_data');
            toast.success('Your pending booking has been confirmed under your new profile.');
            CustomerBookingDetail.navigateWithBookingId(router, { bookingId: draftRes.booking_id });
            return;
          }
        } catch (draftErr) {
          console.error("Draft booking recovery parsing error", draftErr);
          toast.error("Could not recover your temporary vehicle request.");
        }
      }

      // Default Redirection Process
      CustomerDashboard.navigateTo(router);

    } catch (error: any) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  }, [formData, set, router]);

  return {
    state: {
      formData,
      isSubmitting
    },
    handlers: {
      handleChange,
      handleSubmit,
      handleNavigateToLogin
    }
  };
};
