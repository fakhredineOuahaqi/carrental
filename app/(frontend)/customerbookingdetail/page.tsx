// {"router": "/customerbookingdetail", "id": "f15", "en_name": "CustomerBookingDetail"}
'use client';

import { useCustomerBookingDetail } from '@/frontend/hooks/useCustomerBookingDetail';
import { CustomerBookingDetailView } from '@/frontend/components/CustomerBookingDetailView';
export default function CustomerBookingDetailPage() {
  const {
    state,
    handlers
  } = useCustomerBookingDetail();
  return <CustomerBookingDetailView state={state} handlers={handlers} />;
}
