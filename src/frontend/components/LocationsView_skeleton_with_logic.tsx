'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Fleet } from '@/frontend/route-params';
import { getActiveLocations } from '@/frontend/actions/Locations';
import type { LocationStatus, LocationItem, GetActiveLocationsOutput } from '@/frontend/actions/Locations';
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

// ===== 枚举映射 =====
const LOCATION_STATUS_LABELS: Record<LocationStatus, string> = {
  ACTIVE: 'Active',
  INACTIVE: 'Inactive'
};
export default function LocationsPage() {
  const router = useRouter();

  // ===== State =====
  const [loading, setLoading] = useState<boolean>(true);
  const [locationsData, setLocationsData] = useState<GetActiveLocationsOutput | null>(null);

  // ===== Effects =====
  useEffect(() => {
    const fetchLocations = async () => {
      try {
        setLoading(true);
        const data = await getActiveLocations();
        setLocationsData(data);
      } catch (error: unknown) {
        if (error instanceof Error) {
          toast.error(error.message);
        } else {
          toast.error('An unexpected error occurred while loading locations.');
        }
      } finally {
        setLoading(false);
      }
    };
    fetchLocations();
  }, []);

  // ===== Handlers =====
  const handleLocationSelect = (locationId: string) => {
    Fleet.navigateWithFilters(router, {
      categoryId: '',
      pickupLocationId: locationId,
      dropoffLocationId: '',
      pickupDate: '',
      returnDate: '',
      transmission: '',
      fuelType: '',
      seats: '',
      minPrice: '',
      maxPrice: ''
    });
  };
  const handleBrowseFleetClick = () => {
    Fleet.navigateToDefault(router);
  };

  // ===== Render =====
  if (loading) {
    return <div data-api-unique-id='locationsview-skeleton-with-logic-r132083d2adc92736-s1884000588' data-api-unique-page-name='src/frontend/components/LocationsView_skeleton_with_logic'>
        <p data-api-unique-id='locationsview-skeleton-with-logic-ra92249838517bc9b-s1884000588' data-api-unique-page-name='src/frontend/components/LocationsView_skeleton_with_logic'>Loading premier locations...</p>
      </div>;
  }
  if (!locationsData) {
    return <div data-api-unique-id='locationsview-skeleton-with-logic-re3b24b9959cc1980-s1884000588' data-api-unique-page-name='src/frontend/components/LocationsView_skeleton_with_logic'>
        <p data-api-unique-id='locationsview-skeleton-with-logic-rd4e833b35081da4e-s1884000588' data-api-unique-page-name='src/frontend/components/LocationsView_skeleton_with_logic'>Failed to load locations. Please refresh the page to try again.</p>
      </div>;
  }
  return <main data-api-unique-id='locationsview-skeleton-with-logic-r261c75f2c1ebb7bc-s1884000588' data-api-unique-page-name='src/frontend/components/LocationsView_skeleton_with_logic'>
      {/* 1. Hero Section */}
      <header data-api-unique-id='locationsview-skeleton-with-logic-rdeb319d35a653983-s1884000588' data-api-unique-page-name='src/frontend/components/LocationsView_skeleton_with_logic'>
        <nav data-api-unique-id='locationsview-skeleton-with-logic-r5323327e0159b626-s1884000588' data-api-unique-page-name='src/frontend/components/LocationsView_skeleton_with_logic'>
          <span data-api-unique-id='locationsview-skeleton-with-logic-r042a635a103e02e8-s1884000588' data-api-unique-page-name='src/frontend/components/LocationsView_skeleton_with_logic'>Home</span>
          <span data-api-unique-id='locationsview-skeleton-with-logic-r899b97fdb4250b3c-s1884000588' data-api-unique-page-name='src/frontend/components/LocationsView_skeleton_with_logic'>/</span>
          <span data-api-unique-id='locationsview-skeleton-with-logic-r23bb363450661d27-s1884000588' data-api-unique-page-name='src/frontend/components/LocationsView_skeleton_with_logic'>Locations</span>
        </nav>
        <h1 data-api-unique-id='locationsview-skeleton-with-logic-r147ee9cdadbf1149-s1884000588' data-api-unique-page-name='src/frontend/components/LocationsView_skeleton_with_logic'>Command the Moroccan Horizon.</h1>
        <p data-api-unique-id='locationsview-skeleton-with-logic-re5db3ae1dd8d1c19-s1884000588' data-api-unique-page-name='src/frontend/components/LocationsView_skeleton_with_logic'>
          Select your starting point. From the midnight glow of Marrakech to the coastal breezes of Casablanca, our premium fleet awaits at Morocco’s most exclusive hubs and dedicated airport terminals.
        </p>
      </header>

      {/* 2. Primary City Hubs Section */}
      <section data-api-unique-id='locationsview-skeleton-with-logic-r342b9bf3dfd62530-s1884000588' data-api-unique-page-name='src/frontend/components/LocationsView_skeleton_with_logic'>
        <header data-api-unique-id='locationsview-skeleton-with-logic-r8441d98865e4d34e-s1884000588' data-api-unique-page-name='src/frontend/components/LocationsView_skeleton_with_logic'>
          <h2 data-api-unique-id='locationsview-skeleton-with-logic-rd00c907b8c5958d9-s1884000588' data-api-unique-page-name='src/frontend/components/LocationsView_skeleton_with_logic'>Exclusive City Hubs</h2>
          <p data-api-unique-id='locationsview-skeleton-with-logic-r96090415728f9ccc-s1884000588' data-api-unique-page-name='src/frontend/components/LocationsView_skeleton_with_logic'>Begin your journey in Morocco’s premier destinations.</p>
        </header>
        {locationsData.cities.length === 0 ? <div data-api-unique-id='locationsview-skeleton-with-logic-r46ba12fac9f78743-s1884000588' data-api-unique-page-name='src/frontend/components/LocationsView_skeleton_with_logic'>
            <p data-api-unique-id='locationsview-skeleton-with-logic-r7bf8dee28aa28b2e-s1884000588' data-api-unique-page-name='src/frontend/components/LocationsView_skeleton_with_logic'>No city hubs are currently available.</p>
          </div> : <ul data-api-unique-id='locationsview-skeleton-with-logic-r35dbc2f757e2b876-s1884000588' data-api-unique-page-name='src/frontend/components/LocationsView_skeleton_with_logic'>
            {locationsData.cities.map((city: LocationItem, index) => <li key={city.location_id} data-api-unique-id='locationsview-skeleton-with-logic-r53f36cc3dbfd3759-s1884000588' data-api-unique-page-name='src/frontend/components/LocationsView_skeleton_with_logic' data-api-in-loop='1'>
                <button onClick={() => handleLocationSelect(city.location_id)} data-api-unique-id='locationsview-skeleton-with-logic-r1cdbe48b151ed520-s1884000588' data-api-unique-page-name='src/frontend/components/LocationsView_skeleton_with_logic' data-api-in-loop='1'>
                  {city.location_image_url ? <img src={city.location_image_url} alt={`${city.location_city_name} City`} data-api-unique-id='locationsview-skeleton-with-logic-r71413df9185dfbba-s1884000588' data-api-unique-page-name='src/frontend/components/LocationsView_skeleton_with_logic' data-api-in-loop='1' /> : <span data-api-unique-id='locationsview-skeleton-with-logic-ra3f8684e5b73986b-s1884000588' data-api-unique-page-name='src/frontend/components/LocationsView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`locationsData.cities-${index}-location_city_name`} data-api-map-var-name='city'>{city.location_city_name}</span>}
                  <h3 data-api-unique-id='locationsview-skeleton-with-logic-r0be4bd94afee082a-s1884000588' data-api-unique-page-name='src/frontend/components/LocationsView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`locationsData.cities-${index}-location_city_name`} data-api-map-var-name='city'>{city.location_city_name}</h3>
                  <span data-api-unique-id='locationsview-skeleton-with-logic-r4bbdcfb3c84cef10-s1884000588' data-api-unique-page-name='src/frontend/components/LocationsView_skeleton_with_logic' data-api-in-loop='1'>Airport & City Center</span>
                  <p data-api-unique-id='locationsview-skeleton-with-logic-rcc36193e84ed6595-s1884000588' data-api-unique-page-name='src/frontend/components/LocationsView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`locationsData.cities-${index}-location_short_note`} data-api-map-var-name='city'>{city.location_short_note}</p>
                </button>
              </li>)}
          </ul>}
      </section>

      {/* 3. Dedicated Airport Terminals Section */}
      <section data-api-unique-id='locationsview-skeleton-with-logic-rb55b04eb648a3597-s1884000588' data-api-unique-page-name='src/frontend/components/LocationsView_skeleton_with_logic'>
        <header data-api-unique-id='locationsview-skeleton-with-logic-r92768db8768e3b59-s1884000588' data-api-unique-page-name='src/frontend/components/LocationsView_skeleton_with_logic'>
          <h2 data-api-unique-id='locationsview-skeleton-with-logic-rbf164d00c1bf392d-s1884000588' data-api-unique-page-name='src/frontend/components/LocationsView_skeleton_with_logic'>Seamless Airport Arrivals</h2>
          <p data-api-unique-id='locationsview-skeleton-with-logic-rc574134c05c62f0a-s1884000588' data-api-unique-page-name='src/frontend/components/LocationsView_skeleton_with_logic'>Step straight from the tarmac into the driver's seat.</p>
        </header>
        {locationsData.airports.length === 0 ? <div data-api-unique-id='locationsview-skeleton-with-logic-r844b20613b152d95-s1884000588' data-api-unique-page-name='src/frontend/components/LocationsView_skeleton_with_logic'>
            <p data-api-unique-id='locationsview-skeleton-with-logic-r790374aa05a4f2dd-s1884000588' data-api-unique-page-name='src/frontend/components/LocationsView_skeleton_with_logic'>No dedicated airport terminals are currently available.</p>
          </div> : <ul data-api-unique-id='locationsview-skeleton-with-logic-r27045a7013540e7b-s1884000588' data-api-unique-page-name='src/frontend/components/LocationsView_skeleton_with_logic'>
            {locationsData.airports.map((airport: LocationItem, index) => <li key={airport.location_id} data-api-unique-id='locationsview-skeleton-with-logic-r865840922b77dc06-s1884000588' data-api-unique-page-name='src/frontend/components/LocationsView_skeleton_with_logic' data-api-in-loop='1'>
                <button onClick={() => handleLocationSelect(airport.location_id)} data-api-unique-id='locationsview-skeleton-with-logic-r8da1d9d5ea00aa1d-s1884000588' data-api-unique-page-name='src/frontend/components/LocationsView_skeleton_with_logic' data-api-in-loop='1'>
                  <span data-api-unique-id='locationsview-skeleton-with-logic-rc97455740103d554-s1884000588' data-api-unique-page-name='src/frontend/components/LocationsView_skeleton_with_logic' data-api-in-loop='1'>Airplane Icon</span>
                  <h3 data-api-unique-id='locationsview-skeleton-with-logic-r6555115abfa9a24c-s1884000588' data-api-unique-page-name='src/frontend/components/LocationsView_skeleton_with_logic' data-api-in-loop='1'>{airport.location_airport_name || airport.location_name}</h3>
                  <span data-api-unique-id='locationsview-skeleton-with-logic-rcc6d65999f7e4b4c-s1884000588' data-api-unique-page-name='src/frontend/components/LocationsView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`locationsData.airports-${index}-location_airport_code`} data-api-map-var-name='airport'>{airport.location_airport_code}</span>
                  <p data-api-unique-id='locationsview-skeleton-with-logic-r6f68470e9801d5ab-s1884000588' data-api-unique-page-name='src/frontend/components/LocationsView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`locationsData.airports-${index}-location_short_note`} data-api-map-var-name='airport'>{airport.location_short_note}</p>
                </button>
              </li>)}
            {/* VIP Delivery Alignment Filler Card (Static Action to Full Fleet) */}
            <li data-api-unique-id='locationsview-skeleton-with-logic-r73a91ffb5a53eff0-s1884000588' data-api-unique-page-name='src/frontend/components/LocationsView_skeleton_with_logic'>
              <button onClick={handleBrowseFleetClick} data-api-unique-id='locationsview-skeleton-with-logic-r8b3a195b7f7e711a-s1884000588' data-api-unique-page-name='src/frontend/components/LocationsView_skeleton_with_logic'>
                <span data-api-unique-id='locationsview-skeleton-with-logic-r2eff36e3567abc4f-s1884000588' data-api-unique-page-name='src/frontend/components/LocationsView_skeleton_with_logic'>Crown Icon</span>
                <h3 data-api-unique-id='locationsview-skeleton-with-logic-ra6b568ed29508486-s1884000588' data-api-unique-page-name='src/frontend/components/LocationsView_skeleton_with_logic'>Bespoke Delivery</h3>
                <span data-api-unique-id='locationsview-skeleton-with-logic-rac42f21c3df5d751-s1884000588' data-api-unique-page-name='src/frontend/components/LocationsView_skeleton_with_logic'>VIP</span>
                <p data-api-unique-id='locationsview-skeleton-with-logic-rec31c442a4e2468a-s1884000588' data-api-unique-page-name='src/frontend/components/LocationsView_skeleton_with_logic'>Any Moroccan Hotel or Private Villa</p>
              </button>
            </li>
          </ul>}
      </section>

      {/* 4. Premium Logistics & Convenience Section */}
      <section data-api-unique-id='locationsview-skeleton-with-logic-r5bf6a1b3226ff883-s1884000588' data-api-unique-page-name='src/frontend/components/LocationsView_skeleton_with_logic'>
        <article data-api-unique-id='locationsview-skeleton-with-logic-re9c9cea129635675-s1884000588' data-api-unique-page-name='src/frontend/components/LocationsView_skeleton_with_logic'>
          <h2 data-api-unique-id='locationsview-skeleton-with-logic-rb02b5a45d72371be-s1884000588' data-api-unique-page-name='src/frontend/components/LocationsView_skeleton_with_logic'>Cross-Country Freedom</h2>
          <p data-api-unique-id='locationsview-skeleton-with-logic-r2ad7e66da2f39f3e-s1884000588' data-api-unique-page-name='src/frontend/components/LocationsView_skeleton_with_logic'>
            Seamless one-way rentals allow you to pick up a luxury vehicle in one city, such as Tangier, and seamlessly return it in another, like Marrakech, without needing to retrace your steps.
          </p>
          <ul data-api-unique-id='locationsview-skeleton-with-logic-rb208b832aa79620a-s1884000588' data-api-unique-page-name='src/frontend/components/LocationsView_skeleton_with_logic'>
            <li data-api-unique-id='locationsview-skeleton-with-logic-r8e24cb3e5e1e82b4-s1884000588' data-api-unique-page-name='src/frontend/components/LocationsView_skeleton_with_logic'>Flexible Drop-off Locations</li>
            <li data-api-unique-id='locationsview-skeleton-with-logic-rac2569552af84509-s1884000588' data-api-unique-page-name='src/frontend/components/LocationsView_skeleton_with_logic'>Transparent Relocation Fees</li>
          </ul>
        </article>
        <article data-api-unique-id='locationsview-skeleton-with-logic-r5c4fd9dd5828b36e-s1884000588' data-api-unique-page-name='src/frontend/components/LocationsView_skeleton_with_logic'>
          <h2 data-api-unique-id='locationsview-skeleton-with-logic-r457d11e4a56eb2b3-s1884000588' data-api-unique-page-name='src/frontend/components/LocationsView_skeleton_with_logic'>Uncompromised Standards</h2>
          <p data-api-unique-id='locationsview-skeleton-with-logic-r5cab65691db0ef9b-s1884000588' data-api-unique-page-name='src/frontend/components/LocationsView_skeleton_with_logic'>
            Designed for the expectations of international business executives and discerning tourists. Experience flawless vehicle preparation, instantaneous availability, and elite English-speaking support.
          </p>
          <ul data-api-unique-id='locationsview-skeleton-with-logic-ra51db4bfaca68aa2-s1884000588' data-api-unique-page-name='src/frontend/components/LocationsView_skeleton_with_logic'>
            <li data-api-unique-id='locationsview-skeleton-with-logic-r1e3986f76e64d01d-s1884000588' data-api-unique-page-name='src/frontend/components/LocationsView_skeleton_with_logic'>Corporate & Embassy Protocols</li>
            <li data-api-unique-id='locationsview-skeleton-with-logic-ra5e344ec469e7ea3-s1884000588' data-api-unique-page-name='src/frontend/components/LocationsView_skeleton_with_logic'>24/7 Roadside Concierge</li>
          </ul>
        </article>
      </section>

      {/* 5. Final CTA Banner */}
      <section data-api-unique-id='locationsview-skeleton-with-logic-r121598e984e1bf50-s1884000588' data-api-unique-page-name='src/frontend/components/LocationsView_skeleton_with_logic'>
        <h2 data-api-unique-id='locationsview-skeleton-with-logic-r3ab2f3262aa8f704-s1884000588' data-api-unique-page-name='src/frontend/components/LocationsView_skeleton_with_logic'>Your Vehicle is Ready.</h2>
        <p data-api-unique-id='locationsview-skeleton-with-logic-rf3ee0368f4615604-s1884000588' data-api-unique-page-name='src/frontend/components/LocationsView_skeleton_with_logic'>Select your location and secure your premium vehicle for your Moroccan itinerary.</p>
        <Button onClick={handleBrowseFleetClick} data-api-unique-id='locationsview-skeleton-with-logic-r55c855451a79780e-s1884000588' data-api-unique-page-name='src/frontend/components/LocationsView_skeleton_with_logic'>
          Browse Full Fleet
        </Button>
      </section>
    </main>;
}