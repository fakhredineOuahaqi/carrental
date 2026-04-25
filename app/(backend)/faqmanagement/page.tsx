// {"router": "/faqmanagement", "id": "b11", "en_name": "FaqManagement"}
'use client';

import { useFaqManagement } from '@/backend/hooks/useFaqManagement';
import { FaqManagementView } from '@/backend/components/FaqManagementView';
export default function FaqManagementPage() {
  const {
    state,
    handlers
  } = useFaqManagement();
  return <FaqManagementView state={state} handlers={handlers} />;
}
