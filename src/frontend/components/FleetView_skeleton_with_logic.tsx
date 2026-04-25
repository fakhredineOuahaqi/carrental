'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Fleet, FleetDetail } from '@/frontend/route-params';
import type { TransmissionType, FuelType, FleetFilterOptions, FleetCarItem } from '@/frontend/actions/Fleet';
import { getFleetPageFilters, getFleetCars } from '@/frontend/actions/Fleet';
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination";

// ===== 枚举映射 =====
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
const PAGE_SIZE = 9;
type FormFields = {
  categoryId: string;
  pickupLocationId: string;
  dropoffLocationId: string;
  pickupDate: string;
  returnDate: string;
  transmission: string;
  fuelType: string;
  seats: string;
  minPrice: string;
  maxPrice: string;
};
export default function FleetPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlParams = Fleet.getParams(searchParams);

  // 分解基础依赖，确保 hook 依赖安全
  const {
    categoryId,
    pickupLocationId,
    dropoffLocationId,
    pickupDate,
    returnDate,
    transmission,
    fuelType,
    seats,
    minPrice,
    maxPrice
  } = urlParams;

  // ===== State =====
  const [filterOptions, setFilterOptions] = useState<FleetFilterOptions | null>(null);
  const [loadingFilters, setLoadingFilters] = useState<boolean>(true);
  const [carsList, setCarsList] = useState<FleetCarItem[]>([]);
  const [totalCars, setTotalCars] = useState<number>(0);
  const [loadingCars, setLoadingCars] = useState<boolean>(true);
  const [page, setPage] = useState<number>(1);
  const [localForm, setLocalForm] = useState<FormFields>({
    categoryId: '',
    pickupLocationId: '',
    dropoffLocationId: '',
    pickupDate: '',
    returnDate: '',
    transmission: '',
    fuelType: '',
    seats: '',
    minPrice: '',
    maxPrice: ''
  });

  // ===== Handlers =====
  const handleFormFieldChange = useCallback(<K extends keyof FormFields,>(field: K, value: FormFields[K]) => {
    setLocalForm(prev => ({
      ...prev,
      [field]: value
    }));
  }, []);
  const handleUpdateSearch = useCallback(() => {
    Fleet.navigateWithFilters(router, localForm);
  }, [router, localForm]);
  const handleCategoryTabChange = useCallback((newCategoryId: string) => {
    const nextForm = {
      ...localForm,
      categoryId: newCategoryId === 'all' ? '' : newCategoryId
    };
    setLocalForm(nextForm);
    Fleet.navigateWithFilters(router, nextForm);
  }, [router, localForm]);
  const handleClearFilters = useCallback(() => {
    setPage(1);
    Fleet.navigateToDefault(router);
  }, [router]);
  const handlePageChange = useCallback((newPage: number) => {
    setPage(newPage);
  }, []);
  const handleBookNow = useCallback((carSlug: string) => {
    FleetDetail.navigateWithBookingContext(router, {
      carSlug,
      pickupLocationId: localForm.pickupLocationId,
      dropoffLocationId: localForm.dropoffLocationId,
      pickupDate: localForm.pickupDate,
      returnDate: localForm.returnDate
    });
  }, [router, localForm]);
  const handleViewDetails = useCallback((carSlug: string) => {
    FleetDetail.navigateWithCarSlug(router, {
      carSlug
    });
  }, [router]);

  // ===== Effects =====
  useEffect(() => {
    let mounted = true;
    getFleetPageFilters().then(data => {
      if (mounted) {
        setFilterOptions(data.filters);
        setLoadingFilters(false);
      }
    }).catch(err => {
      if (mounted) {
        toast.error(err.message);
        setLoadingFilters(false);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);
  useEffect(() => {
    setLocalForm({
      categoryId,
      pickupLocationId,
      dropoffLocationId,
      pickupDate,
      returnDate,
      transmission,
      fuelType,
      seats,
      minPrice,
      maxPrice
    });
    setPage(1);
  }, [categoryId, pickupLocationId, dropoffLocationId, pickupDate, returnDate, transmission, fuelType, seats, minPrice, maxPrice]);
  useEffect(() => {
    let mounted = true;
    setLoadingCars(true);
    getFleetCars({
      categoryId: categoryId || undefined,
      pickupDate: pickupDate || undefined,
      returnDate: returnDate || undefined,
      transmission: (transmission || undefined) as TransmissionType | undefined,
      fuelType: (fuelType || undefined) as FuelType | undefined,
      seats: seats ? parseInt(seats, 10) : undefined,
      minPrice: minPrice ? parseFloat(minPrice) : undefined,
      maxPrice: maxPrice ? parseFloat(maxPrice) : undefined,
      page,
      page_size: PAGE_SIZE
    }).then(data => {
      if (mounted) {
        setCarsList(data.list);
        setTotalCars(data.total);
        setLoadingCars(false);
      }
    }).catch(err => {
      if (mounted) {
        toast.error(err.message);
        setLoadingCars(false);
      }
    });
    return () => {
      mounted = false;
    };
  }, [categoryId, pickupDate, returnDate, transmission, fuelType, seats, minPrice, maxPrice, page]);

  // ===== Derived Data =====
  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (transmission) count++;
    if (fuelType) count++;
    if (seats) count++;
    if (minPrice) count++;
    if (maxPrice) count++;
    return count;
  }, [transmission, fuelType, seats, minPrice, maxPrice]);
  const totalPages = Math.ceil(totalCars / PAGE_SIZE) || 1;

  // ===== Render =====
  return <main data-api-unique-id='fleetview-skeleton-with-logic-r30b94244ec9de8b4-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>
      {/* Hero Section */}
      <section data-api-unique-id='fleetview-skeleton-with-logic-r1fdf59de3647e990-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>
        <nav data-api-unique-id='fleetview-skeleton-with-logic-rc9922cffcbc3f5a8-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>
          <span data-api-unique-id='fleetview-skeleton-with-logic-r743075b1a0cf9ed6-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>Home / Our Fleet</span>
        </nav>
        <h1 data-api-unique-id='fleetview-skeleton-with-logic-r94cd8ab7709ee0ab-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>The Moroccan Collection</h1>
        <p data-api-unique-id='fleetview-skeleton-with-logic-r825e1e99abbe0e72-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>Command the landscape in absolute luxury. Select your vehicle for the ultimate driving experience.</p>
      </section>

      {/* Filter Console */}
      <section data-api-unique-id='fleetview-skeleton-with-logic-rec5a4deac8bac1e0-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>
        <div data-api-unique-id='fleetview-skeleton-with-logic-r6c9f6b8afc7678e2-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>
          {loadingFilters ? <p data-api-unique-id='fleetview-skeleton-with-logic-r6ddd678d71405192-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>Loading filters...</p> : <>
              {/* Upper Tier: Booking Context */}
              <div data-api-unique-id='fleetview-skeleton-with-logic-r3f3b0a16ada2cd41-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>
                <div data-api-unique-id='fleetview-skeleton-with-logic-r6d51090afe57609f-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>
                  <label data-api-unique-id='fleetview-skeleton-with-logic-r106e334c07f656f1-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>Pickup Location</label>
                  <Select value={localForm.pickupLocationId} onValueChange={val => handleFormFieldChange('pickupLocationId', val)} data-api-unique-id='fleetview-skeleton-with-logic-r3f68db6a13117494-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>
                    <SelectTrigger data-api-unique-id='fleetview-skeleton-with-logic-r7d63d818a277373d-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>
                      <SelectValue placeholder="Select Pickup Location" data-api-unique-id='fleetview-skeleton-with-logic-r8e1719df0684e921-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic' />
                    </SelectTrigger>
                    <SelectContent data-api-unique-id='fleetview-skeleton-with-logic-rb065310440afca20-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>
                      {filterOptions?.locations.map(loc => <SelectItem key={loc.location_id} value={loc.location_id} data-api-unique-id='fleetview-skeleton-with-logic-r4ee43daa5a7cca23-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>
                          {loc.location_name}
                        </SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div data-api-unique-id='fleetview-skeleton-with-logic-r838abb5f9b699633-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>
                  <label data-api-unique-id='fleetview-skeleton-with-logic-r8a979fdeed6d92b3-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>Drop-off Location</label>
                  <Select value={localForm.dropoffLocationId} onValueChange={val => handleFormFieldChange('dropoffLocationId', val)} data-api-unique-id='fleetview-skeleton-with-logic-re95596aab31caed2-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>
                    <SelectTrigger data-api-unique-id='fleetview-skeleton-with-logic-re17b3575f73b90b8-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>
                      <SelectValue placeholder="Select Drop-off Location" data-api-unique-id='fleetview-skeleton-with-logic-ra7924fda9433dcfe-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic' />
                    </SelectTrigger>
                    <SelectContent data-api-unique-id='fleetview-skeleton-with-logic-r68b4d9f453334bf4-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>
                      {filterOptions?.locations.map(loc => <SelectItem key={loc.location_id} value={loc.location_id} data-api-unique-id='fleetview-skeleton-with-logic-r8a6f55ed65c92fab-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>
                          {loc.location_name}
                        </SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div data-api-unique-id='fleetview-skeleton-with-logic-r5d347a69ce358f1d-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>
                  <label data-api-unique-id='fleetview-skeleton-with-logic-rafee5a5ba748703b-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>Rental Period</label>
                  <div data-api-unique-id='fleetview-skeleton-with-logic-r948e2cbc50d2b5a0-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>
                    <Input type="date" value={localForm.pickupDate} onChange={e => handleFormFieldChange('pickupDate', e.target.value)} placeholder="Pickup Date" data-api-unique-id='fleetview-skeleton-with-logic-reefbc335cf4f6c98-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic' />
                    <Input type="date" value={localForm.returnDate} onChange={e => handleFormFieldChange('returnDate', e.target.value)} placeholder="Return Date" data-api-unique-id='fleetview-skeleton-with-logic-ra42d05179947c6c8-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic' />
                  </div>
                </div>
                <div data-api-unique-id='fleetview-skeleton-with-logic-r841a0e547d984b8c-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>
                  <Button onClick={handleUpdateSearch} data-api-unique-id='fleetview-skeleton-with-logic-rb6a5c28f461e5dc6-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>Update Search</Button>
                </div>
              </div>

              <hr data-api-unique-id='fleetview-skeleton-with-logic-r9c6f04f8f1e12d8f-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic' />

              {/* Lower Tier: Vehicle Specifications */}
              <div data-api-unique-id='fleetview-skeleton-with-logic-r5631839e05383622-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>
                <div data-api-unique-id='fleetview-skeleton-with-logic-r75b6ace23f73ff51-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>
                  <Tabs value={localForm.categoryId || 'all'} onValueChange={handleCategoryTabChange} data-api-unique-id='fleetview-skeleton-with-logic-r9afdb55ff19aca3c-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>
                    <TabsList data-api-unique-id='fleetview-skeleton-with-logic-r0e3a57080442e097-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>
                      <TabsTrigger value="all" data-api-unique-id='fleetview-skeleton-with-logic-rf99ceeb21766ccb1-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>All</TabsTrigger>
                      {filterOptions?.categories.map(cat => <TabsTrigger key={cat.category_id} value={cat.category_id} data-api-unique-id='fleetview-skeleton-with-logic-r5aed59483c2511b4-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>
                          {cat.category_name}
                        </TabsTrigger>)}
                    </TabsList>
                  </Tabs>
                </div>

                <div data-api-unique-id='fleetview-skeleton-with-logic-r8d5b1f1a8c21081b-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>
                  <div data-api-unique-id='fleetview-skeleton-with-logic-r878de90084d725a3-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>
                    <label data-api-unique-id='fleetview-skeleton-with-logic-r3f672e7e9cae743a-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>Min Price (€)</label>
                    <Input type="number" min={filterOptions?.priceRange.min} max={filterOptions?.priceRange.max} value={localForm.minPrice} onChange={e => handleFormFieldChange('minPrice', e.target.value)} data-api-unique-id='fleetview-skeleton-with-logic-rd1ca7a7bee3b8cac-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic' />
                  </div>
                  <div data-api-unique-id='fleetview-skeleton-with-logic-re6bdfbb7523fa404-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>
                    <label data-api-unique-id='fleetview-skeleton-with-logic-rea12bd5529f89c7f-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>Max Price (€)</label>
                    <Input type="number" min={filterOptions?.priceRange.min} max={filterOptions?.priceRange.max} value={localForm.maxPrice} onChange={e => handleFormFieldChange('maxPrice', e.target.value)} data-api-unique-id='fleetview-skeleton-with-logic-r0233d5748f057392-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic' />
                  </div>
                  <div data-api-unique-id='fleetview-skeleton-with-logic-r61617a7f7e1d6963-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>
                    <label data-api-unique-id='fleetview-skeleton-with-logic-r118e320c8f37f63c-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>Transmission</label>
                    <Select value={localForm.transmission} onValueChange={val => handleFormFieldChange('transmission', val)} data-api-unique-id='fleetview-skeleton-with-logic-r5e08829a1d4525bc-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>
                      <SelectTrigger data-api-unique-id='fleetview-skeleton-with-logic-rafc724af3e123b2a-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>
                        <SelectValue placeholder="Any" data-api-unique-id='fleetview-skeleton-with-logic-r3202f1bceda417cb-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic' />
                      </SelectTrigger>
                      <SelectContent data-api-unique-id='fleetview-skeleton-with-logic-re3ca5e5acadf0f38-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>
                        <SelectItem value="MANUAL" data-api-unique-id='fleetview-skeleton-with-logic-r0e82a87a4f12b00d-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>{TRANSMISSION_LABELS.MANUAL}</SelectItem>
                        <SelectItem value="AUTOMATIC" data-api-unique-id='fleetview-skeleton-with-logic-ra4c75f14b2489ece-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>{TRANSMISSION_LABELS.AUTOMATIC}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div data-api-unique-id='fleetview-skeleton-with-logic-r2ef76ac3d6763cd0-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>
                    <label data-api-unique-id='fleetview-skeleton-with-logic-r7eabe68ce0260a80-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>Fuel</label>
                    <Select value={localForm.fuelType} onValueChange={val => handleFormFieldChange('fuelType', val)} data-api-unique-id='fleetview-skeleton-with-logic-r41cfb73045b25c68-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>
                      <SelectTrigger data-api-unique-id='fleetview-skeleton-with-logic-rdf8f6f456dee0fdd-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>
                        <SelectValue placeholder="Any" data-api-unique-id='fleetview-skeleton-with-logic-r0c6a3dc29528bceb-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic' />
                      </SelectTrigger>
                      <SelectContent data-api-unique-id='fleetview-skeleton-with-logic-r23217cd0024f3940-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>
                        <SelectItem value="PETROL" data-api-unique-id='fleetview-skeleton-with-logic-re794820a2a4ba712-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>{FUEL_LABELS.PETROL}</SelectItem>
                        <SelectItem value="DIESEL" data-api-unique-id='fleetview-skeleton-with-logic-r274b2afcefba917a-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>{FUEL_LABELS.DIESEL}</SelectItem>
                        <SelectItem value="HYBRID" data-api-unique-id='fleetview-skeleton-with-logic-r96b0a1158fbae43b-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>{FUEL_LABELS.HYBRID}</SelectItem>
                        <SelectItem value="ELECTRIC" data-api-unique-id='fleetview-skeleton-with-logic-rcb3ace2d9186fc8d-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>{FUEL_LABELS.ELECTRIC}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div data-api-unique-id='fleetview-skeleton-with-logic-rd5773a5bbd7166c6-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>
                    <label data-api-unique-id='fleetview-skeleton-with-logic-rfe179b649df37848-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>Seats</label>
                    <Select value={localForm.seats} onValueChange={val => handleFormFieldChange('seats', val)} data-api-unique-id='fleetview-skeleton-with-logic-r16c2a1e2efa64d12-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>
                      <SelectTrigger data-api-unique-id='fleetview-skeleton-with-logic-r0e1e606b9a038e5d-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>
                        <SelectValue placeholder="Any" data-api-unique-id='fleetview-skeleton-with-logic-rc317b40a7a7c6db7-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic' />
                      </SelectTrigger>
                      <SelectContent data-api-unique-id='fleetview-skeleton-with-logic-r764ea303cb0b106f-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>
                        {filterOptions?.seatsOptions.map(seatCount => <SelectItem key={seatCount} value={seatCount.toString()} data-api-unique-id='fleetview-skeleton-with-logic-r994172b1b9481bdd-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>
                            {seatCount} Seats
                          </SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            </>}
        </div>
      </section>

      {/* Active Filters Bar */}
      <section data-api-unique-id='fleetview-skeleton-with-logic-r7f81b8697b19a2e2-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>
        <div data-api-unique-id='fleetview-skeleton-with-logic-racba41119b0a82cd-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>
          <span data-api-unique-id='fleetview-skeleton-with-logic-ree27e3a85dfd5284-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>Showing {totalCars} vehicles</span>
        </div>
        <div data-api-unique-id='fleetview-skeleton-with-logic-r217b67e56091bfb0-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>
          {activeFiltersCount > 0 && <span data-api-unique-id='fleetview-skeleton-with-logic-ra1aefcd09ba58525-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>{activeFiltersCount} active filters applied.</span>}
          <Button variant="link" onClick={handleClearFilters} data-api-unique-id='fleetview-skeleton-with-logic-ref0050dcfd353c54-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>Clear All Filters</Button>
        </div>
      </section>

      {/* Fleet Grid / Empty State */}
      <section data-api-unique-id='fleetview-skeleton-with-logic-rf2f6311138b16bef-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>
        {loadingCars ? <div data-api-unique-id='fleetview-skeleton-with-logic-r241f6e6777636527-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>Loading fleet inventory...</div> : carsList.length === 0 ? <div data-api-unique-id='fleetview-skeleton-with-logic-r5ca739492655e418-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>
            <div data-api-unique-id='fleetview-skeleton-with-logic-rc7770f8bebc70970-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>🚙</div>
            <h2 data-api-unique-id='fleetview-skeleton-with-logic-rcd3bccbc782ddc92-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>No vehicles currently match your exact criteria.</h2>
            <p data-api-unique-id='fleetview-skeleton-with-logic-rfa606b7bb5a25bff-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>Availability in key Moroccan locations changes rapidly. Try adjusting your dates or exploring different vehicle categories.</p>
            <Button onClick={handleClearFilters} data-api-unique-id='fleetview-skeleton-with-logic-r799a977bf78bcefc-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>Reset All Filters</Button>
          </div> : <div data-api-unique-id='fleetview-skeleton-with-logic-rc29a45824786101f-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>
            {carsList.map((car, index) => <Card key={car.car_id} data-api-unique-id='fleetview-skeleton-with-logic-r1d5e16b61ee104c7-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic' data-api-in-loop='1'>
                <CardHeader data-api-unique-id='fleetview-skeleton-with-logic-ra8a1d7c9cb7952d3-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic' data-api-in-loop='1'>
                  <div data-api-unique-id='fleetview-skeleton-with-logic-r074dab0e4777cbaf-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic' data-api-in-loop='1'>
                    <img src={car.car_primaryImageUrl} alt={car.car_modelName} data-api-unique-id='fleetview-skeleton-with-logic-re7c948d1e4563d37-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic' data-api-in-loop='1' />
                  </div>
                  <div data-api-unique-id='fleetview-skeleton-with-logic-r7df32ca64155274d-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`carsList-${index}-category_name`} data-api-map-var-name='car'>{car.category_name}</div>
                </CardHeader>
                <CardContent data-api-unique-id='fleetview-skeleton-with-logic-r139c02c10ef45242-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic' data-api-in-loop='1'>
                  <CardTitle data-api-unique-id='fleetview-skeleton-with-logic-r9cb7b2b1b176c699-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`carsList-${index}-car_modelName`} data-api-map-var-name='car'>{car.car_modelName}</CardTitle>
                  <p data-api-unique-id='fleetview-skeleton-with-logic-rebfc031a9d9a968c-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`carsList-${index}-car_year`} data-api-map-var-name='car'>{car.car_year} • {car.car_color || 'Standard'}</p>
                  <div data-api-unique-id='fleetview-skeleton-with-logic-r52ee0fc71bef7bed-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic' data-api-in-loop='1'>
                    <div data-api-unique-id='fleetview-skeleton-with-logic-recb2a73dcf77ecd9-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic' data-api-in-loop='1'>
                      <span data-api-unique-id='fleetview-skeleton-with-logic-r5c41f6f5f4e8871e-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic' data-api-in-loop='1'>⚙️</span>
                      <span data-api-unique-id='fleetview-skeleton-with-logic-r4c52dfdfcad20c48-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic' data-api-in-loop='1'>{TRANSMISSION_LABELS[car.car_transmission]}</span>
                    </div>
                    <div data-api-unique-id='fleetview-skeleton-with-logic-r0ffb8e6f4fdedd10-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic' data-api-in-loop='1'>
                      <span data-api-unique-id='fleetview-skeleton-with-logic-r259e7098e864aa13-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic' data-api-in-loop='1'>⛽</span>
                      <span data-api-unique-id='fleetview-skeleton-with-logic-r8df351da42fe1b47-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic' data-api-in-loop='1'>{FUEL_LABELS[car.car_fuelType]}</span>
                    </div>
                    <div data-api-unique-id='fleetview-skeleton-with-logic-rb50a6241b3c40921-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic' data-api-in-loop='1'>
                      <span data-api-unique-id='fleetview-skeleton-with-logic-rf7965c7d7a63bedf-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic' data-api-in-loop='1'>💺</span>
                      <span data-api-unique-id='fleetview-skeleton-with-logic-r81ed93b643c8417c-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`carsList-${index}-car_seats`} data-api-map-var-name='car'>{car.car_seats} Seats</span>
                    </div>
                    <div data-api-unique-id='fleetview-skeleton-with-logic-r6e28251acbe53c9a-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic' data-api-in-loop='1'>
                      <span data-api-unique-id='fleetview-skeleton-with-logic-re2098f3de5e1f69a-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic' data-api-in-loop='1'>🧳</span>
                      <span data-api-unique-id='fleetview-skeleton-with-logic-re7cc66edd7153cfd-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`carsList-${index}-car_luggage`} data-api-map-var-name='car'>{car.car_luggage} Bags</span>
                    </div>
                  </div>
                </CardContent>
                <CardFooter data-api-unique-id='fleetview-skeleton-with-logic-r0f71ab26e1b07163-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic' data-api-in-loop='1'>
                  <div data-api-unique-id='fleetview-skeleton-with-logic-r67367555709a902f-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic' data-api-in-loop='1'>
                    <span data-api-unique-id='fleetview-skeleton-with-logic-read5651fec61526a-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic' data-api-in-loop='1'>€{car.car_dailyRate.toFixed(2)}</span>
                    <span data-api-unique-id='fleetview-skeleton-with-logic-r892817af1dd43b7b-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic' data-api-in-loop='1'> / day</span>
                  </div>
                  <div data-api-unique-id='fleetview-skeleton-with-logic-rfdb4a38a91926da3-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic' data-api-in-loop='1'>
                    <Button variant="outline" onClick={() => handleViewDetails(car.car_slug)} data-api-unique-id='fleetview-skeleton-with-logic-rff4df2762be73905-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic' data-api-in-loop='1'>
                      View Details
                    </Button>
                    <Button onClick={() => handleBookNow(car.car_slug)} data-api-unique-id='fleetview-skeleton-with-logic-rdef286f3cf442b07-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic' data-api-in-loop='1'>
                      Book Now
                    </Button>
                  </div>
                </CardFooter>
              </Card>)}
          </div>}
      </section>

      {/* Pagination */}
      {!loadingCars && totalPages > 1 && <section data-api-unique-id='fleetview-skeleton-with-logic-rbd055b892d703724-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>
          <Pagination data-api-unique-id='fleetview-skeleton-with-logic-r3a0ae0e5dc1647b5-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>
            <PaginationContent data-api-unique-id='fleetview-skeleton-with-logic-rd605abfe3d010908-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>
              <PaginationItem data-api-unique-id='fleetview-skeleton-with-logic-r21268bdaec9c649e-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>
                <PaginationPrevious onClick={() => page > 1 && handlePageChange(page - 1)} className={page === 1 ? "pointer-events-none opacity-50" : "cursor-pointer"} data-api-unique-id='fleetview-skeleton-with-logic-r8cedde7ac85dd5c8-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic' />
              </PaginationItem>
              
              {Array.from({
            length: totalPages
          }).map((_, index) => <PaginationItem key={index} data-api-unique-id='fleetview-skeleton-with-logic-r446ca9770dbf709a-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic' data-api-in-loop='1'>
                  <PaginationLink isActive={page === index + 1} onClick={() => handlePageChange(index + 1)} data-api-unique-id='fleetview-skeleton-with-logic-r250e2bf42a865b4c-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic' data-api-in-loop='1'>
                    {index + 1}
                  </PaginationLink>
                </PaginationItem>)}

              <PaginationItem data-api-unique-id='fleetview-skeleton-with-logic-r3a06614629bfbd2d-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic'>
                <PaginationNext onClick={() => page < totalPages && handlePageChange(page + 1)} className={page === totalPages ? "pointer-events-none opacity-50" : "cursor-pointer"} data-api-unique-id='fleetview-skeleton-with-logic-r66d5f272c1d44564-s2942838118' data-api-unique-page-name='src/frontend/components/FleetView_skeleton_with_logic' />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </section>}
    </main>;
}