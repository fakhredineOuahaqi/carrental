'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import { BookingDetail } from '@/backend/route-params';
import { getBookingDetail, updateBookingStatus, updateAdminNotes } from '@/backend/actions/BookingDetail';
import type { BookingDetailData, BookingStatus, RateType, TransmissionType, FuelType } from '@/backend/actions/BookingDetail';
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

// ===== 枚举映射 =====
const STATUS_LABELS: Record<BookingStatus, string> = {
  PENDING: 'Pending',
  CONFIRMED: 'Confirmed',
  ACTIVE: 'Active',
  COMPLETED: 'Completed',
  CANCELLED: 'Cancelled'
};
const RATE_LABELS: Record<RateType, string> = {
  DAILY: 'Daily Rate',
  WEEKLY: 'Weekly Rate',
  MONTHLY: 'Monthly Rate'
};
const TRANSMISSION_LABELS: Record<TransmissionType, string> = {
  MANUAL: 'Manual',
  AUTOMATIC: 'Automatic'
};
const FUEL_LABELS: Record<FuelType, string> = {
  PETROL: 'Petrol',
  DIESEL: 'Diesel',
  HYBRID: 'Hybrid',
  ELECTRIC: 'Electric'
};
export default function BookingDetailPage() {
  const searchParams = useSearchParams();
  const {
    bookingId
  } = BookingDetail.getParams(searchParams);

  // ===== State =====
  const [loading, setLoading] = useState<boolean>(true);
  const [updating, setUpdating] = useState<boolean>(false);
  const [detail, setDetail] = useState<BookingDetailData | null>(null);
  const [adminNotes, setAdminNotes] = useState<string>('');

  // ===== Derived State =====
  const availableTransitions = useMemo(() => {
    if (!detail) return [];
    const status = detail.booking_status;
    if (status === 'PENDING') return ['CONFIRMED', 'CANCELLED'] as BookingStatus[];
    if (status === 'CONFIRMED') return ['ACTIVE', 'CANCELLED'] as BookingStatus[];
    if (status === 'ACTIVE') return ['COMPLETED', 'CANCELLED'] as BookingStatus[];
    return [];
  }, [detail?.booking_status]);
  const isLocked = useMemo(() => {
    if (!detail) return false;
    return detail.booking_status === 'COMPLETED' || detail.booking_status === 'CANCELLED';
  }, [detail?.booking_status]);
  const formattedPickupDate = useMemo(() => {
    if (!detail?.pickup_date) return '';
    return new Date(detail.pickup_date).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }, [detail?.pickup_date]);
  const formattedReturnDate = useMemo(() => {
    if (!detail?.return_date) return '';
    return new Date(detail.return_date).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }, [detail?.return_date]);

  // ===== Handlers =====
  const loadData = useCallback(async () => {
    if (!bookingId) return;
    try {
      setLoading(true);
      const data = await getBookingDetail({
        booking_id: bookingId
      });
      setDetail(data.detail);
      setAdminNotes(data.detail.admin_notes || '');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to load booking details');
    } finally {
      setLoading(false);
    }
  }, [bookingId]);
  const handleStatusChange = async (newStatus: BookingStatus) => {
    try {
      setUpdating(true);
      await updateBookingStatus({
        booking_id: bookingId,
        booking_status: newStatus
      });
      toast.success('Status updated successfully');
      await loadData();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to update status');
    } finally {
      setUpdating(false);
    }
  };
  const handleNotesSave = async () => {
    try {
      setUpdating(true);
      await updateAdminNotes({
        booking_id: bookingId,
        admin_notes: adminNotes
      });
      toast.success('Notes saved successfully');
      await loadData();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to save notes');
    } finally {
      setUpdating(false);
    }
  };
  const handleNotesChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setAdminNotes(e.target.value);
  };

  // ===== Effects =====
  useEffect(() => {
    loadData();
  }, [loadData]);

  // ===== Render =====
  if (loading) {
    return <div data-api-unique-id='bookingdetailview-skeleton-with-logic-raa1588da1dee0613-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'>
        <p data-api-unique-id='bookingdetailview-skeleton-with-logic-r48bebe5958a75c4a-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'>Loading booking details...</p>
      </div>;
  }
  if (!detail) {
    return <div data-api-unique-id='bookingdetailview-skeleton-with-logic-r30ed4fa7fffd4349-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'>
        <p data-api-unique-id='bookingdetailview-skeleton-with-logic-rc8bd88b164ddb055-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'>Booking not found or unavailable.</p>
      </div>;
  }
  return <article data-api-unique-id='bookingdetailview-skeleton-with-logic-r17dd3eb33640a33f-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'>
      <header data-api-unique-id='bookingdetailview-skeleton-with-logic-rfb57924370632ae8-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'>
        <nav data-api-unique-id='bookingdetailview-skeleton-with-logic-rfbc2579f3db9fa04-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'>
          <span data-api-unique-id='bookingdetailview-skeleton-with-logic-rdebfd54d59d6cd12-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'>Bookings</span>
          <span data-api-unique-id='bookingdetailview-skeleton-with-logic-r06c04b047cebbcbe-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'> / </span>
          <span data-api-unique-id='bookingdetailview-skeleton-with-logic-r27424be061503bc8-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'>{detail.booking_code}</span>
        </nav>
        <h1 data-api-unique-id='bookingdetailview-skeleton-with-logic-r16e9afbbb0488556-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'>Booking Reference: {detail.booking_code}</h1>
        <div data-api-unique-id='bookingdetailview-skeleton-with-logic-r2f433499b494fc59-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'>
          <span data-api-unique-id='bookingdetailview-skeleton-with-logic-r1817deed3e440e13-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'>Status: </span>
          <span data-api-unique-id='bookingdetailview-skeleton-with-logic-ra669ecc853703c3f-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'>{STATUS_LABELS[detail.booking_status]}</span>
        </div>
      </header>

      <main data-api-unique-id='bookingdetailview-skeleton-with-logic-r22e2580715e104f6-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'>
        <section data-api-unique-id='bookingdetailview-skeleton-with-logic-r4462c1f82ff3480a-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'>
          {/* Left Column: Context & Details */}
          
          <aside data-api-unique-id='bookingdetailview-skeleton-with-logic-r4ba29eb1e80d0153-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'>
            <h2 data-api-unique-id='bookingdetailview-skeleton-with-logic-rbb39f825bfd3856d-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'>Rental Itinerary</h2>
            <div data-api-unique-id='bookingdetailview-skeleton-with-logic-r5ae6c494259c1020-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'>
              <h3 data-api-unique-id='bookingdetailview-skeleton-with-logic-r5282db874cd29f14-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'>Pickup</h3>
              <p data-api-unique-id='bookingdetailview-skeleton-with-logic-r42f159b2ab48fb02-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'>{formattedPickupDate}</p>
              <p data-api-unique-id='bookingdetailview-skeleton-with-logic-rfbe2e6cd135fbcad-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'>{detail.pickup_location_name}</p>
              {detail.pickup_is_airport && <span data-api-unique-id='bookingdetailview-skeleton-with-logic-re2ec962f7fc6b71c-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'>Airport Location</span>}
            </div>
            
            <div data-api-unique-id='bookingdetailview-skeleton-with-logic-r311ea4359041bcd7-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'>
              <h3 data-api-unique-id='bookingdetailview-skeleton-with-logic-r48fa35a329347d17-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'>Route Details</h3>
              <p data-api-unique-id='bookingdetailview-skeleton-with-logic-rf2b9ff7e60c392a9-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'>Total Duration: {detail.total_days} Day(s)</p>
              {detail.one_way && <span data-api-unique-id='bookingdetailview-skeleton-with-logic-r4650bb95867a917e-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'>One-Way Trip</span>}
            </div>

            <div data-api-unique-id='bookingdetailview-skeleton-with-logic-r1f50502bb6597b54-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'>
              <h3 data-api-unique-id='bookingdetailview-skeleton-with-logic-rc99ab7dc3814c58d-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'>Dropoff</h3>
              <p data-api-unique-id='bookingdetailview-skeleton-with-logic-re0ea60077cd619b1-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'>{formattedReturnDate}</p>
              <p data-api-unique-id='bookingdetailview-skeleton-with-logic-rf93ff7745897307a-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'>{detail.dropoff_location_name}</p>
              {detail.dropoff_is_airport && <span data-api-unique-id='bookingdetailview-skeleton-with-logic-r646e3c7681cdd79c-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'>Airport Location</span>}
            </div>

            {detail.customer_message && <div data-api-unique-id='bookingdetailview-skeleton-with-logic-r1012937cce2495d4-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'>
                <h3 data-api-unique-id='bookingdetailview-skeleton-with-logic-r09e82f2f131f4ebe-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'>Customer Message</h3>
                <p data-api-unique-id='bookingdetailview-skeleton-with-logic-r0951db857a7edce7-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'>{detail.customer_message}</p>
              </div>}
          </aside>

          <aside data-api-unique-id='bookingdetailview-skeleton-with-logic-rb6b06df54f087384-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'>
            <h2 data-api-unique-id='bookingdetailview-skeleton-with-logic-r1602f6633c5b9c9e-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'>Customer Profile</h2>
            <p data-api-unique-id='bookingdetailview-skeleton-with-logic-r1d4c7b9948dee4c1-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'>Name: {detail.customer_name}</p>
            <p data-api-unique-id='bookingdetailview-skeleton-with-logic-rd83a40ccc279a6ba-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'>Email: {detail.customer_email}</p>
            <p data-api-unique-id='bookingdetailview-skeleton-with-logic-r2a30fc9671fd02de-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'>Phone: {detail.customer_phone || 'Not provided'}</p>
            <p data-api-unique-id='bookingdetailview-skeleton-with-logic-re80ca296b526b80f-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'>Member Account: {detail.member_account}</p>
          </aside>

          <aside data-api-unique-id='bookingdetailview-skeleton-with-logic-r434e7c39bf3ecc2d-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'>
            <h2 data-api-unique-id='bookingdetailview-skeleton-with-logic-r82179ce781088249-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'>Assigned Vehicle</h2>
            {detail.car_primary_image_url ? <img src={detail.car_primary_image_url} alt={detail.car_model_name} data-api-unique-id='bookingdetailview-skeleton-with-logic-rb33933a905338ee5-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic' /> : <div data-api-unique-id='bookingdetailview-skeleton-with-logic-r23d453913da04c74-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'>No Image Available</div>}
            <h3 data-api-unique-id='bookingdetailview-skeleton-with-logic-rfc13397d91e1d376-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'>{detail.car_model_name}</h3>
            <p data-api-unique-id='bookingdetailview-skeleton-with-logic-rd92cc5e9e496d41f-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'>Category: {detail.car_category_name}</p>
            <ul data-api-unique-id='bookingdetailview-skeleton-with-logic-r524b0f0ee766151b-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'>
              <li data-api-unique-id='bookingdetailview-skeleton-with-logic-r69c09a8b3ae62ee2-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'>Transmission: {TRANSMISSION_LABELS[detail.car_transmission]}</li>
              <li data-api-unique-id='bookingdetailview-skeleton-with-logic-r9456ead1916c478a-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'>Fuel: {FUEL_LABELS[detail.car_fuel_type]}</li>
            </ul>
          </aside>

          <aside data-api-unique-id='bookingdetailview-skeleton-with-logic-r35642d79638db0e1-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'>
            <h2 data-api-unique-id='bookingdetailview-skeleton-with-logic-r7de35cbe6aad622f-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'>Internal Admin Notes</h2>
            <Textarea value={adminNotes} onChange={handleNotesChange} placeholder="Enter internal notes here..." disabled={updating} data-api-unique-id='bookingdetailview-skeleton-with-logic-r1c3760cfd7597546-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic' />
            <Button onClick={handleNotesSave} disabled={updating} data-api-unique-id='bookingdetailview-skeleton-with-logic-r45bc44464e674e18-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'>
              Save Notes
            </Button>
          </aside>

        </section>

        <section data-api-unique-id='bookingdetailview-skeleton-with-logic-r52055918e95c1e14-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'>
          {/* Right Column: Administration & Financials */}

          <aside data-api-unique-id='bookingdetailview-skeleton-with-logic-rabdce6e22743c0cf-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'>
            <h2 data-api-unique-id='bookingdetailview-skeleton-with-logic-r2bd9a1e4e3081860-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'>Workflow Control</h2>
            <p data-api-unique-id='bookingdetailview-skeleton-with-logic-r8926d51209f9bacb-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'>Current Stage: {STATUS_LABELS[detail.booking_status]}</p>
            
            {isLocked ? <p data-api-unique-id='bookingdetailview-skeleton-with-logic-rc10209175b06ce18-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'>Booking finalized and locked.</p> : <div data-api-unique-id='bookingdetailview-skeleton-with-logic-rf070faeb6a714ec0-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'>
                <p data-api-unique-id='bookingdetailview-skeleton-with-logic-rc22a16c8b0362853-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'>Available Actions:</p>
                {availableTransitions.map((status, index) => <Button key={status} onClick={() => handleStatusChange(status)} disabled={updating} variant={status === 'CANCELLED' ? 'destructive' : 'default'} data-api-unique-id='bookingdetailview-skeleton-with-logic-rf007f8d824d0050c-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic' data-api-in-loop='1'>
                    Set {STATUS_LABELS[status]}
                  </Button>)}
              </div>}
          </aside>

          <aside data-api-unique-id='bookingdetailview-skeleton-with-logic-r73d554e82417eb51-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'>
            <h2 data-api-unique-id='bookingdetailview-skeleton-with-logic-r59c67e19952ab5c0-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'>Pricing Summary</h2>
            <div data-api-unique-id='bookingdetailview-skeleton-with-logic-r5830707c7f0c561a-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'>
              <p data-api-unique-id='bookingdetailview-skeleton-with-logic-r7e91078f180f3aa5-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'>Rate Type: {RATE_LABELS[detail.rate_type]}</p>
              <p data-api-unique-id='bookingdetailview-skeleton-with-logic-r863ce6673790c16c-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'>Rate Amount: €{detail.rate_amount.toFixed(2)}</p>
            </div>
            <div data-api-unique-id='bookingdetailview-skeleton-with-logic-rf36fff3597660c47-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'>
              <p data-api-unique-id='bookingdetailview-skeleton-with-logic-r4668201485152e93-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'>Duration Multiplier: x {detail.total_days}</p>
            </div>
            <div data-api-unique-id='bookingdetailview-skeleton-with-logic-r7fbd999a50558203-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'>
              <p data-api-unique-id='bookingdetailview-skeleton-with-logic-r19c03c0624de248e-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'>Subtotal Itemization: €{detail.total_price.toFixed(2)}</p>
              <p data-api-unique-id='bookingdetailview-skeleton-with-logic-ref4bc2224d9e4432-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'>Deposit Amount: €{detail.deposit_amount.toFixed(2)}</p>
            </div>
            <div data-api-unique-id='bookingdetailview-skeleton-with-logic-r0f0c89879a841db2-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'>
              <h3 data-api-unique-id='bookingdetailview-skeleton-with-logic-r149ae690381fb968-s2946961853' data-api-unique-page-name='src/backend/components/BookingDetailView_skeleton_with_logic'>Grand Total: €{detail.total_price.toFixed(2)}</h3>
            </div>
          </aside>

        </section>
      </main>
    </article>;
}