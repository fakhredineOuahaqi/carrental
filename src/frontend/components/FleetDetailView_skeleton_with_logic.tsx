'use client';

import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from 'sonner';
import { useUserSession } from '@/tools/FrontendSession';
import { FleetDetail, CustomerLogin, CustomerRegister, CustomerBookingDetail } from '@/frontend/route-params';
import type { CarDetailItem, RelatedCarItem, LocationOption, CarStatus, TransmissionType, FuelType, RateType, CalculateBookingPriceOutput } from '@/frontend/actions/FleetDetail';
import { getFleetDetail, getActiveLocations, calculateBookingPrice, submitBooking } from '@/frontend/actions/FleetDetail';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Skeleton } from '@/components/ui/skeleton';

// ===== 枚举映射 =====
const STATUS_LABELS: Record<CarStatus, string> = {
  AVAILABLE: 'Available',
  UNAVAILABLE: 'Unavailable',
  MAINTENANCE: 'Maintenance'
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
const RATE_TYPE_LABELS: Record<RateType, string> = {
  DAILY: 'Daily',
  WEEKLY: 'Weekly',
  MONTHLY: 'Monthly'
};

// ===== 页面入参 =====
const getParams = (() => {
  const cache = new WeakMap<URLSearchParams, {
    carSlug: string;
    pickupLocationId: string;
    dropoffLocationId: string;
    pickupDate: string;
    returnDate: string;
  }>();
  return (sp: URLSearchParams) => {
    if (cache.has(sp)) return cache.get(sp)!;
    const result = {
      carSlug: sp.get('carSlug') || '',
      pickupLocationId: sp.get('pickupLocationId') || '',
      dropoffLocationId: sp.get('dropoffLocationId') || '',
      pickupDate: sp.get('pickupDate') || '',
      returnDate: sp.get('returnDate') || ''
    };
    cache.set(sp, result);
    return result;
  };
})();

// ===== 结构体 =====
interface BookingForm {
  pickupLocationId: string;
  dropoffLocationId: string;
  pickupDate: string;
  returnDate: string;
}
export default function FleetDetailPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    carSlug,
    pickupLocationId,
    dropoffLocationId,
    pickupDate,
    returnDate
  } = getParams(searchParams);
  const session = useUserSession();

  // ===== State =====
  const [initLoading, setInitLoading] = useState(true);
  const [car, setCar] = useState<CarDetailItem | null>(null);
  const [relatedCars, setRelatedCars] = useState<RelatedCarItem[]>([]);
  const [locations, setLocations] = useState<LocationOption[]>([]);
  const [activeImageUrl, setActiveImageUrl] = useState<string>('');
  const [bookingForm, setBookingForm] = useState<BookingForm>({
    pickupLocationId: '',
    dropoffLocationId: '',
    pickupDate: '',
    returnDate: ''
  });
  const [priceEst, setPriceEst] = useState<CalculateBookingPriceOutput | null>(null);
  const [calculatingPrice, setCalculatingPrice] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const isComposingRef = useRef(false);

  // ===== Effects =====
  useEffect(() => {
    if (!carSlug) {
      setInitLoading(false);
      return;
    }
    const loadData = async () => {
      try {
        setInitLoading(true);
        const [detailRes, locationsRes] = await Promise.all([getFleetDetail({
          car_slug: carSlug
        }), getActiveLocations()]);
        setCar(detailRes.car);
        setRelatedCars(detailRes.related_cars);
        setActiveImageUrl(detailRes.car.primary_image_url);
        setLocations(locationsRes.locations);

        // 尝试恢复本地暂存或使用路由参数
        const pendingDraftJson = localStorage.getItem('pendingBooking');
        let parsedDraft: BookingForm | null = null;
        if (pendingDraftJson) {
          try {
            parsedDraft = JSON.parse(pendingDraftJson);
          } catch (e) {
            // ignore
          }
        }
        if (session.token && parsedDraft && parsedDraft.pickupLocationId) {
          setBookingForm(parsedDraft);
          localStorage.removeItem('pendingBooking'); // 读取后清理
          toast.info('Restored your pending booking details.');
        } else {
          setBookingForm({
            pickupLocationId: pickupLocationId,
            dropoffLocationId: dropoffLocationId || pickupLocationId,
            // 默认同地还车
            pickupDate: pickupDate,
            returnDate: returnDate
          });
        }
      } catch (err: any) {
        toast.error(err.message || 'Failed to load fleet details.');
      } finally {
        setInitLoading(false);
      }
    };
    loadData();
  }, [carSlug, pickupLocationId, dropoffLocationId, pickupDate, returnDate, session.token]);

  // 计算价格 Effect
  const formPickupDate = bookingForm.pickupDate;
  const formReturnDate = bookingForm.returnDate;
  const carId = car?.car_id;
  useEffect(() => {
    if (!carId || !formPickupDate || !formReturnDate) {
      setPriceEst(null);
      return;
    }
    const calcPrice = async () => {
      try {
        setCalculatingPrice(true);
        // 转为 ISO 保证后端解析正确
        const pDate = new Date(formPickupDate);
        const rDate = new Date(formReturnDate);
        if (isNaN(pDate.getTime()) || isNaN(rDate.getTime()) || rDate.getTime() <= pDate.getTime()) {
          setPriceEst(null);
          return;
        }
        const res = await calculateBookingPrice({
          car_id: carId,
          pickup_date: pDate.toISOString(),
          return_date: rDate.toISOString()
        });
        setPriceEst(res);
      } catch (err: any) {
        setPriceEst(null);
        // 不 toast 错误，避免用户还在输入时弹出报错
      } finally {
        setCalculatingPrice(false);
      }
    };
    calcPrice();
  }, [carId, formPickupDate, formReturnDate]);

  // ===== Handlers =====
  const handleFormChange = useCallback(<K extends keyof BookingForm,>(field: K, value: BookingForm[K]) => {
    setBookingForm(prev => ({
      ...prev,
      [field]: value
    }));
  }, []);
  const handleInputCompositionStart = useCallback(() => {
    isComposingRef.current = true;
  }, []);
  const handleInputCompositionEnd = useCallback(<K extends keyof BookingForm,>(field: K, e: React.CompositionEvent<HTMLInputElement>) => {
    isComposingRef.current = false;
    handleFormChange(field, e.currentTarget.value as BookingForm[K]);
  }, [handleFormChange]);
  const handleInputChange = useCallback(<K extends keyof BookingForm,>(field: K, e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value as BookingForm[K];
    if (!isComposingRef.current) {
      handleFormChange(field, val);
    }
  }, [handleFormChange]);
  const submitBookingForm = useCallback(async () => {
    if (!car) return;
    if (!bookingForm.pickupLocationId || !bookingForm.dropoffLocationId || !bookingForm.pickupDate || !bookingForm.returnDate) {
      toast.error('Please fill in all booking fields.');
      return;
    }

    // GUEST 暂存并去登录
    if (!session.token) {
      localStorage.setItem('pendingBooking', JSON.stringify(bookingForm));
      toast.info('Please log in to continue your booking.');
      // 获取当前完整路径作为重定向参数
      const redirectPath = `${window.location.pathname}${window.location.search}`;
      CustomerLogin.navigateWithRedirect(router, {
        redirect: redirectPath
      });
      return;
    }
    try {
      setSubmitting(true);
      const pDateISO = new Date(bookingForm.pickupDate).toISOString();
      const rDateISO = new Date(bookingForm.returnDate).toISOString();
      const res = await submitBooking({
        car_id: car.car_id,
        pickup_location_id: bookingForm.pickupLocationId,
        dropoff_location_id: bookingForm.dropoffLocationId,
        pickup_date: pDateISO,
        return_date: rDateISO
      });
      toast.success('Booking successfully submitted!');
      CustomerBookingDetail.navigateWithBookingId(router, {
        bookingId: res.booking_id
      });
    } catch (err: any) {
      toast.error(err.message || 'Failed to submit booking.');
    } finally {
      setSubmitting(false);
    }
  }, [car, bookingForm, session.token, router]);

  // ===== Render =====
  if (initLoading) {
    return <main data-api-unique-id='fleetdetailview-skeleton-with-logic-r4082fd7655e1716f-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>
        <section data-api-unique-id='fleetdetailview-skeleton-with-logic-r4fa077ac617d7061-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>
          <Skeleton data-api-unique-id='fleetdetailview-skeleton-with-logic-r7d39319c5706a956-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic' />
          <Skeleton data-api-unique-id='fleetdetailview-skeleton-with-logic-r74099790a1283f30-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic' />
        </section>
      </main>;
  }
  if (!car) {
    return <main data-api-unique-id='fleetdetailview-skeleton-with-logic-rf60e0f0bdabc8a81-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>
        <section data-api-unique-id='fleetdetailview-skeleton-with-logic-reced61636027e007-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>
          <header data-api-unique-id='fleetdetailview-skeleton-with-logic-r068bdfbd6ee633c8-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>
            <h1 data-api-unique-id='fleetdetailview-skeleton-with-logic-rf63c3a1e80e75adb-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>Vehicle Not Found</h1>
          </header>
          <p data-api-unique-id='fleetdetailview-skeleton-with-logic-rded4c279630e6a82-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>Please select a valid vehicle from our fleet.</p>
        </section>
      </main>;
  }
  const isAvailable = car.status === 'AVAILABLE';
  return <main data-api-unique-id='fleetdetailview-skeleton-with-logic-r4791e0301a267a70-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>
      {/* Section 1: Cinematic Gallery & Identity Layer */}
      <section data-api-unique-id='fleetdetailview-skeleton-with-logic-r1a7e435677a02256-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>
        <header data-api-unique-id='fleetdetailview-skeleton-with-logic-recf15a1907e999dc-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>
          <nav data-api-unique-id='fleetdetailview-skeleton-with-logic-rd7194c94c9b0f8c7-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>
            <span data-api-unique-id='fleetdetailview-skeleton-with-logic-r9f83e58cf6b743d3-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>Home</span> / <span data-api-unique-id='fleetdetailview-skeleton-with-logic-r98ce1d505b8c28ce-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>Fleet</span> / <span data-api-unique-id='fleetdetailview-skeleton-with-logic-r5cd96ccce974c4e6-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>{car.category_name}</span> / <span data-api-unique-id='fleetdetailview-skeleton-with-logic-r737d4ddadb3a96f5-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>{car.model_name}</span>
          </nav>
        </header>

        <figure data-api-unique-id='fleetdetailview-skeleton-with-logic-r5de1226d32e50e92-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>
          <img src={activeImageUrl || car.primary_image_url} alt={car.model_name} data-api-unique-id='fleetdetailview-skeleton-with-logic-r999165a1b6d56ecf-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic' />
        </figure>

        <nav data-api-unique-id='fleetdetailview-skeleton-with-logic-r62675d613ac69dd3-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>
          <ul data-api-unique-id='fleetdetailview-skeleton-with-logic-r2a0d6187ceb04c5d-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>
            <li onClick={() => setActiveImageUrl(car.primary_image_url)} data-api-unique-id='fleetdetailview-skeleton-with-logic-r5f3187bd2dc599a3-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>
              <img src={car.primary_image_url} alt="Primary" data-api-unique-id='fleetdetailview-skeleton-with-logic-r6d5e1474e611c5d8-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic' />
            </li>
            {car.gallery?.map(img => <li key={img.image_id} onClick={() => setActiveImageUrl(img.image_url)} data-api-unique-id='fleetdetailview-skeleton-with-logic-re0d81b0ce07eeff4-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>
                <img src={img.image_url} alt={img.alt_text || 'Gallery'} data-api-unique-id='fleetdetailview-skeleton-with-logic-r852273e9ef5486d2-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic' />
              </li>)}
          </ul>
        </nav>

        <article data-api-unique-id='fleetdetailview-skeleton-with-logic-r904bf24933a9ddf0-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>
          <span data-api-unique-id='fleetdetailview-skeleton-with-logic-r448675399810d6a2-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>{car.category_name}</span>
          <h1 data-api-unique-id='fleetdetailview-skeleton-with-logic-rce3da169e7d75c4f-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>{car.model_name}</h1>
          <p data-api-unique-id='fleetdetailview-skeleton-with-logic-r002f9e1202c5487f-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>{car.short_description}</p>
          <span data-api-unique-id='fleetdetailview-skeleton-with-logic-r80fe95c49054b091-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>{STATUS_LABELS[car.status]}</span>
        </article>
      </section>

      {/* Section 2: Core Details & Booking Interface */}
      <section data-api-unique-id='fleetdetailview-skeleton-with-logic-r8b67be61b22330e4-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>
        {/* Left Column: Vehicle Intelligence */}
        <div data-api-unique-id='fleetdetailview-skeleton-with-logic-r79191a239e2c563e-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>
          <ul data-api-unique-id='fleetdetailview-skeleton-with-logic-r6d26c80208a24d23-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>
            <li data-api-unique-id='fleetdetailview-skeleton-with-logic-rc01281c463fb4c26-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>Seats: {car.seats}</li>
            <li data-api-unique-id='fleetdetailview-skeleton-with-logic-ra90f1e214c6b5f77-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>Doors: {car.doors}</li>
            <li data-api-unique-id='fleetdetailview-skeleton-with-logic-rd3a8cb0e7a102a22-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>Transmission: {TRANSMISSION_LABELS[car.transmission]}</li>
            <li data-api-unique-id='fleetdetailview-skeleton-with-logic-rd359e94dabad35ae-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>Fuel: {FUEL_LABELS[car.fuel_type]}</li>
            <li data-api-unique-id='fleetdetailview-skeleton-with-logic-r777fc799ae46bb1f-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>Luggage: {car.luggage}</li>
          </ul>

          <article data-api-unique-id='fleetdetailview-skeleton-with-logic-r6d60d1abb3d00363-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>
            <h2 data-api-unique-id='fleetdetailview-skeleton-with-logic-r137b584253a430c2-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>Technical Specifications</h2>
            <dl data-api-unique-id='fleetdetailview-skeleton-with-logic-r33d6c22c3c3cfee5-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>
              <dt data-api-unique-id='fleetdetailview-skeleton-with-logic-re1a3859f69a6b5fe-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>Engine</dt>
              <dd data-api-unique-id='fleetdetailview-skeleton-with-logic-rab60c00f0f61d951-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>{car.engine || 'N/A'}</dd>
              <dt data-api-unique-id='fleetdetailview-skeleton-with-logic-r762729ef0c60a91f-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>Year</dt>
              <dd data-api-unique-id='fleetdetailview-skeleton-with-logic-r62e94a1fad954f08-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>{car.year || 'N/A'}</dd>
              <dt data-api-unique-id='fleetdetailview-skeleton-with-logic-rc72980d8a33f8bcc-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>Color</dt>
              <dd data-api-unique-id='fleetdetailview-skeleton-with-logic-r36d3ad8f54220338-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>{car.color || 'N/A'}</dd>
              <dt data-api-unique-id='fleetdetailview-skeleton-with-logic-ra862c1645ccf5287-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>Category</dt>
              <dd data-api-unique-id='fleetdetailview-skeleton-with-logic-r6846c36eb275d6cf-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>{car.category_name}</dd>
            </dl>
          </article>

          <article data-api-unique-id='fleetdetailview-skeleton-with-logic-r3f13e78fb185cc84-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>
            <h2 data-api-unique-id='fleetdetailview-skeleton-with-logic-reb281ccef0993eb7-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>Premium Configurations</h2>
            <ul data-api-unique-id='fleetdetailview-skeleton-with-logic-rd448f310ca406c30-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>
              {car.amenities?.items && car.amenities.items.length > 0 ? car.amenities.items.map((item, index) => <li key={index} data-api-unique-id='fleetdetailview-skeleton-with-logic-r930ecd9e3bfa7314-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`car.amenities.items-${index}-$item`} data-api-map-var-name='item'>{item}</li>) : <li data-api-unique-id='fleetdetailview-skeleton-with-logic-r7286c16e9c352b48-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>No premium configurations listed.</li>}
            </ul>
          </article>

          <article data-api-unique-id='fleetdetailview-skeleton-with-logic-rc4c0f18512b2b8e9-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>
            <h2 data-api-unique-id='fleetdetailview-skeleton-with-logic-r8670095c167a344a-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>Rental Conditions</h2>
            <ul data-api-unique-id='fleetdetailview-skeleton-with-logic-r40b203e4a5badaad-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>
              <li data-api-unique-id='fleetdetailview-skeleton-with-logic-r1ba8803eb49da2ac-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>Mileage Policy: {car.mileage_policy_text || 'Standard Policy'}</li>
              <li data-api-unique-id='fleetdetailview-skeleton-with-logic-rd043305bce0a5931-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>Fuel Policy: {car.fuel_policy_text || 'Standard Policy'}</li>
              <li data-api-unique-id='fleetdetailview-skeleton-with-logic-r7ba3c65fef7dddaf-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>Minimum Age: {car.minimum_age} years</li>
              <li data-api-unique-id='fleetdetailview-skeleton-with-logic-rc872b026e61ce868-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>Driver License Requirement: {car.driver_license_requirement || 'Valid Standard License'}</li>
              <li data-api-unique-id='fleetdetailview-skeleton-with-logic-r10fea771d77f7d5f-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>Insurance Note: {car.insurance_note || 'Standard Insurance Included'}</li>
            </ul>
          </article>

          {car.description && <article data-api-unique-id='fleetdetailview-skeleton-with-logic-r6983bbf6ceea8d8b-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>
              <p data-api-unique-id='fleetdetailview-skeleton-with-logic-r68d518f3e162b5f1-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>{car.description}</p>
            </article>}
        </div>

        {/* Right Column: Booking Command Center */}
        <aside data-api-unique-id='fleetdetailview-skeleton-with-logic-r6de0f99812978c15-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>
          <header data-api-unique-id='fleetdetailview-skeleton-with-logic-r6c611734a5b9c0ff-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>
            <Tabs defaultValue="DAILY" data-api-unique-id='fleetdetailview-skeleton-with-logic-r4e8ec340550ab4fd-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>
              <TabsList data-api-unique-id='fleetdetailview-skeleton-with-logic-r8b2788c0b40b84b5-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>
                <TabsTrigger value="DAILY" data-api-unique-id='fleetdetailview-skeleton-with-logic-r6d9228558ee82fc3-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>DAILY</TabsTrigger>
                <TabsTrigger value="WEEKLY" data-api-unique-id='fleetdetailview-skeleton-with-logic-r227a9ee3cd0ba3e5-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>WEEKLY</TabsTrigger>
                <TabsTrigger value="MONTHLY" data-api-unique-id='fleetdetailview-skeleton-with-logic-r03f6400c48b51768-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>MONTHLY</TabsTrigger>
              </TabsList>
              <TabsContent value="DAILY" data-api-unique-id='fleetdetailview-skeleton-with-logic-r9f1e978583ed5918-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>
                <span data-api-unique-id='fleetdetailview-skeleton-with-logic-r2a15b486aa87bb0a-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>€ {car.daily_rate} / Day</span>
              </TabsContent>
              <TabsContent value="WEEKLY" data-api-unique-id='fleetdetailview-skeleton-with-logic-rc0e1c913adfd169a-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>
                <span data-api-unique-id='fleetdetailview-skeleton-with-logic-r1392d785a81394af-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>€ {car.weekly_rate !== null ? car.weekly_rate : car.daily_rate * 7} / Week</span>
              </TabsContent>
              <TabsContent value="MONTHLY" data-api-unique-id='fleetdetailview-skeleton-with-logic-rf92e522be816f70b-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>
                <span data-api-unique-id='fleetdetailview-skeleton-with-logic-r5ce63765a4d3946e-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>€ {car.monthly_rate !== null ? car.monthly_rate : car.daily_rate * 30} / Month</span>
              </TabsContent>
            </Tabs>
            <p data-api-unique-id='fleetdetailview-skeleton-with-logic-r04b063f719de4a5c-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>Deposit requirement: € {car.deposit_amount}</p>
          </header>

          <form onSubmit={e => e.preventDefault()} data-api-unique-id='fleetdetailview-skeleton-with-logic-r2b5f1d7860a7bfc2-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>
            <fieldset data-api-unique-id='fleetdetailview-skeleton-with-logic-rdef08f260e4e987b-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>
              <label data-api-unique-id='fleetdetailview-skeleton-with-logic-rbbf71da82b1e3de7-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>Pickup Location</label>
              <Select value={bookingForm.pickupLocationId} onValueChange={v => handleFormChange('pickupLocationId', v)} data-api-unique-id='fleetdetailview-skeleton-with-logic-r2aadffc76893ba73-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>
                <SelectTrigger data-api-unique-id='fleetdetailview-skeleton-with-logic-rfd73063cae3c49c9-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>
                  <SelectValue placeholder="Select pickup location" data-api-unique-id='fleetdetailview-skeleton-with-logic-r6bff01accd33bff1-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic' />
                </SelectTrigger>
                <SelectContent data-api-unique-id='fleetdetailview-skeleton-with-logic-r4879db33b54eaca5-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>
                  {locations.map((loc, index) => <SelectItem key={loc.location_id} value={loc.location_id} data-api-unique-id='fleetdetailview-skeleton-with-logic-r26f38ef8ec601ee9-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`locations-${index}-name`} data-api-map-var-name='loc'>
                      {loc.name} {loc.is_airport && `(${loc.airport_code})`}
                    </SelectItem>)}
                </SelectContent>
              </Select>
            </fieldset>

            <fieldset data-api-unique-id='fleetdetailview-skeleton-with-logic-rbef398a479fed0aa-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>
              <label data-api-unique-id='fleetdetailview-skeleton-with-logic-r85ecd95e8e9ff550-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>Drop-off Location</label>
              <Select value={bookingForm.dropoffLocationId} onValueChange={v => handleFormChange('dropoffLocationId', v)} data-api-unique-id='fleetdetailview-skeleton-with-logic-r1f173512a400c686-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>
                <SelectTrigger data-api-unique-id='fleetdetailview-skeleton-with-logic-rb44557c826b2702c-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>
                  <SelectValue placeholder="Select drop-off location" data-api-unique-id='fleetdetailview-skeleton-with-logic-r9e2c3b43462bbb82-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic' />
                </SelectTrigger>
                <SelectContent data-api-unique-id='fleetdetailview-skeleton-with-logic-r407e96d03f93c686-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>
                  {locations.map((loc, index) => <SelectItem key={loc.location_id} value={loc.location_id} data-api-unique-id='fleetdetailview-skeleton-with-logic-r640cfac4d508e9c3-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`locations-${index}-name`} data-api-map-var-name='loc'>
                      {loc.name} {loc.is_airport && `(${loc.airport_code})`}
                    </SelectItem>)}
                </SelectContent>
              </Select>
            </fieldset>

            <fieldset data-api-unique-id='fleetdetailview-skeleton-with-logic-r1451266f877c49ca-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>
              <label data-api-unique-id='fleetdetailview-skeleton-with-logic-rf5224db00ca9793a-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>Pickup Date & Time</label>
              <Input type="datetime-local" value={bookingForm.pickupDate} onChange={e => handleInputChange('pickupDate', e)} onCompositionStart={handleInputCompositionStart} onCompositionEnd={(e: any) => handleInputCompositionEnd('pickupDate', e)} data-api-unique-id='fleetdetailview-skeleton-with-logic-r8b1fbe1ec8c45d6b-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic' />
            </fieldset>

            <fieldset data-api-unique-id='fleetdetailview-skeleton-with-logic-rde8ab6f45542cbbd-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>
              <label data-api-unique-id='fleetdetailview-skeleton-with-logic-rdcb8f36461e696fb-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>Return Date & Time</label>
              <Input type="datetime-local" value={bookingForm.returnDate} onChange={e => handleInputChange('returnDate', e)} onCompositionStart={handleInputCompositionStart} onCompositionEnd={(e: any) => handleInputCompositionEnd('returnDate', e)} data-api-unique-id='fleetdetailview-skeleton-with-logic-r7892558618af20c5-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic' />
            </fieldset>

            {calculatingPrice && <p data-api-unique-id='fleetdetailview-skeleton-with-logic-r2b969622b7d71ab3-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>Calculating estimated price...</p>}
            {!calculatingPrice && priceEst && <div data-api-unique-id='fleetdetailview-skeleton-with-logic-rc386d2cd63fe3340-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>
                <p data-api-unique-id='fleetdetailview-skeleton-with-logic-raf048d43560512f3-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>Base Rate ({RATE_TYPE_LABELS[priceEst.rate_type]}): € {priceEst.rate_amount}</p>
                <p data-api-unique-id='fleetdetailview-skeleton-with-logic-rbff5074981d128af-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>Total Days: {priceEst.total_days}</p>
                <h3 data-api-unique-id='fleetdetailview-skeleton-with-logic-rf1a329fa504dc4c2-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>Total Estimated Price: € {priceEst.total_price}</h3>
              </div>}

            <Button disabled={!isAvailable || submitting || !!bookingForm.pickupDate && !!bookingForm.returnDate && !priceEst} onClick={submitBookingForm} data-api-unique-id='fleetdetailview-skeleton-with-logic-r0b634cd3a77427c0-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>
              {!isAvailable ? 'CURRENTLY UNAVAILABLE' : submitting ? 'PROCESSING...' : 'RESERVE THIS VEHICLE'}
            </Button>
          </form>
        </aside>
      </section>

      {/* Section 3: Fleet Continuation (Related Vehicles) */}
      <section data-api-unique-id='fleetdetailview-skeleton-with-logic-r0a69f9ba6e70d52c-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>
        <header data-api-unique-id='fleetdetailview-skeleton-with-logic-re88af93c23bc95d3-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>
          <h2 data-api-unique-id='fleetdetailview-skeleton-with-logic-r3cd2b624b54ea04d-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>Explore Similar Vehicles</h2>
        </header>

        <ul data-api-unique-id='fleetdetailview-skeleton-with-logic-r39ae86cf06f02daa-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>
          {relatedCars.length > 0 ? relatedCars.map((rc, index) => <li key={rc.car_id} data-api-unique-id='fleetdetailview-skeleton-with-logic-r71fb3f57adfe5606-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic' data-api-in-loop='1'>
                <article data-api-unique-id='fleetdetailview-skeleton-with-logic-rc521edb0d750000c-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic' data-api-in-loop='1'>
                  <figure onClick={() => FleetDetail.navigateWithCarSlug(router, {
              carSlug: rc.car_slug
            })} data-api-unique-id='fleetdetailview-skeleton-with-logic-rf1b9788c70c678c2-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic' data-api-in-loop='1'>
                    <img src={rc.primary_image_url} alt={rc.model_name} data-api-unique-id='fleetdetailview-skeleton-with-logic-r618c44436b76358d-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic' data-api-in-loop='1' />
                  </figure>
                  <div data-api-unique-id='fleetdetailview-skeleton-with-logic-r139b9504ec699bbd-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic' data-api-in-loop='1'>
                    <span data-api-unique-id='fleetdetailview-skeleton-with-logic-rb8121a02d618fe74-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`relatedCars-${index}-category_name`} data-api-map-var-name='rc'>{rc.category_name}</span>
                    <h3 data-api-unique-id='fleetdetailview-skeleton-with-logic-r0b3506c582ac14b2-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`relatedCars-${index}-model_name`} data-api-map-var-name='rc'>{rc.model_name}</h3>
                    <ul data-api-unique-id='fleetdetailview-skeleton-with-logic-r902dcee83d424687-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic' data-api-in-loop='1'>
                      <li data-api-unique-id='fleetdetailview-skeleton-with-logic-rcdb32eb347e02cb2-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`relatedCars-${index}-seats`} data-api-map-var-name='rc'>Seats: {rc.seats}</li>
                      <li data-api-unique-id='fleetdetailview-skeleton-with-logic-rf5102a221db398a1-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic' data-api-in-loop='1'>Trans: {TRANSMISSION_LABELS[rc.transmission]}</li>
                      <li data-api-unique-id='fleetdetailview-skeleton-with-logic-r6dad41d5d4d54546-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic' data-api-in-loop='1'>Fuel: {FUEL_LABELS[rc.fuel_type]}</li>
                    </ul>
                    <p data-api-unique-id='fleetdetailview-skeleton-with-logic-r909352893aadf2ad-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`relatedCars-${index}-daily_rate`} data-api-map-var-name='rc'>€ {rc.daily_rate} / day</p>
                  </div>
                </article>
              </li>) : <li data-api-unique-id='fleetdetailview-skeleton-with-logic-r61f3dc8a27237630-s2283442580' data-api-unique-page-name='src/frontend/components/FleetDetailView_skeleton_with_logic'>No related vehicles found in this category.</li>}
        </ul>
      </section>
    </main>;
}