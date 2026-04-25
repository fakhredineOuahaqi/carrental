// {"router": "/customerprofile", "id": "f16", "en_name": "CustomerProfile"}
'use client';

import { useCustomerProfile } from '@/frontend/hooks/useCustomerProfile';
import { CustomerProfileView } from '@/frontend/components/CustomerProfileView';
export default function CustomerProfilePage() {
  const {
    state,
    handlers
  } = useCustomerProfile();
  return <CustomerProfileView state={state} handlers={handlers} />;
}
