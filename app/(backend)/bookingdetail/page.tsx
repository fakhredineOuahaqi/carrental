// {"router": "/bookingdetail", "id": "b08", "en_name": "BookingDetail"}
'use client';

import { useBookingDetail } from '@/backend/hooks/useBookingDetail';
import { BookingDetailView } from '@/backend/components/BookingDetailView';
export default function BookingDetailPage() {
  const {
    state,
    handlers
  } = useBookingDetail();
  return <BookingDetailView state={state} handlers={handlers} />;
}
