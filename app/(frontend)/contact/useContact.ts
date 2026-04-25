'use client'

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { Contact } from '@/frontend/route-params';
import type { SubmitContactInquiryInput, InquiryStatus } from '@/frontend/actions/Contact';
import { submitContactInquiry } from '@/frontend/actions/Contact';
import { toast } from "sonner";

// ===== 枚举映射 =====
const INQUIRY_STATUS_LABELS: Record<InquiryStatus, string> = {
  UNREAD: 'Unread',
  READ: 'Read',
};

export interface ContactState {
  /** 表单数据 */
  formData: SubmitContactInquiryInput;
  /** 是否正在提交 */
  isSubmitting: boolean;
  /** 是否提交成功 */
  isSuccess: boolean;
  /** 错误信息 */
  error: string | null;
}

export interface ContactHandlers {
  /** 处理表单字段变更 */
  handleFormFieldChange: <K extends keyof SubmitContactInquiryInput>(
    field: K,
    value: SubmitContactInquiryInput[K]
  ) => void;
  /** 处理表单提交 */
  handleSubmit: (e: React.FormEvent) => Promise<void>;
}

export const useContact = (): { state: ContactState, handlers: ContactHandlers } => {
  // ===== 页面入参 =====
  const searchParams = useSearchParams();
  const params = Contact.getParams(searchParams);

  // ===== State =====
  const [formData, setFormData] = useState<SubmitContactInquiryInput>({
    name: '',
    email: '',
    phone: '',
    subject: params.subject || '',
    message: '',
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // ===== Effects =====
  useEffect(() => {
    if (params.subject && !formData.subject) {
      setFormData((prev) => ({ ...prev, subject: params.subject }));
    }
  }, [params, formData.subject]);

  // ===== Handlers =====
  const handleFormFieldChange = <K extends keyof SubmitContactInquiryInput>(
    field: K,
    value: SubmitContactInquiryInput[K]
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (error) {
      setError(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    setIsSuccess(false);

    try {
      await submitContactInquiry(formData);
      setIsSuccess(true);
      toast.success('Inquiry sent successfully');
    } catch (err: any) {
      const errorMessage = err?.message || 'An unexpected error occurred. Please try again.';
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    state: {
      formData,
      isSubmitting,
      isSuccess,
      error
    },
    handlers: {
      handleFormFieldChange,
      handleSubmit
    }
  };
};
