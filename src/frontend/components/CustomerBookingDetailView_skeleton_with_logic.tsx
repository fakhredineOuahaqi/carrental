'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from 'sonner';

// Route Params Function Note
import { CustomerBookingDetail } from '@/frontend/route-params';

// Actions & Types
import { getCustomerBookingDetail, cancelCustomerBooking } from '@/frontend/actions/CustomerBookingDetail';
import type { CustomerBookingDetailData, BookingStatus, BookingRateType, TransmissionType, FuelType } from '@/frontend/actions/CustomerBookingDetail';

// Shadcn UI Components
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';

// ===== Enums Mapping =====
const STATUS_LABELS: Record<BookingStatus, string> = {
  PENDING: 'Pending',
  CONFIRMED: 'Confirmed',
  ACTIVE: 'Active',
  COMPLETED: 'Completed',
  CANCELLED: 'Cancelled'
};
const RATE_TYPE_LABELS: Record<BookingRateType, string> = {
  DAILY: 'Daily',
  WEEKLY: 'Weekly',
  MONTHLY: 'Monthly'
};
const TRANSMISSION_LABELS: Record<TransmissionType, string> = {
  MANUAL: 'Manual',
  AUTOMATIC: 'Automatic'
};
const FUEL_TYPE_LABELS: Record<FuelType, string> = {
  PETROL: 'Petrol',
  DIESEL: 'Diesel',
  HYBRID: 'Hybrid',
  ELECTRIC: 'Electric'
};
export default function CustomerBookingDetailPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    bookingId
  } = CustomerBookingDetail.getParams(searchParams);

  // ===== State =====
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<CustomerBookingDetailData | null>(null);

  // Cancellation States
  const [isCancelDialogOpen, setIsCancelDialogOpen] = useState(false);
  const [isCancelling, setIsCancelling] = useState(false);

  // ===== Handlers & Data Fetching =====
  const fetchBookingDetail = useCallback(async () => {
    if (!bookingId) {
      setLoading(false);
      return;
    }
    try {
      setLoading(true);
      const result = await getCustomerBookingDetail({
        booking_id: bookingId
      });
      setData(result.detail);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to load booking details');
    } finally {
      setLoading(false);
    }
  }, [bookingId]);
  useEffect(() => {
    fetchBookingDetail();
  }, [fetchBookingDetail]);
  const handleConfirmCancel = async () => {
    if (!bookingId) return;
    try {
      setIsCancelling(true);
      await cancelCustomerBooking({
        booking_id: bookingId
      });
      toast.success('Booking has been successfully cancelled');
      setIsCancelDialogOpen(false);
      // Refetch data to reflect updated status
      await fetchBookingDetail();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to cancel booking');
    } finally {
      setIsCancelling(false);
    }
  };

  // ===== Derived Memos (Safe Dates & Calculations) =====
  const formattedDates = useMemo(() => {
    if (!data) return null;
    return {
      pickupDate: new Date(data.pickup_date).toLocaleString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }),
      dropoffDate: new Date(data.dropoff_date).toLocaleString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }),
      rateTypeLabel: RATE_TYPE_LABELS[data.booking_rate_type],
      statusLabel: STATUS_LABELS[data.booking_status]
    };
  }, [data?.pickup_date, data?.dropoff_date, data?.booking_rate_type, data?.booking_status]);

  // ===== Render =====
  if (loading) {
    return <main data-api-unique-id='customerbookingdetailview-skeleton-with-logic-r0deb8c322d1d8742-s587560864' data-api-unique-page-name='src/frontend/components/CustomerBookingDetailView_skeleton_with_logic'>
        <div data-api-unique-id='customerbookingdetailview-skeleton-with-logic-rd690f0e569674de1-s587560864' data-api-unique-page-name='src/frontend/components/CustomerBookingDetailView_skeleton_with_logic'>Loading booking details...</div>
      </main>;
  }
  if (!data || !formattedDates) {
    return <main data-api-unique-id='customerbookingdetailview-skeleton-with-logic-r6a614c839e69b6ee-s587560864' data-api-unique-page-name='src/frontend/components/CustomerBookingDetailView_skeleton_with_logic'>
        <div data-api-unique-id='customerbookingdetailview-skeleton-with-logic-r2ed3e6314b54c0bb-s587560864' data-api-unique-page-name='src/frontend/components/CustomerBookingDetailView_skeleton_with_logic'>Booking not found or access denied.</div>
      </main>;
  }

  // Determine if cancellation is allowed
  const canCancel = data.booking_status === 'PENDING' || data.booking_status === 'CONFIRMED';
  return <article data-api-unique-id='customerbookingdetailview-skeleton-with-logic-r32ca0bbd9915b02b-s587560864' data-api-unique-page-name='src/frontend/components/CustomerBookingDetailView_skeleton_with_logic'>
      {/* 1. Top Level: Global Status & Identification Row */}
      <header data-api-unique-id='customerbookingdetailview-skeleton-with-logic-r42ca4d7137db50ac-s587560864' data-api-unique-page-name='src/frontend/components/CustomerBookingDetailView_skeleton_with_logic'>
        <div data-api-unique-id='customerbookingdetailview-skeleton-with-logic-r0e668a1ffe68c204-s587560864' data-api-unique-page-name='src/frontend/components/CustomerBookingDetailView_skeleton_with_logic'>
          <span data-api-unique-id='customerbookingdetailview-skeleton-with-logic-r56b25b85a511af74-s587560864' data-api-unique-page-name='src/frontend/components/CustomerBookingDetailView_skeleton_with_logic'>Booking Reference</span>
          <strong data-api-unique-id='customerbookingdetailview-skeleton-with-logic-r0b463eac8c9be18a-s587560864' data-api-unique-page-name='src/frontend/components/CustomerBookingDetailView_skeleton_with_logic'>{data.booking_code}</strong>
        </div>
        <div data-api-unique-id='customerbookingdetailview-skeleton-with-logic-reb9b65fa641b44d3-s587560864' data-api-unique-page-name='src/frontend/components/CustomerBookingDetailView_skeleton_with_logic'>
          <span data-api-unique-id='customerbookingdetailview-skeleton-with-logic-r625b16db159a5368-s587560864' data-api-unique-page-name='src/frontend/components/CustomerBookingDetailView_skeleton_with_logic'>{formattedDates.statusLabel}</span>
        </div>
      </header>

      <div data-api-unique-id='customerbookingdetailview-skeleton-with-logic-r2d22277cce46d6c0-s587560864' data-api-unique-page-name='src/frontend/components/CustomerBookingDetailView_skeleton_with_logic'>
        {/* 2. Left Column: Vehicle & Trip Layout */}
        <section data-api-unique-id='customerbookingdetailview-skeleton-with-logic-r33698915649cb494-s587560864' data-api-unique-page-name='src/frontend/components/CustomerBookingDetailView_skeleton_with_logic'>
          {/* Panel 2A: The Cinematic Vehicle Showcase */}
          <figure data-api-unique-id='customerbookingdetailview-skeleton-with-logic-r22c1e12bea03e511-s587560864' data-api-unique-page-name='src/frontend/components/CustomerBookingDetailView_skeleton_with_logic'>
            <img src={data.car_primary_image_url} alt={data.car_model_name} data-api-unique-id='customerbookingdetailview-skeleton-with-logic-r5b1b6cf1c9ef0462-s587560864' data-api-unique-page-name='src/frontend/components/CustomerBookingDetailView_skeleton_with_logic' />
            <figcaption data-api-unique-id='customerbookingdetailview-skeleton-with-logic-rb677f3005b7aff96-s587560864' data-api-unique-page-name='src/frontend/components/CustomerBookingDetailView_skeleton_with_logic'>
              <div data-api-unique-id='customerbookingdetailview-skeleton-with-logic-rbf229ebe2b67daad-s587560864' data-api-unique-page-name='src/frontend/components/CustomerBookingDetailView_skeleton_with_logic'>
                <span data-api-unique-id='customerbookingdetailview-skeleton-with-logic-rccc6e5fe23b1a1ff-s587560864' data-api-unique-page-name='src/frontend/components/CustomerBookingDetailView_skeleton_with_logic'>{data.car_category_name}</span>
                <h2 data-api-unique-id='customerbookingdetailview-skeleton-with-logic-re2a77659af91f6f3-s587560864' data-api-unique-page-name='src/frontend/components/CustomerBookingDetailView_skeleton_with_logic'>{data.car_model_name}</h2>
              </div>
              <ul data-api-unique-id='customerbookingdetailview-skeleton-with-logic-raf39a41c061aab41-s587560864' data-api-unique-page-name='src/frontend/components/CustomerBookingDetailView_skeleton_with_logic'>
                <li data-api-unique-id='customerbookingdetailview-skeleton-with-logic-rf4821249d8b5023c-s587560864' data-api-unique-page-name='src/frontend/components/CustomerBookingDetailView_skeleton_with_logic'>{TRANSMISSION_LABELS[data.car_transmission]}</li>
                <li data-api-unique-id='customerbookingdetailview-skeleton-with-logic-r0e976e9df6ff3233-s587560864' data-api-unique-page-name='src/frontend/components/CustomerBookingDetailView_skeleton_with_logic'>{FUEL_TYPE_LABELS[data.car_fuel_type]}</li>
                <li data-api-unique-id='customerbookingdetailview-skeleton-with-logic-r13366af342058996-s587560864' data-api-unique-page-name='src/frontend/components/CustomerBookingDetailView_skeleton_with_logic'>{data.car_seats} Seats</li>
              </ul>
            </figcaption>
          </figure>

          {/* Panel 2B: The Itinerary Matrix */}
          <div data-api-unique-id='customerbookingdetailview-skeleton-with-logic-rc2c3587694908284-s587560864' data-api-unique-page-name='src/frontend/components/CustomerBookingDetailView_skeleton_with_logic'>
            <h3 data-api-unique-id='customerbookingdetailview-skeleton-with-logic-r8c7e8e5098cc522b-s587560864' data-api-unique-page-name='src/frontend/components/CustomerBookingDetailView_skeleton_with_logic'>Rental Itinerary</h3>
            <div data-api-unique-id='customerbookingdetailview-skeleton-with-logic-r3823ff8da766bede-s587560864' data-api-unique-page-name='src/frontend/components/CustomerBookingDetailView_skeleton_with_logic'>
              <span data-api-unique-id='customerbookingdetailview-skeleton-with-logic-rc4f63b6763423d62-s587560864' data-api-unique-page-name='src/frontend/components/CustomerBookingDetailView_skeleton_with_logic'>{data.booking_total_days} Days / {formattedDates.rateTypeLabel} Rate</span>
              {data.booking_one_way && <span data-api-unique-id='customerbookingdetailview-skeleton-with-logic-r29d0c328c9dee627-s587560864' data-api-unique-page-name='src/frontend/components/CustomerBookingDetailView_skeleton_with_logic'> • One-Way Trip</span>}
            </div>
            
            <div data-api-unique-id='customerbookingdetailview-skeleton-with-logic-r351ba620fe522428-s587560864' data-api-unique-page-name='src/frontend/components/CustomerBookingDetailView_skeleton_with_logic'>
              {/* Departure Block */}
              <div data-api-unique-id='customerbookingdetailview-skeleton-with-logic-ra3f773f2e1de3f21-s587560864' data-api-unique-page-name='src/frontend/components/CustomerBookingDetailView_skeleton_with_logic'>
                <span data-api-unique-id='customerbookingdetailview-skeleton-with-logic-rbab0159a3b053d68-s587560864' data-api-unique-page-name='src/frontend/components/CustomerBookingDetailView_skeleton_with_logic'>Pick-up</span>
                <p data-api-unique-id='customerbookingdetailview-skeleton-with-logic-ref96ed4fd0c8d620-s587560864' data-api-unique-page-name='src/frontend/components/CustomerBookingDetailView_skeleton_with_logic'>{data.pickup_location_name}</p>
                <time data-api-unique-id='customerbookingdetailview-skeleton-with-logic-rbde0a7f4d5fbdf68-s587560864' data-api-unique-page-name='src/frontend/components/CustomerBookingDetailView_skeleton_with_logic'>{formattedDates.pickupDate}</time>
              </div>
              
              {/* Return Block */}
              <div data-api-unique-id='customerbookingdetailview-skeleton-with-logic-r071121d86bc69314-s587560864' data-api-unique-page-name='src/frontend/components/CustomerBookingDetailView_skeleton_with_logic'>
                <span data-api-unique-id='customerbookingdetailview-skeleton-with-logic-rc6053bb295c90dd8-s587560864' data-api-unique-page-name='src/frontend/components/CustomerBookingDetailView_skeleton_with_logic'>Drop-off</span>
                <p data-api-unique-id='customerbookingdetailview-skeleton-with-logic-re06126d479263691-s587560864' data-api-unique-page-name='src/frontend/components/CustomerBookingDetailView_skeleton_with_logic'>{data.dropoff_location_name}</p>
                <time data-api-unique-id='customerbookingdetailview-skeleton-with-logic-r413221d5eb52fe32-s587560864' data-api-unique-page-name='src/frontend/components/CustomerBookingDetailView_skeleton_with_logic'>{formattedDates.dropoffDate}</time>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Right Column: Financials & Commands */}
        <aside data-api-unique-id='customerbookingdetailview-skeleton-with-logic-r78f102cecc7efda4-s587560864' data-api-unique-page-name='src/frontend/components/CustomerBookingDetailView_skeleton_with_logic'>
          {/* Panel 3A: The Financial Readout */}
          <section data-api-unique-id='customerbookingdetailview-skeleton-with-logic-rc4d894dd20fe6454-s587560864' data-api-unique-page-name='src/frontend/components/CustomerBookingDetailView_skeleton_with_logic'>
            <h3 data-api-unique-id='customerbookingdetailview-skeleton-with-logic-r898a4240682ef146-s587560864' data-api-unique-page-name='src/frontend/components/CustomerBookingDetailView_skeleton_with_logic'>Payment Summary</h3>
            <dl data-api-unique-id='customerbookingdetailview-skeleton-with-logic-r9bee9f4609475c99-s587560864' data-api-unique-page-name='src/frontend/components/CustomerBookingDetailView_skeleton_with_logic'>
              <div data-api-unique-id='customerbookingdetailview-skeleton-with-logic-r53a6eb392d82b6d2-s587560864' data-api-unique-page-name='src/frontend/components/CustomerBookingDetailView_skeleton_with_logic'>
                <dt data-api-unique-id='customerbookingdetailview-skeleton-with-logic-r6cd5f9415c17d410-s587560864' data-api-unique-page-name='src/frontend/components/CustomerBookingDetailView_skeleton_with_logic'>{formattedDates.rateTypeLabel} Rate × {data.booking_total_days} Days</dt>
                <dd data-api-unique-id='customerbookingdetailview-skeleton-with-logic-r93c126dc5a4d8384-s587560864' data-api-unique-page-name='src/frontend/components/CustomerBookingDetailView_skeleton_with_logic'>€{data.booking_rate_amount.toFixed(2)}</dd>
              </div>
              <div data-api-unique-id='customerbookingdetailview-skeleton-with-logic-rc0c60f1aabbf2535-s587560864' data-api-unique-page-name='src/frontend/components/CustomerBookingDetailView_skeleton_with_logic'>
                <dt data-api-unique-id='customerbookingdetailview-skeleton-with-logic-rbe47bf4e902bfcee-s587560864' data-api-unique-page-name='src/frontend/components/CustomerBookingDetailView_skeleton_with_logic'>Mandatory Deposit</dt>
                <dd data-api-unique-id='customerbookingdetailview-skeleton-with-logic-r230d25fec5c2867c-s587560864' data-api-unique-page-name='src/frontend/components/CustomerBookingDetailView_skeleton_with_logic'>€{data.booking_deposit_amount.toFixed(2)}</dd>
              </div>
            </dl>
            <hr data-api-unique-id='customerbookingdetailview-skeleton-with-logic-r771b1c6b7529d0e8-s587560864' data-api-unique-page-name='src/frontend/components/CustomerBookingDetailView_skeleton_with_logic' />
            <div data-api-unique-id='customerbookingdetailview-skeleton-with-logic-r47c817102b06a3df-s587560864' data-api-unique-page-name='src/frontend/components/CustomerBookingDetailView_skeleton_with_logic'>
              <strong data-api-unique-id='customerbookingdetailview-skeleton-with-logic-r8ed3a70c582a92aa-s587560864' data-api-unique-page-name='src/frontend/components/CustomerBookingDetailView_skeleton_with_logic'>Total Rental Cost</strong>
              <span data-api-unique-id='customerbookingdetailview-skeleton-with-logic-r4ee8d0921bcb4417-s587560864' data-api-unique-page-name='src/frontend/components/CustomerBookingDetailView_skeleton_with_logic'>€{data.booking_total_price.toFixed(2)}</span>
            </div>

            {/* Driver Snapshot Block */}
            <div data-api-unique-id='customerbookingdetailview-skeleton-with-logic-r1ef3168f960756ae-s587560864' data-api-unique-page-name='src/frontend/components/CustomerBookingDetailView_skeleton_with_logic'>
              <h4 data-api-unique-id='customerbookingdetailview-skeleton-with-logic-r2144942d0904ccda-s587560864' data-api-unique-page-name='src/frontend/components/CustomerBookingDetailView_skeleton_with_logic'>Driver Information</h4>
              <ul data-api-unique-id='customerbookingdetailview-skeleton-with-logic-r16abe45014375d6d-s587560864' data-api-unique-page-name='src/frontend/components/CustomerBookingDetailView_skeleton_with_logic'>
                <li data-api-unique-id='customerbookingdetailview-skeleton-with-logic-ra680c37aacdf09b5-s587560864' data-api-unique-page-name='src/frontend/components/CustomerBookingDetailView_skeleton_with_logic'>{data.customer_name_snapshot}</li>
                <li data-api-unique-id='customerbookingdetailview-skeleton-with-logic-r8218827264f1460b-s587560864' data-api-unique-page-name='src/frontend/components/CustomerBookingDetailView_skeleton_with_logic'>{data.customer_email_snapshot}</li>
                {data.customer_phone_snapshot && <li data-api-unique-id='customerbookingdetailview-skeleton-with-logic-r35f21e348081b7c9-s587560864' data-api-unique-page-name='src/frontend/components/CustomerBookingDetailView_skeleton_with_logic'>{data.customer_phone_snapshot}</li>}
              </ul>
            </div>
          </section>

          {/* Panel 3B: Action Command Center */}
          <section data-api-unique-id='customerbookingdetailview-skeleton-with-logic-r4ff9df4860a61e49-s587560864' data-api-unique-page-name='src/frontend/components/CustomerBookingDetailView_skeleton_with_logic'>
            {canCancel ? <>
                <Button disabled={loading || isCancelling} onClick={() => setIsCancelDialogOpen(true)} variant="outline" size="lg" data-api-unique-id='customerbookingdetailview-skeleton-with-logic-r12f409a7a934ee9c-s587560864' data-api-unique-page-name='src/frontend/components/CustomerBookingDetailView_skeleton_with_logic'>
                  Cancel Booking
                </Button>
                
                <Dialog open={isCancelDialogOpen} onOpenChange={setIsCancelDialogOpen} data-api-unique-id='customerbookingdetailview-skeleton-with-logic-rd0e18349b09d97e0-s587560864' data-api-unique-page-name='src/frontend/components/CustomerBookingDetailView_skeleton_with_logic'>
                  <DialogContent data-api-unique-id='customerbookingdetailview-skeleton-with-logic-r872d9ff0e5e4d520-s587560864' data-api-unique-page-name='src/frontend/components/CustomerBookingDetailView_skeleton_with_logic'>
                    <DialogHeader data-api-unique-id='customerbookingdetailview-skeleton-with-logic-r336deac9aeb77fa3-s587560864' data-api-unique-page-name='src/frontend/components/CustomerBookingDetailView_skeleton_with_logic'>
                      <DialogTitle data-api-unique-id='customerbookingdetailview-skeleton-with-logic-re62f5c6b130f6401-s587560864' data-api-unique-page-name='src/frontend/components/CustomerBookingDetailView_skeleton_with_logic'>Confirm Cancellation</DialogTitle>
                      <DialogDescription data-api-unique-id='customerbookingdetailview-skeleton-with-logic-r4b046a6d68e52fc0-s587560864' data-api-unique-page-name='src/frontend/components/CustomerBookingDetailView_skeleton_with_logic'>
                        Are you sure you want to cancel this booking? This action cannot be undone.
                      </DialogDescription>
                    </DialogHeader>
                    <DialogFooter data-api-unique-id='customerbookingdetailview-skeleton-with-logic-re2fb56fc9fce69f0-s587560864' data-api-unique-page-name='src/frontend/components/CustomerBookingDetailView_skeleton_with_logic'>
                      <Button variant="ghost" onClick={() => setIsCancelDialogOpen(false)} disabled={isCancelling} data-api-unique-id='customerbookingdetailview-skeleton-with-logic-r12d3afcae5ac104a-s587560864' data-api-unique-page-name='src/frontend/components/CustomerBookingDetailView_skeleton_with_logic'>
                        Keep Booking
                      </Button>
                      <Button variant="destructive" onClick={handleConfirmCancel} disabled={isCancelling} data-api-unique-id='customerbookingdetailview-skeleton-with-logic-rf5505b556cfca6c2-s587560864' data-api-unique-page-name='src/frontend/components/CustomerBookingDetailView_skeleton_with_logic'>
                        Confirm Cancellation
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </> : <div data-api-unique-id='customerbookingdetailview-skeleton-with-logic-r3a0f05b5ea8dcbd2-s587560864' data-api-unique-page-name='src/frontend/components/CustomerBookingDetailView_skeleton_with_logic'>
                <span data-api-unique-id='customerbookingdetailview-skeleton-with-logic-r4b45c5af3e2d497d-s587560864' data-api-unique-page-name='src/frontend/components/CustomerBookingDetailView_skeleton_with_logic'>
                  {data.booking_status === 'CANCELLED' ? 'This booking has been cancelled' : 'Booking is currently active and locked from modification'}
                </span>
              </div>}
          </section>
        </aside>
      </div>
    </article>;
}