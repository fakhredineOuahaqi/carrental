// {"router": "/customerdashboard", "id": "f13", "en_name": "CustomerDashboard"}
'use client';

import { useCustomerDashboard } from '@/frontend/hooks/useCustomerDashboard';
import { CustomerDashboardView } from '@/frontend/components/CustomerDashboardView';
export default function CustomerDashboardPage() {
  const {
    state,
    handlers
  } = useCustomerDashboard();
  return <CustomerDashboardView state={state} handlers={handlers} />;
}
