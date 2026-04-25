// {"router": "/contactinquirymanagement", "id": "b14", "en_name": "ContactInquiryManagement"}
'use client';

import { useContactInquiryManagement } from '@/backend/hooks/useContactInquiryManagement';
import { ContactInquiryManagementView } from '@/backend/components/ContactInquiryManagementView';
export default function ContactInquiryManagementPage() {
  const {
    state,
    handlers
  } = useContactInquiryManagement();
  return <ContactInquiryManagementView state={state} handlers={handlers} />;
}
