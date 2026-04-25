'use client';

import { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { Home, Fleet, FleetDetail, BlogDetail } from '@/frontend/route-params';
import { toast } from "sonner";
import { format } from "date-fns";
import type { TransmissionType, FuelType, ArticleCategory, TrustMetrics, LocationItem, ServiceItem, CarCategoryItem, FeaturedCarItem, TestimonialItem, BlogArticleItem } from '@/frontend/actions/Home';
import { getTrustMetrics, getLocations, getServices, getCarCategories, getFeaturedCars, getTestimonials, getBlogArticles } from '@/frontend/actions/Home';
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";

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
const ARTICLE_CATEGORY_LABELS: Record<ArticleCategory, string> = {
  DRIVING_GUIDE: 'Driving Guide',
  AIRPORT_RENTAL: 'Airport Rental',
  ROAD_TRIP: 'Road Trip',
  TRAVEL_TIPS: 'Travel Tips',
  BUSINESS_TRAVEL: 'Business Travel'
};
export default function HomePage() {
  const router = useRouter();

  // ===== State - Data =====
  const [loading, setLoading] = useState(true);
  const [metrics, setMetrics] = useState<TrustMetrics | null>(null);
  const [locations, setLocations] = useState<LocationItem[]>([]);
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [categories, setCategories] = useState<CarCategoryItem[]>([]);
  const [cars, setCars] = useState<FeaturedCarItem[]>([]);
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>([]);
  const [articles, setArticles] = useState<BlogArticleItem[]>([]);

  // ===== State - Booking Form =====
  const [isOneWay, setIsOneWay] = useState(false);
  const [pickupLocationId, setPickupLocationId] = useState<string>('');
  const [dropoffLocationId, setDropoffLocationId] = useState<string>('');
  const [pickupDate, setPickupDate] = useState<Date | undefined>(undefined);
  const [returnDate, setReturnDate] = useState<Date | undefined>(undefined);

  // ===== State - Fleet Filters =====
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('all');

  // ===== Effects =====
  useEffect(() => {
    const fetchAllData = async () => {
      try {
        const [metricsRes, locationsRes, servicesRes, categoriesRes, carsRes, testimonialsRes, articlesRes] = await Promise.all([getTrustMetrics(), getLocations(), getServices(), getCarCategories(), getFeaturedCars(), getTestimonials(), getBlogArticles()]);
        setMetrics(metricsRes.metrics);
        setLocations(locationsRes.locations);
        setServices(servicesRes.services);
        setCategories(categoriesRes.categories);
        setCars(carsRes.cars);
        setTestimonials(testimonialsRes.testimonials);
        setArticles(articlesRes.articles);
      } catch (error) {
        toast.error("Failed to load page data. Please refresh.");
      } finally {
        setLoading(false);
      }
    };
    fetchAllData();
  }, []);
  useEffect(() => {
    if (!isOneWay) {
      setDropoffLocationId(pickupLocationId);
    }
  }, [isOneWay, pickupLocationId]);

  // ===== Computed =====
  const filteredCars = useMemo(() => {
    if (selectedCategoryId === 'all') return cars;
    return cars.filter(car => car.car_categoryId === selectedCategoryId);
  }, [cars, selectedCategoryId]);

  // ===== Handlers =====
  const handleSearchSubmit = () => {
    if (!pickupLocationId) {
      toast.error("Please select a pickup location.");
      return;
    }
    if (isOneWay && !dropoffLocationId) {
      toast.error("Please select a dropoff location.");
      return;
    }
    if (!pickupDate) {
      toast.error("Please select a pickup date.");
      return;
    }
    if (!returnDate) {
      toast.error("Please select a return date.");
      return;
    }
    if (returnDate <= pickupDate) {
      toast.error("Return date must be after the pickup date.");
      return;
    }
    const finalDropoffId = isOneWay ? dropoffLocationId : pickupLocationId;

    // Convert to YYYY-MM-DD to avoid timezone offset issues in URL params
    const formattedPickup = format(pickupDate, 'yyyy-MM-dd');
    const formattedReturn = format(returnDate, 'yyyy-MM-dd');
    Fleet.navigateWithFilters(router, {
      categoryId: '',
      pickupLocationId: pickupLocationId,
      dropoffLocationId: finalDropoffId,
      pickupDate: formattedPickup,
      returnDate: formattedReturn,
      transmission: '',
      fuelType: '',
      seats: '',
      minPrice: '',
      maxPrice: ''
    });
  };
  const handleExploreFleet = () => {
    Fleet.navigateToDefault(router);
  };

  // ===== Render =====
  if (loading) {
    return <div data-api-unique-id='homeview-skeleton-with-logic-raa00acbc6c0b280c-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
        <p data-api-unique-id='homeview-skeleton-with-logic-re453725155e02972-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>Loading premium experience...</p>
      </div>;
  }
  return <main data-api-unique-id='homeview-skeleton-with-logic-rcb9265893cbd14dc-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
      {/* Section 1: Cinematic Hero & Dashboard Booking */}
      <section data-api-unique-id='homeview-skeleton-with-logic-rea34110ebd938454-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
        <div data-api-unique-id='homeview-skeleton-with-logic-r5564db8e7d6260f3-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
          <span data-api-unique-id='homeview-skeleton-with-logic-rffaa1b3f85721323-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>PREMIUM MOROCCAN RENTALS</span>
          <h1 data-api-unique-id='homeview-skeleton-with-logic-r3d0f1df118df32fe-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>Drive the Midnight Horizon.</h1>
          <p data-api-unique-id='homeview-skeleton-with-logic-ra90b364f8d103188-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>Experience Morocco in absolute luxury. Seamless airport pickups, elite fleet, and uncompromised cinematic journeys.</p>
          <div data-api-unique-id='homeview-skeleton-with-logic-r74c35188fc6f4d53-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
            <Button onClick={() => window.scrollTo({
            top: document.getElementById('booking-card')?.offsetTop,
            behavior: 'smooth'
          })} data-api-unique-id='homeview-skeleton-with-logic-r57149495ebff4d31-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
              Book a Rental
            </Button>
            <Button variant="outline" onClick={handleExploreFleet} data-api-unique-id='homeview-skeleton-with-logic-rf58a640e7b08675b-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
              Explore Fleet
            </Button>
          </div>
        </div>

        <div id="booking-card" data-api-unique-id='homeview-skeleton-with-logic-r184c065b2a32617f-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
          <header data-api-unique-id='homeview-skeleton-with-logic-rb8e704a8b7e549f0-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
            <Label data-api-unique-id='homeview-skeleton-with-logic-r4864e59b495f4356-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>One-way rental</Label>
            <Switch checked={isOneWay} onCheckedChange={setIsOneWay} data-api-unique-id='homeview-skeleton-with-logic-rbe2edd310c02b40f-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic' />
          </header>
          
          <div data-api-unique-id='homeview-skeleton-with-logic-r0478f617aad1a533-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
            <div data-api-unique-id='homeview-skeleton-with-logic-rf189e382782d3811-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
              <Label data-api-unique-id='homeview-skeleton-with-logic-r9bb0befd360cc4de-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>Pickup Location</Label>
              <Select value={pickupLocationId} onValueChange={setPickupLocationId} data-api-unique-id='homeview-skeleton-with-logic-r2fce402263ab2b9c-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
                <SelectTrigger data-api-unique-id='homeview-skeleton-with-logic-r924063aebc673e5c-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
                  <SelectValue placeholder="Select Pickup Location" data-api-unique-id='homeview-skeleton-with-logic-rb3916051efdbe19f-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic' />
                </SelectTrigger>
                <SelectContent data-api-unique-id='homeview-skeleton-with-logic-r7735cfe45019b613-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
                  {locations.map((loc, index) => <SelectItem key={loc.location_id} value={loc.location_id} data-api-unique-id='homeview-skeleton-with-logic-r50efeaa542448209-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`locations-${index}-location_name`} data-api-map-var-name='loc'>
                      {loc.location_name} {loc.location_isAirport ? '✈️' : ''}
                    </SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            {isOneWay && <div data-api-unique-id='homeview-skeleton-with-logic-r1a661a72cf563f72-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
                <Label data-api-unique-id='homeview-skeleton-with-logic-rbe715a8be73df2ba-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>Dropoff Location</Label>
                <Select value={dropoffLocationId} onValueChange={setDropoffLocationId} data-api-unique-id='homeview-skeleton-with-logic-ra2ee53a2318cd7d6-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
                  <SelectTrigger data-api-unique-id='homeview-skeleton-with-logic-rc7308fc4696a3341-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
                    <SelectValue placeholder="Select Dropoff Location" data-api-unique-id='homeview-skeleton-with-logic-rbbc6628d6e50b682-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic' />
                  </SelectTrigger>
                  <SelectContent data-api-unique-id='homeview-skeleton-with-logic-r1d72ae0e07ad9768-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
                    {locations.map((loc, index) => <SelectItem key={loc.location_id} value={loc.location_id} data-api-unique-id='homeview-skeleton-with-logic-r9f7d3bdaf79f2ecb-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`locations-${index}-location_name`} data-api-map-var-name='loc'>
                        {loc.location_name} {loc.location_isAirport ? '✈️' : ''}
                      </SelectItem>)}
                  </SelectContent>
                </Select>
              </div>}

            <div data-api-unique-id='homeview-skeleton-with-logic-ra5562d6ce5211c30-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
              <Label data-api-unique-id='homeview-skeleton-with-logic-r60bdf2b665798168-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>Pickup Date</Label>
              <Popover data-api-unique-id='homeview-skeleton-with-logic-r9a9a2293b7bab5b4-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
                <PopoverTrigger asChild data-api-unique-id='homeview-skeleton-with-logic-r34b7860cf5ede1ed-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
                  <Button variant="outline" data-api-unique-id='homeview-skeleton-with-logic-rb6d6956a8124e728-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
                    {pickupDate ? format(pickupDate, 'PPP') : <span data-api-unique-id='homeview-skeleton-with-logic-r1f5ecba61c197933-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>Pick a date</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent data-api-unique-id='homeview-skeleton-with-logic-r00376aedc9986235-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
                  <Calendar mode="single" selected={pickupDate} onSelect={setPickupDate} disabled={date => date < new Date()} data-api-unique-id='homeview-skeleton-with-logic-rfb2628fb9a2856e1-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic' />
                </PopoverContent>
              </Popover>
            </div>

            <div data-api-unique-id='homeview-skeleton-with-logic-r70f70a7e9fb3bf7f-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
              <Label data-api-unique-id='homeview-skeleton-with-logic-r14963f074ab8ac22-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>Return Date</Label>
              <Popover data-api-unique-id='homeview-skeleton-with-logic-r006caf3df6722ae5-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
                <PopoverTrigger asChild data-api-unique-id='homeview-skeleton-with-logic-r1ce9fcbb16d9d366-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
                  <Button variant="outline" data-api-unique-id='homeview-skeleton-with-logic-r66048c7d4777e893-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
                    {returnDate ? format(returnDate, 'PPP') : <span data-api-unique-id='homeview-skeleton-with-logic-r7e5cdc0e9be89ae0-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>Pick a date</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent data-api-unique-id='homeview-skeleton-with-logic-rf58d2603f8a6b1c4-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
                  <Calendar mode="single" selected={returnDate} onSelect={setReturnDate} disabled={date => pickupDate ? date <= pickupDate : date < new Date()} data-api-unique-id='homeview-skeleton-with-logic-r6b8ee28b1c2f1f6e-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic' />
                </PopoverContent>
              </Popover>
            </div>

            <div data-api-unique-id='homeview-skeleton-with-logic-r9252a60b6c92b500-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
              <Button onClick={handleSearchSubmit} data-api-unique-id='homeview-skeleton-with-logic-rea111a66c33f3ceb-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>Search Vehicles</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Trust Metrics Strip */}
      <section data-api-unique-id='homeview-skeleton-with-logic-r553fe1778379d2e0-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
        <div data-api-unique-id='homeview-skeleton-with-logic-rba486226e1253bb9-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
          <div data-api-unique-id='homeview-skeleton-with-logic-re3eb80159f5beac9-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
            <span data-api-unique-id='homeview-skeleton-with-logic-rb4fa6a66e0380a1a-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>Icon</span>
            <strong data-api-unique-id='homeview-skeleton-with-logic-r336da0014fbf45ee-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>{metrics?.metrics_clients || 0}</strong>
            <p data-api-unique-id='homeview-skeleton-with-logic-r85a9abeb8612b1e6-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>Clients</p>
          </div>
          <div data-api-unique-id='homeview-skeleton-with-logic-r9b931fead83429d4-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
            <span data-api-unique-id='homeview-skeleton-with-logic-rf9ac221411de8af9-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>Icon</span>
            <strong data-api-unique-id='homeview-skeleton-with-logic-rdc81e6c1eb1d0612-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>{metrics?.metrics_cars || 0}</strong>
            <p data-api-unique-id='homeview-skeleton-with-logic-r7451e6f098a3a7d7-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>Premium Cars</p>
          </div>
          <div data-api-unique-id='homeview-skeleton-with-logic-r869fd41b8751566e-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
            <span data-api-unique-id='homeview-skeleton-with-logic-r9cdc2ffcd5263298-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>Icon</span>
            <strong data-api-unique-id='homeview-skeleton-with-logic-r2bf85d0d707811ad-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>{metrics?.metrics_locations || 0}</strong>
            <p data-api-unique-id='homeview-skeleton-with-logic-r7b688184cde58677-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>Pickup Points</p>
          </div>
          <div data-api-unique-id='homeview-skeleton-with-logic-r6f171ff0344baa3e-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
            <span data-api-unique-id='homeview-skeleton-with-logic-rffe1e142e5b4ef66-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>Icon</span>
            <strong data-api-unique-id='homeview-skeleton-with-logic-r6b35687281c809e0-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>24/7</strong>
            <p data-api-unique-id='homeview-skeleton-with-logic-r839d02c2d7bce88a-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>Elite Support</p>
          </div>
        </div>
      </section>

      {/* Section 3: The Moroccan Experience */}
      <section data-api-unique-id='homeview-skeleton-with-logic-r9e02eb12e2930be8-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
        <div data-api-unique-id='homeview-skeleton-with-logic-r41f54c1a2427eca2-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
          <figure data-api-unique-id='homeview-skeleton-with-logic-rcb6545ddfa523554-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
            <img src="placeholder-primary.jpg" alt="Moroccan Experience" data-api-unique-id='homeview-skeleton-with-logic-rb7249edad15baf58-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic' />
            <img src="placeholder-secondary.jpg" alt="Luxury Details" data-api-unique-id='homeview-skeleton-with-logic-raa76e49c093a8a6b-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic' />
          </figure>
        </div>
        <div data-api-unique-id='homeview-skeleton-with-logic-r1385aca6699322ef-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
          <span data-api-unique-id='homeview-skeleton-with-logic-r27301979d39a3020-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>ABOUT US</span>
          <h2 data-api-unique-id='homeview-skeleton-with-logic-ra071d6a78059065c-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>The Moroccan Experience</h2>
          <ul data-api-unique-id='homeview-skeleton-with-logic-r4734221c3cd7cebe-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
            <li data-api-unique-id='homeview-skeleton-with-logic-raf2ad5afac09fba8-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
              <span data-api-unique-id='homeview-skeleton-with-logic-r86b92a33d03254aa-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>Icon</span>
              <strong data-api-unique-id='homeview-skeleton-with-logic-r5f715b7157100196-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>Local Morocco Positioning</strong>
              <p data-api-unique-id='homeview-skeleton-with-logic-r66b5049d6bf9d59a-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>Deep expertise in navigating Moroccan landscapes.</p>
            </li>
            <li data-api-unique-id='homeview-skeleton-with-logic-r039fd0f0f2d346f6-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
              <span data-api-unique-id='homeview-skeleton-with-logic-r62ae8e99c9d09110-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>Icon</span>
              <strong data-api-unique-id='homeview-skeleton-with-logic-ra846c8c9a5400575-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>Premium Vehicle Care</strong>
              <p data-api-unique-id='homeview-skeleton-with-logic-rdc0e79bc7ae842f8-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>Impeccably maintained fleet for your safety.</p>
            </li>
            <li data-api-unique-id='homeview-skeleton-with-logic-r0cf65cc5831f20b9-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
              <span data-api-unique-id='homeview-skeleton-with-logic-rc507e6fedd455e19-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>Icon</span>
              <strong data-api-unique-id='homeview-skeleton-with-logic-rdc5ba5b7f700f51f-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>Flexible Pickup & Return</strong>
              <p data-api-unique-id='homeview-skeleton-with-logic-r2608e0d97c0c132d-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>Designed around your exclusive itinerary.</p>
            </li>
          </ul>
          <Button onClick={handleExploreFleet} data-api-unique-id='homeview-skeleton-with-logic-rb1ef6c172b2acbca-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>Discover More</Button>
        </div>
      </section>

      {/* Section 4: Elite Services Showcase */}
      <section data-api-unique-id='homeview-skeleton-with-logic-r4f7d4372be7c02e5-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
        <header data-api-unique-id='homeview-skeleton-with-logic-r86b966fdeeaeec9c-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
          <span data-api-unique-id='homeview-skeleton-with-logic-r4a3e9abe6fae5735-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>SERVICES</span>
          <h2 data-api-unique-id='homeview-skeleton-with-logic-r043033cdd37a45be-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>Elite Services Showcase</h2>
        </header>
        <div data-api-unique-id='homeview-skeleton-with-logic-rcecd4c093daea28e-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
          {services.length === 0 ? <p data-api-unique-id='homeview-skeleton-with-logic-r47d4fc0558f71d4e-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>No services available.</p> : services.map((svc, index) => <article key={svc.service_id} data-api-unique-id='homeview-skeleton-with-logic-r30d2f3617be5f7d1-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic' data-api-in-loop='1'>
                {svc.service_iconUrl && <img src={svc.service_iconUrl} alt="Service Icon" data-api-unique-id='homeview-skeleton-with-logic-r9831ed5803f415d5-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic' data-api-in-loop='1' />}
                <h3 data-api-unique-id='homeview-skeleton-with-logic-r0dae5a0fd0d65287-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`services-${index}-service_title`} data-api-map-var-name='svc'>{svc.service_title}</h3>
                <p data-api-unique-id='homeview-skeleton-with-logic-r1882f3c857a8b15a-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`services-${index}-service_description`} data-api-map-var-name='svc'>{svc.service_description}</p>
                {svc.service_benefits?.items && <ul data-api-unique-id='homeview-skeleton-with-logic-r04508abc4e822b6d-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic' data-api-in-loop='1'>
                    {svc.service_benefits.items.map((benefit, index1) => <li key={index1} data-api-unique-id='homeview-skeleton-with-logic-r4b64bf244b294dad-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`services-${index}-svc.service_benefits.items-${index1}-$item`} data-api-map-var-name='benefit'>{benefit}</li>)}
                  </ul>}
              </article>)}
        </div>
      </section>

      {/* Section 5: Featured Fleet */}
      <section data-api-unique-id='homeview-skeleton-with-logic-r66835dff37ce8e94-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
        <header data-api-unique-id='homeview-skeleton-with-logic-rfd829300ef7f76df-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
          <span data-api-unique-id='homeview-skeleton-with-logic-r6e2eb6103ac2c3cb-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>FLEET</span>
          <h2 data-api-unique-id='homeview-skeleton-with-logic-r2e57d2d2f0f654a3-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>Featured Fleet</h2>
        </header>
        <div data-api-unique-id='homeview-skeleton-with-logic-rc477606e1cca630d-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
          <Button variant={selectedCategoryId === 'all' ? 'default' : 'outline'} onClick={() => setSelectedCategoryId('all')} data-api-unique-id='homeview-skeleton-with-logic-r5e3649b1fcc815f5-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
            All Models
          </Button>
          {categories.map((cat, index) => <Button key={cat.category_id} variant={selectedCategoryId === cat.category_id ? 'default' : 'outline'} onClick={() => setSelectedCategoryId(cat.category_id)} data-api-unique-id='homeview-skeleton-with-logic-re9d5507a6250a4d5-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`categories-${index}-category_name`} data-api-map-var-name='cat'>
              {cat.category_name}
            </Button>)}
        </div>
        <div data-api-unique-id='homeview-skeleton-with-logic-rbdeb661a2c61f86e-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
          {filteredCars.length === 0 ? <p data-api-unique-id='homeview-skeleton-with-logic-r496ed92ef5cf1881-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>No vehicles found for this category.</p> : filteredCars.map((car, index) => <article key={car.car_id} data-api-unique-id='homeview-skeleton-with-logic-r04514339f63f3ea4-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic' data-api-in-loop='1'>
                <img src={car.car_primaryImageUrl} alt={car.car_modelName} data-api-unique-id='homeview-skeleton-with-logic-r7e897abbd3f5a7b6-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic' data-api-in-loop='1' />
                <div data-api-unique-id='homeview-skeleton-with-logic-r2e4be75c0992c091-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic' data-api-in-loop='1'>
                  <h3 data-api-unique-id='homeview-skeleton-with-logic-rde762e0d0a7468bb-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`filteredCars-${index}-car_modelName`} data-api-map-var-name='car'>{car.car_modelName}</h3>
                  <span data-api-unique-id='homeview-skeleton-with-logic-ra45d6a38e6fb96cf-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`filteredCars-${index}-category_name`} data-api-map-var-name='car'>{car.category_name}</span>
                </div>
                <div data-api-unique-id='homeview-skeleton-with-logic-r5f973ef43d21a2a1-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic' data-api-in-loop='1'>
                  <span data-api-unique-id='homeview-skeleton-with-logic-rce1bb736f4a4c739-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic' data-api-in-loop='1'>Icon {TRANSMISSION_LABELS[car.car_transmission]}</span>
                  <span data-api-unique-id='homeview-skeleton-with-logic-r61b0864445cb8aa1-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic' data-api-in-loop='1'>Icon {FUEL_LABELS[car.car_fuelType]}</span>
                  <span data-api-unique-id='homeview-skeleton-with-logic-rd5b67dc6d3311f14-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`filteredCars-${index}-car_seats`} data-api-map-var-name='car'>Icon {car.car_seats} Seats</span>
                </div>
                <div data-api-unique-id='homeview-skeleton-with-logic-r472a3abd9a026c98-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic' data-api-in-loop='1'>
                  <strong data-api-unique-id='homeview-skeleton-with-logic-r8465f8787a420f2b-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic' data-api-in-loop='1'>€{car.car_dailyRate.toFixed(2)} / day</strong>
                  <Button onClick={() => FleetDetail.navigateWithCarSlug(router, {
              carSlug: car.car_slug
            })} data-api-unique-id='homeview-skeleton-with-logic-rc55e835465f8c5d3-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic' data-api-in-loop='1'>
                    Reserve
                  </Button>
                </div>
              </article>)}
        </div>
      </section>

      {/* Section 6: How It Works */}
      <section data-api-unique-id='homeview-skeleton-with-logic-r35c56e938a43db77-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
        <header data-api-unique-id='homeview-skeleton-with-logic-reb01e21f38704f63-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
          <h2 data-api-unique-id='homeview-skeleton-with-logic-ra0cfd0bbb07cd3ae-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>How It Works</h2>
        </header>
        <div data-api-unique-id='homeview-skeleton-with-logic-r673051f51d04aa48-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
          <article data-api-unique-id='homeview-skeleton-with-logic-re0e2aaf839f38a51-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
            <span data-api-unique-id='homeview-skeleton-with-logic-rdadb473790441edd-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>01</span>
            <span data-api-unique-id='homeview-skeleton-with-logic-r9d21a353f47e2463-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>Icon</span>
            <h3 data-api-unique-id='homeview-skeleton-with-logic-r4ccc6f4682f5a088-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>Select Vehicle</h3>
            <p data-api-unique-id='homeview-skeleton-with-logic-rcc7e067d1a030d9b-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>Browse our premium fleet and find your perfect match.</p>
          </article>
          <article data-api-unique-id='homeview-skeleton-with-logic-rd8e6ed416a4ef979-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
            <span data-api-unique-id='homeview-skeleton-with-logic-rce58ab518afff6e2-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>02</span>
            <span data-api-unique-id='homeview-skeleton-with-logic-r1d668acfc88e624b-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>Icon</span>
            <h3 data-api-unique-id='homeview-skeleton-with-logic-rccdf4970cb3a6bb3-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>Book & Confirm</h3>
            <p data-api-unique-id='homeview-skeleton-with-logic-re10e0aaa38cdd95c-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>Reserve securely with instant confirmation and flexible dates.</p>
          </article>
          <article data-api-unique-id='homeview-skeleton-with-logic-r5c6e7a14f9f95dbc-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
            <span data-api-unique-id='homeview-skeleton-with-logic-r0d70e4df09b83367-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>03</span>
            <span data-api-unique-id='homeview-skeleton-with-logic-r4a06e1a7d4a88fce-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>Icon</span>
            <h3 data-api-unique-id='homeview-skeleton-with-logic-r94d0c4628ba02892-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>Drive Morocco</h3>
            <p data-api-unique-id='homeview-skeleton-with-logic-r2711d3ac1819fc5c-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>Pick up your keys and embark on your cinematic journey.</p>
          </article>
        </div>
      </section>

      {/* Section 7: Cinematic Experience Visual */}
      <section data-api-unique-id='homeview-skeleton-with-logic-r3789684de64b4a92-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
        <div data-api-unique-id='homeview-skeleton-with-logic-r2051cddc4e371aa8-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
          <button data-api-unique-id='homeview-skeleton-with-logic-r0f4d173beba056c4-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>Play Video</button>
          <h2 data-api-unique-id='homeview-skeleton-with-logic-rc97463f703093507-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>Uncompromised Cinematic Journeys</h2>
        </div>
      </section>

      {/* Section 8: Why Choose Us */}
      <section data-api-unique-id='homeview-skeleton-with-logic-r77cdb1ccde7019fa-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
        <div data-api-unique-id='homeview-skeleton-with-logic-r83560683a730620b-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
          <article data-api-unique-id='homeview-skeleton-with-logic-rfd4bd43f4bccd9b9-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
            <span data-api-unique-id='homeview-skeleton-with-logic-r094697b1ef78dd41-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>Icon</span>
            <h3 data-api-unique-id='homeview-skeleton-with-logic-r4d10c645a7b9e08e-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>Transparency</h3>
            <p data-api-unique-id='homeview-skeleton-with-logic-r8cc14f40f757e889-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>No hidden fees. Crystal clear pricing from the start.</p>
          </article>
          <article data-api-unique-id='homeview-skeleton-with-logic-r320e706109ee4f76-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
            <span data-api-unique-id='homeview-skeleton-with-logic-r94b8f4b650f70182-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>Icon</span>
            <h3 data-api-unique-id='homeview-skeleton-with-logic-r87ae2e9bea21d723-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>Coverage</h3>
            <p data-api-unique-id='homeview-skeleton-with-logic-r6c3e907b000898d3-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>Comprehensive protection plans for total peace of mind.</p>
          </article>
          <article data-api-unique-id='homeview-skeleton-with-logic-r0e10384734744923-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
            <span data-api-unique-id='homeview-skeleton-with-logic-rf7d908df1906a05c-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>Icon</span>
            <h3 data-api-unique-id='homeview-skeleton-with-logic-re5fcb5819c2a4a22-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>Reliability</h3>
            <p data-api-unique-id='homeview-skeleton-with-logic-r2bd201b1a4dffc66-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>24/7 roadside assistance wherever you are in Morocco.</p>
          </article>
          <article data-api-unique-id='homeview-skeleton-with-logic-r5962a7be06c0e077-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
            <span data-api-unique-id='homeview-skeleton-with-logic-rd33daf50a8fa75e9-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>Icon</span>
            <h3 data-api-unique-id='homeview-skeleton-with-logic-rbbd0906f40afeb03-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>Premium</h3>
            <p data-api-unique-id='homeview-skeleton-with-logic-r6c90e2a57606ad75-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>Only the highest quality vehicles make it to our fleet.</p>
          </article>
        </div>
      </section>

      {/* Section 9: Morocco Access Locations */}
      <section data-api-unique-id='homeview-skeleton-with-logic-re4bd0a4ef7ff3c61-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
        <header data-api-unique-id='homeview-skeleton-with-logic-r5f52a7387f892568-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
          <h2 data-api-unique-id='homeview-skeleton-with-logic-rc3ca185a81abf60b-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>Morocco Access Locations</h2>
          <Button variant="link" onClick={handleExploreFleet} data-api-unique-id='homeview-skeleton-with-logic-rf1fd8508fbc66274-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>View All Locations</Button>
        </header>
        <div data-api-unique-id='homeview-skeleton-with-logic-rfe65ce906d4d08d1-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
          {locations.length === 0 ? <p data-api-unique-id='homeview-skeleton-with-logic-r8ca2f55d6bb51625-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>No locations available.</p> : locations.map((loc, index) => <article key={loc.location_id} data-api-unique-id='homeview-skeleton-with-logic-r77a2e57bf497bfd6-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic' data-api-in-loop='1'>
                {loc.location_imageUrl && <img src={loc.location_imageUrl} alt={loc.location_name} data-api-unique-id='homeview-skeleton-with-logic-r281783a1ce72b382-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic' data-api-in-loop='1' />}
                {loc.location_isAirport && <span data-api-unique-id='homeview-skeleton-with-logic-ra6a6d1b359d6962e-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic' data-api-in-loop='1'>✈ Airport Pickup</span>}
                <div data-api-unique-id='homeview-skeleton-with-logic-r3636f2f6a149ff40-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic' data-api-in-loop='1'>
                  <h3 data-api-unique-id='homeview-skeleton-with-logic-ra5cc2e9f5aa3bb11-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`locations-${index}-location_cityName`} data-api-map-var-name='loc'>{loc.location_cityName}</h3>
                </div>
              </article>)}
        </div>
      </section>

      {/* Section 10: Client Testimonials */}
      <section data-api-unique-id='homeview-skeleton-with-logic-r4939687ba325d644-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
        <header data-api-unique-id='homeview-skeleton-with-logic-rd3373f50122f169a-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
          <h2 data-api-unique-id='homeview-skeleton-with-logic-r758689a238bb6d8f-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>Client Testimonials</h2>
          <p data-api-unique-id='homeview-skeleton-with-logic-r1c4578c67c397422-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>Verified 5-star premium experiences.</p>
        </header>
        <div data-api-unique-id='homeview-skeleton-with-logic-rcb56b254b59bda24-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
          {testimonials.length === 0 ? <p data-api-unique-id='homeview-skeleton-with-logic-r5df5792b88534435-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>No testimonials available yet.</p> : testimonials.map((test, index) => <article key={test.testimonial_id} data-api-unique-id='homeview-skeleton-with-logic-r9b353e98df13ede6-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic' data-api-in-loop='1'>
                <div data-api-unique-id='homeview-skeleton-with-logic-r9ce42a4da3445064-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic' data-api-in-loop='1'>
                  {Array.from({
              length: test.testimonial_rating
            }).map((_, index1) => <span key={index1} data-api-unique-id='homeview-skeleton-with-logic-r364462c6d1c2acb2-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic' data-api-in-loop='1'>★</span>)}
                </div>
                <p data-api-unique-id='homeview-skeleton-with-logic-r49b1acd17d8c0f13-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`testimonials-${index}-testimonial_quote`} data-api-map-var-name='test'>"{test.testimonial_quote}"</p>
                <div data-api-unique-id='homeview-skeleton-with-logic-reb1b515262c4a4f6-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic' data-api-in-loop='1'>
                  {test.testimonial_photoUrl && <img src={test.testimonial_photoUrl} alt={test.testimonial_customerName} data-api-unique-id='homeview-skeleton-with-logic-ra36657b1090622ba-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic' data-api-in-loop='1' />}
                  <div data-api-unique-id='homeview-skeleton-with-logic-r4ad7dc38893a7393-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic' data-api-in-loop='1'>
                    <strong data-api-unique-id='homeview-skeleton-with-logic-r67ffbf1341b9020d-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`testimonials-${index}-testimonial_customerName`} data-api-map-var-name='test'>{test.testimonial_customerName}</strong>
                    <span data-api-unique-id='homeview-skeleton-with-logic-rd2d51b514b531dd5-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`testimonials-${index}-testimonial_travelerType`} data-api-map-var-name='test'>{test.testimonial_travelerType}</span>
                  </div>
                </div>
              </article>)}
        </div>
        <div data-api-unique-id='homeview-skeleton-with-logic-r93659f8832e6a492-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
          <Button variant="outline" data-api-unique-id='homeview-skeleton-with-logic-r6cb50738b218e149-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>Prev</Button>
          <Button variant="outline" data-api-unique-id='homeview-skeleton-with-logic-r320464dd0564838b-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>Next</Button>
        </div>
      </section>

      {/* Section 11: Editorial & Journals */}
      <section data-api-unique-id='homeview-skeleton-with-logic-r6a3e6abc214c8e16-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
        <header data-api-unique-id='homeview-skeleton-with-logic-r1bfd504be4190255-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
          <h2 data-api-unique-id='homeview-skeleton-with-logic-r567c0687c6e99d00-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>Editorial & Journals</h2>
        </header>
        <div data-api-unique-id='homeview-skeleton-with-logic-rbdc6851d6401171f-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
          {articles.length === 0 ? <p data-api-unique-id='homeview-skeleton-with-logic-r222527ac64b1b719-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>No articles published yet.</p> : articles.map((art, index) => <article key={art.article_id} data-api-unique-id='homeview-skeleton-with-logic-rec4d2f11869cb5cf-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic' data-api-in-loop='1'>
                <img src={art.article_featuredImageUrl} alt={art.article_title} data-api-unique-id='homeview-skeleton-with-logic-rf59483d3e3841488-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic' data-api-in-loop='1' />
                <span data-api-unique-id='homeview-skeleton-with-logic-r53b8926eefbc6813-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic' data-api-in-loop='1'>{ARTICLE_CATEGORY_LABELS[art.article_category]}</span>
                <div data-api-unique-id='homeview-skeleton-with-logic-r2660c5e2830682ff-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic' data-api-in-loop='1'>
                  <h3 data-api-unique-id='homeview-skeleton-with-logic-r24d875327d9fae12-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`articles-${index}-article_title`} data-api-map-var-name='art'>{art.article_title}</h3>
                  <p data-api-unique-id='homeview-skeleton-with-logic-r5a09f830fb419dca-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`articles-${index}-article_excerpt`} data-api-map-var-name='art'>{art.article_excerpt}</p>
                  <div data-api-unique-id='homeview-skeleton-with-logic-r79680d03d0ddcd78-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic' data-api-in-loop='1'>
                    <span data-api-unique-id='homeview-skeleton-with-logic-re0654c921085e107-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`articles-${index}-article_estimatedReadTime`} data-api-map-var-name='art'>{art.article_estimatedReadTime} min read</span>
                    <Button variant="link" onClick={() => BlogDetail.navigateWithSlug(router, {
                slug: art.article_slug
              })} data-api-unique-id='homeview-skeleton-with-logic-rd08499abfb6baac5-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic' data-api-in-loop='1'>
                      Read Article
                    </Button>
                  </div>
                </div>
              </article>)}
        </div>
      </section>

      {/* Section 12: Final Conversion Block */}
      <section data-api-unique-id='homeview-skeleton-with-logic-r63a85e1aa364a787-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
        <div data-api-unique-id='homeview-skeleton-with-logic-r9f664310b79b8760-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
          <h2 data-api-unique-id='homeview-skeleton-with-logic-ra27289706c5e2e7b-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>Begin Your Journey Today</h2>
          <p data-api-unique-id='homeview-skeleton-with-logic-r73dd6c2363faa76f-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>Experience the ultimate luxury car rental service in Morocco. Available 24/7.</p>
          <div data-api-unique-id='homeview-skeleton-with-logic-r58ab86e7a29af2d8-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
            <Button onClick={() => window.scrollTo({
            top: document.getElementById('booking-card')?.offsetTop,
            behavior: 'smooth'
          })} data-api-unique-id='homeview-skeleton-with-logic-r990c3b4f838f857b-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
              Book Your Car
            </Button>
            <Button variant="outline" data-api-unique-id='homeview-skeleton-with-logic-r66feb6eef1be99a8-s1176228676' data-api-unique-page-name='src/frontend/components/HomeView_skeleton_with_logic'>
              Contact Us
            </Button>
          </div>
        </div>
      </section>
    </main>;
}