// {"router": "/contact", "id": "f10", "en_name": "Contact"}
'use client';

import { useContact } from '@/frontend/hooks/useContact';
import { ContactView } from '@/frontend/components/ContactView';
export default function ContactPage() {
  const {
    state,
    handlers
  } = useContact();
  return <ContactView state={state} handlers={handlers} />;
}
