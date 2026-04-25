// {"router": "/bookingmanagement", "id": "b07", "en_name": "BookingManagement"}
'use client';

import { useBookingManagement } from '@/backend/hooks/useBookingManagement';
import { BookingManagementView } from '@/backend/components/BookingManagementView';
export default function BookingManagementPage() {
  const {
    state,
    handlers
  } = useBookingManagement();
  return <BookingManagementView state={state} handlers={handlers} />;
}
