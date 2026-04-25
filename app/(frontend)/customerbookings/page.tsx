// {"router": "/customerbookings", "id": "f14", "en_name": "CustomerBookings"}
'use client';

import { useCustomerBookings } from '@/frontend/hooks/useCustomerBookings';
import { CustomerBookingsView } from '@/frontend/components/CustomerBookingsView';
export default function CustomerBookingsPage() {
  const {
    state,
    handlers
  } = useCustomerBookings();
  return <CustomerBookingsView state={state} handlers={handlers} />;
}
