// {"router": "/testimonialmanagement", "id": "b12", "en_name": "TestimonialManagement"}
'use client';

import { useTestimonialManagement } from '@/backend/hooks/useTestimonialManagement';
import { TestimonialManagementView } from '@/backend/components/TestimonialManagementView';
export default function TestimonialManagementPage() {
  const {
    state,
    handlers
  } = useTestimonialManagement();
  return <TestimonialManagementView state={state} handlers={handlers} />;
}
