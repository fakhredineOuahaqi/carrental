'use client';

import React from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Skeleton } from '@/components/ui/skeleton';
import EditableImg from "@/@base/EditableImg";
import { ChevronRight, Users, DoorOpen, Cog, Fuel, Briefcase, CheckCircle2, Info, Calendar, MapPin, ShieldCheck, ChevronLeft, ArrowRight } from 'lucide-react';
import type { FleetDetailState, FleetDetailHandlers } from '@/frontend/hooks/useFleetDetail';
interface Props {
  state: FleetDetailState;
  handlers: FleetDetailHandlers;
}
export const FleetDetailView = ({
  state,
  handlers
}: Props) => {
  const {
    initLoading,
    car,
    relatedCars,
    locations,
    activeImageUrl,
    bookingForm,
    priceEst,
    calculatingPrice,
    submitting,
    isAvailable,
    labels
  } = state;
  if (initLoading) {
    return <main className="min-h-screen bg-slate-50 text-slate-900" data-api-unique-id='fleetdetailview-rd50b706f4e3546ba-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
        <section className="w-full bg-slate-50 relative overflow-hidden h-[70vh]" data-api-unique-id='fleetdetailview-rf3dc56537247622e-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
          <Skeleton className="w-full h-full bg-slate-200" data-api-unique-id='fleetdetailview-r0853b6646ddfeba7-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' />
        </section>
        <section className="w-full bg-slate-50" data-api-unique-id='fleetdetailview-rf5d1b63a0610511d-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
          <div className="container mx-auto px-8 py-20 grid grid-cols-12 gap-8" data-api-unique-id='fleetdetailview-r79e0976cf4915b7e-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
            <div className="col-span-12 lg:col-span-8 space-y-12" data-api-unique-id='fleetdetailview-r679d6bd64941ca1c-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
              <Skeleton className="h-24 w-full bg-slate-200 rounded-lg" data-api-unique-id='fleetdetailview-r685d05f7e9197128-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' />
              <Skeleton className="h-64 w-full bg-slate-200 rounded-lg" data-api-unique-id='fleetdetailview-r169f27683409fde1-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' />
              <Skeleton className="h-48 w-full bg-slate-200 rounded-lg" data-api-unique-id='fleetdetailview-r69500cf96e026dc3-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' />
            </div>
            <div className="col-span-12 lg:col-span-4" data-api-unique-id='fleetdetailview-r379c55fa007aba1a-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
              <Skeleton className="h-[600px] w-full bg-slate-200 rounded-lg" data-api-unique-id='fleetdetailview-re5e61189b4869697-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' />
            </div>
          </div>
        </section>
      </main>;
  }
  if (!car) {
    return <main className="min-h-screen bg-slate-50 flex items-center justify-center text-slate-900" data-api-unique-id='fleetdetailview-r13770a2b32b43e77-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
        <section className="w-full bg-slate-50" data-api-unique-id='fleetdetailview-r02aa40bb49868258-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
          <div className="container mx-auto px-8 py-24 text-center flex flex-col items-center" data-api-unique-id='fleetdetailview-r61ffd02eab640e07-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
            <div className="size-24 rounded-full bg-white flex items-center justify-center mb-8 shadow-xl border border-slate-200" data-api-unique-id='fleetdetailview-rc87c96d2d9d758bd-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
              <Info className="size-10 text-slate-400" data-api-unique-id='fleetdetailview-re7ed350bde262733-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' />
            </div>
            <h1 className="font-header text-4xl font-bold tracking-tight mb-4 truncate w-full" data-api-unique-id='fleetdetailview-r195e2045b29eae35-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>Vehicle Not Found</h1>
            <p className="font-body text-slate-600 text-lg max-w-[600px] mx-auto truncate w-full" data-api-unique-id='fleetdetailview-r493e8a8aac6de470-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
              The requested vehicle is currently unavailable or does not exist in our premium fleet.
            </p>
          </div>
        </section>
      </main>;
  }
  const currentDisplayImage = activeImageUrl || car.primary_image_url;
  return <main className="min-h-screen bg-white text-slate-900 selection:bg-slate-200 selection:text-slate-900" data-api-unique-id='fleetdetailview-rcbe8d03d741f926f-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
      
      {/* Decorative Cinematic Grain */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] mix-blend-overlay z-50" style={{
      backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
    }} data-api-unique-id='fleetdetailview-rc2df12157621e3ae-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' />

      {/* Section 1: Cinematic Gallery & Identity Layer */}
      <section className="w-full bg-[#080808] relative overflow-hidden h-[75vh] min-h-[600px] flex flex-col" data-controller-name="Vehicle Presentation" data-api-unique-id='fleetdetailview-r724fde32deeddef2-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
        {/* Background Layer */}
        <div className="absolute inset-0 z-0" data-api-unique-id='fleetdetailview-rcbea48f4239d4f58-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
          <EditableImg propKey={`hero-img-${car.car_id}`} needLargeImage={true} description={`High resolution cinematic shot of ${car.model_name} parked in a luxurious dark setting, dramatic lighting highlighting the vehicle contours.`} keywords={currentDisplayImage} className="w-full h-full object-cover" data-api-unique-id='fleetdetailview-rac70ee6f8ea5e2cc-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' />
          {/* Heavy dark-tinted background gradient blending to obsidian */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/50 to-transparent" data-api-unique-id='fleetdetailview-r3f55c7d4f47d38f1-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' />
          <div className="absolute inset-0 bg-gradient-to-b from-[#080808]/80 via-transparent to-transparent h-48" data-api-unique-id='fleetdetailview-rd2a53da8dcd6e6f1-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' />
        </div>

        {/* Content Layer */}
        <div className="container mx-auto px-8 relative z-10 flex flex-col h-full justify-between py-12" data-api-unique-id='fleetdetailview-r2ff465de1e787f52-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
          
          {/* Breadcrumb Navigation */}
          <nav className="flex items-center gap-2 font-body text-xs font-semibold tracking-[0.2em] uppercase text-[#888888] mt-4" data-api-unique-id='fleetdetailview-r1affa16a6ea32fac-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
            <span className="hover:text-[#f5f5f5] transition-colors cursor-pointer truncate" data-api-unique-id='fleetdetailview-rdcf8ada8407fc267-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>Home</span>
            <ChevronRight className="size-3 shrink-0" data-api-unique-id='fleetdetailview-ra76848b0d7015e70-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' />
            <span className="hover:text-[#f5f5f5] transition-colors cursor-pointer truncate" data-api-unique-id='fleetdetailview-r77c40aac3686b824-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>Fleet</span>
            <ChevronRight className="size-3 shrink-0" data-api-unique-id='fleetdetailview-r6ad45fa5d7bfd742-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' />
            <span className="hover:text-[#f5f5f5] transition-colors cursor-pointer truncate" data-api-unique-id='fleetdetailview-r6b24673aeba11870-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>{car.category_name}</span>
            <ChevronRight className="size-3 shrink-0 text-[#d4af37]" data-api-unique-id='fleetdetailview-r0ab6696a14703999-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' />
            <span className="text-[#f5f5f5] truncate max-w-[150px] md:max-w-[300px]" data-api-unique-id='fleetdetailview-r735ec282e03b70c1-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>{car.model_name}</span>
          </nav>

          {/* Hero Identity Block */}
          <div className="space-y-6 pb-8" data-api-unique-id='fleetdetailview-rf8ed8e6a422ec7b4-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
            <div className="flex items-center gap-4" data-api-unique-id='fleetdetailview-rc4556ddc5f283d09-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
              <span className="inline-flex items-center font-body text-xs font-bold tracking-[0.2em] uppercase bg-[#1a1a1a]/80 backdrop-blur-md px-4 py-1.5 rounded-sm border border-[#2a2a2a] text-[#f5f5f5] shrink-0 truncate" data-api-unique-id='fleetdetailview-r3a8ac360b38c9164-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
                {car.category_name}
              </span>
              <span className={`inline-flex items-center font-body text-xs font-bold tracking-[0.1em] uppercase px-3 py-1.5 rounded-sm shrink-0 truncate ${car.status === 'AVAILABLE' ? 'bg-[#d4af37]/10 text-[#d4af37] border border-[#d4af37]/30 shadow-[0_0_12px_-2px_#d4af3740]' : 'bg-[#222222] text-[#888888] border border-[#2a2a2a]'}`} data-api-unique-id='fleetdetailview-r5a423b25b8915a32-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
                <div className={`size-1.5 rounded-full mr-2 shrink-0 ${car.status === 'AVAILABLE' ? 'bg-[#d4af37] shadow-[0_0_8px_#d4af37]' : 'bg-[#888888]'}`} data-api-unique-id='fleetdetailview-r86cb566b9a1da7a9-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' />
                {labels.status[car.status] || car.status}
              </span>
            </div>
            
            <h1 className="font-display text-5xl md:text-7xl font-extrabold tracking-tight uppercase text-[#f5f5f5] drop-shadow-[0_4px_12px_rgba(0,0,0,0.6)] truncate w-full" data-api-unique-id='fleetdetailview-rebbc287fb8729571-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
              {car.model_name}
            </h1>
            
            <p className="font-body text-xl text-[#e0e0e0] max-w-3xl truncate w-full drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]" data-api-unique-id='fleetdetailview-r16b996ed48cc4425-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
              {car.short_description}
            </p>
          </div>
        </div>
      </section>

      {/* Thumbnail Rail (Gallery) */}
      <section className="w-full bg-[#080808] border-b border-[#2a2a2a]" data-controller-name="Vehicle Gallery" data-api-unique-id='fleetdetailview-rfeed9104923b1f0d-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
        <div className="container mx-auto px-8 py-6" data-api-unique-id='fleetdetailview-rd6024acf086cdf84-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
          <div className="flex gap-4 overflow-x-auto pb-4 hide-scrollbar snap-x" data-api-unique-id='fleetdetailview-r1c02379ad31c7a21-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
            <button onClick={() => handlers.setActiveImageUrl(car.primary_image_url)} className={`relative size-24 shrink-0 rounded-sm overflow-hidden snap-start transition-all duration-300 ${currentDisplayImage === car.primary_image_url ? 'ring-2 ring-[#d4af37] ring-offset-2 ring-offset-[#080808] brightness-110 shadow-[0_0_24px_-4px_#d4af3740]' : 'opacity-60 hover:opacity-100 hover:ring-1 hover:ring-[#2a2a2a]'}`} data-api-unique-id='fleetdetailview-r93b3a4953613caaa-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
              <EditableImg propKey={`thumb-primary-${car.car_id}`} keywords={car.primary_image_url} className="w-full h-full object-cover" data-api-unique-id='fleetdetailview-rbc907fe02e10290c-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' />
            </button>
            {car.gallery?.map(img => <button key={img.image_id} onClick={() => handlers.setActiveImageUrl(img.image_url)} className={`relative size-24 shrink-0 rounded-sm overflow-hidden snap-start transition-all duration-300 ${currentDisplayImage === img.image_url ? 'ring-2 ring-[#d4af37] ring-offset-2 ring-offset-[#080808] brightness-110 shadow-[0_0_24px_-4px_#d4af3740]' : 'opacity-60 hover:opacity-100 hover:ring-1 hover:ring-[#2a2a2a]'}`} data-api-unique-id='fleetdetailview-r61c9695d76cc67ea-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
                <EditableImg propKey={`thumb-${img.image_id}`} keywords={img.image_url} className="w-full h-full object-cover" data-api-unique-id='fleetdetailview-r04a21f471312b609-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' />
              </button>)}
          </div>
        </div>
      </section>

      {/* Section 2: Core Details & Booking Interface */}
      <section className="w-full bg-[#080808]" data-controller-name="Vehicle Details and Booking" data-api-unique-id='fleetdetailview-r02757cc5a53bdb88-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
        <div className="container mx-auto px-8 py-20 flex flex-col xl:flex-row gap-12 items-start" data-api-unique-id='fleetdetailview-r798c8d089a9ff7b5-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
          
          {/* Left Column: Vehicle Intelligence */}
          <div className="w-full xl:flex-1 space-y-16 min-w-0" data-api-unique-id='fleetdetailview-r161f3afe07988f98-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
            
            {/* Quick Dashboard Specs */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4" data-api-unique-id='fleetdetailview-r75c4af2689056eff-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
              {[{
              icon: Users,
              label: 'Seats',
              value: car.seats
            }, {
              icon: DoorOpen,
              label: 'Doors',
              value: car.doors
            }, {
              icon: Cog,
              label: 'Trans',
              value: labels.transmission[car.transmission] || car.transmission
            }, {
              icon: Fuel,
              label: 'Fuel',
              value: labels.fuel[car.fuel_type] || car.fuel_type
            }, {
              icon: Briefcase,
              label: 'Luggage',
              value: car.luggage
            }].map((spec, index) => <div key={index} className="bg-[#111111] rounded-lg p-5 flex flex-col items-center justify-center text-center shadow-[0_10px_15px_-3px_rgba(0,0,0,0.6)]" data-api-unique-id='fleetdetailview-r298ece4862aab654-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' data-api-in-loop='1'>
                  <spec.icon className="size-6 text-[#d4af37] mb-3 shrink-0" data-api-bind-info={`list-${index}-icon`} data-api-map-var-name='spec' data-api-unique-id='fleetdetailview-rdf9f01cf2ab6df4d-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' data-api-in-loop='1' />
                  <span className="font-body text-xs font-semibold tracking-[0.2em] uppercase text-[#888888] mb-1 truncate w-full" data-api-unique-id='fleetdetailview-r5f94f12a4d70038d-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' data-api-in-loop='1' data-api-bind-info={`list-${index}-label`} data-api-map-var-name='spec'>{spec.label}</span>
                  <span className="font-header text-lg font-bold text-[#f5f5f5] truncate w-full" data-api-unique-id='fleetdetailview-rbfa28aefdbeb03d9-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' data-api-in-loop='1' data-api-bind-info={`list-${index}-value`} data-api-map-var-name='spec'>{spec.value}</span>
                </div>)}
            </div>

            {/* Deep Specifications Grid */}
            <div className="space-y-8" data-api-unique-id='fleetdetailview-rc01cce6bd96af29d-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
              <h2 className="font-header text-3xl font-bold tracking-tight uppercase text-[#f5f5f5] flex items-center gap-4" data-api-unique-id='fleetdetailview-r3cad7c9056e8dd8e-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
                Technical Specifications
                <div className="h-px bg-[#2a2a2a] flex-1" data-api-unique-id='fleetdetailview-r1351daa704bfe12f-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' />
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6" data-api-unique-id='fleetdetailview-r93c2e7f69a209f9a-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
                {[{
                label: 'Engine',
                value: car.engine || 'N/A'
              }, {
                label: 'Year',
                value: car.year || 'N/A'
              }, {
                label: 'Color',
                value: car.color || 'N/A'
              }, {
                label: 'Category',
                value: car.category_name
              }].map((spec, index) => <div key={index} className="flex justify-between items-center bg-[#111111]/50 p-4 rounded-sm" data-api-unique-id='fleetdetailview-r2b7685ebd9f968a4-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' data-api-in-loop='1'>
                    <span className="font-body text-sm font-semibold tracking-[0.1em] uppercase text-[#888888] shrink-0" data-api-unique-id='fleetdetailview-r6f3d2019869154d5-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' data-api-in-loop='1' data-api-bind-info={`list-${index}-label`} data-api-map-var-name='spec'>{spec.label}</span>
                    <span className="font-body text-base font-medium text-[#f5f5f5] truncate ml-4 text-right" data-api-unique-id='fleetdetailview-r68b9372e2333b597-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' data-api-in-loop='1' data-api-bind-info={`list-${index}-value`} data-api-map-var-name='spec'>{spec.value}</span>
                  </div>)}
              </div>
            </div>

            {/* Features & Amenities Panel */}
            <div className="space-y-8" data-api-unique-id='fleetdetailview-r10b4432aaff1046f-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
              <h2 className="font-header text-3xl font-bold tracking-tight uppercase text-[#f5f5f5] flex items-center gap-4" data-api-unique-id='fleetdetailview-rea90fc9d4630bf1a-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
                Premium Configurations
                <div className="h-px bg-[#2a2a2a] flex-1" data-api-unique-id='fleetdetailview-r4c0b1881030eae41-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' />
              </h2>
              {car.amenities?.items && car.amenities.items.length > 0 ? <div className="grid grid-cols-1 md:grid-cols-3 gap-y-6 gap-x-4" data-api-unique-id='fleetdetailview-rc1dd0b6a9c92f550-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
                  {car.amenities.items.map((item, index) => <div key={index} className="flex items-start gap-3" data-api-unique-id='fleetdetailview-r3757d42260c61c08-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' data-api-in-loop='1'>
                      <div className="size-6 rounded-full bg-[#1a1a1a] flex items-center justify-center shrink-0 border border-[#2a2a2a]" data-api-unique-id='fleetdetailview-r129216dbc398c0d8-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' data-api-in-loop='1'>
                        <CheckCircle2 className="size-3.5 text-[#d4af37]" data-api-unique-id='fleetdetailview-rbe38a5adbe4dba98-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' data-api-in-loop='1' />
                      </div>
                      <span className="font-body text-base text-[#e0e0e0] leading-snug truncate w-full" title={item} data-api-unique-id='fleetdetailview-rcd11c79a3d72cead-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' data-api-in-loop='1' data-api-bind-info={`car.amenities.items-${index}-$item`} data-api-map-var-name='item'>{item}</span>
                    </div>)}
                </div> : <p className="font-body text-[#888888] italic" data-api-unique-id='fleetdetailview-r72ea5931a2e9511f-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>No specific configurations listed.</p>}
            </div>

            {/* Rental Terms & Policies Block */}
            <div className="space-y-8" data-api-unique-id='fleetdetailview-r928e31c0f38db399-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
              <h2 className="font-header text-3xl font-bold tracking-tight uppercase text-[#f5f5f5] flex items-center gap-4" data-api-unique-id='fleetdetailview-r86d3f3cf40cb2103-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
                Rental Conditions
                <div className="h-px bg-[#2a2a2a] flex-1" data-api-unique-id='fleetdetailview-rccf4be10fb9bc73e-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' />
              </h2>
              <div className="bg-[#111111] rounded-lg p-6 space-y-6 shadow-[0_24px_48px_-12px_rgba(0,0,0,0.6)]" data-api-unique-id='fleetdetailview-r8f7b1b3932d9bddb-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
                <div className="flex items-start gap-4" data-api-unique-id='fleetdetailview-r7315ebd7420e9723-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
                  <ShieldCheck className="size-6 text-[#888888] shrink-0 mt-0.5" data-api-unique-id='fleetdetailview-rbe7799d3c70f233c-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' />
                  <div className="flex-1 min-w-0" data-api-unique-id='fleetdetailview-r6023096e8f702edc-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
                    <h4 className="font-body text-sm font-bold tracking-[0.1em] uppercase text-[#f5f5f5] mb-1 truncate" data-api-unique-id='fleetdetailview-r3d00a43ae1934843-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>Mileage & Fuel Policy</h4>
                    <p className="font-body text-[#888888] text-sm line-clamp-2" data-api-unique-id='fleetdetailview-rb9040856ece40540-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>{car.mileage_policy_text || 'Standard Policy'} • {car.fuel_policy_text || 'Standard Policy'}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4" data-api-unique-id='fleetdetailview-r85df909abc2492e1-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
                  <Users className="size-6 text-[#888888] shrink-0 mt-0.5" data-api-unique-id='fleetdetailview-rb101a248f58bf350-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' />
                  <div className="flex-1 min-w-0" data-api-unique-id='fleetdetailview-rd244eca29b416c2b-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
                    <h4 className="font-body text-sm font-bold tracking-[0.1em] uppercase text-[#f5f5f5] mb-1 truncate" data-api-unique-id='fleetdetailview-rd9f2abd87c59a24f-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>Driver Requirements</h4>
                    <p className="font-body text-[#888888] text-sm line-clamp-2" data-api-unique-id='fleetdetailview-rb9123ecf0d8469cb-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>Minimum Age: {car.minimum_age} years • License: {car.driver_license_requirement || 'Valid Standard License'}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4" data-api-unique-id='fleetdetailview-rb46907eb9b8cff8c-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
                  <Info className="size-6 text-[#888888] shrink-0 mt-0.5" data-api-unique-id='fleetdetailview-r23c0149a68e71053-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' />
                  <div className="flex-1 min-w-0" data-api-unique-id='fleetdetailview-r5a48cb6ec904aaa1-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
                    <h4 className="font-body text-sm font-bold tracking-[0.1em] uppercase text-[#f5f5f5] mb-1 truncate" data-api-unique-id='fleetdetailview-re7ff27be2d2264ce-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>Insurance Coverage</h4>
                    <p className="font-body text-[#888888] text-sm line-clamp-2" data-api-unique-id='fleetdetailview-r4799184c6ccf1b94-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>{car.insurance_note || 'Standard Comprehensive Insurance Included'}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Detailed Description */}
            {car.description && <div className="space-y-6 pt-4 border-t border-[#2a2a2a]" data-api-unique-id='fleetdetailview-r7488b7e9120c30b6-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
                <p className="font-body text-lg text-[#b0b0b0] leading-relaxed whitespace-pre-wrap break-words" data-api-unique-id='fleetdetailview-r5a466cb907f672bd-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
                  {car.description}
                </p>
              </div>}
          </div>

          {/* Right Column: Booking Command Center */}
          <aside className="w-full xl:w-[420px] shrink-0" data-api-unique-id='fleetdetailview-r4844137bb02daab2-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
            <div className="sticky top-24 bg-[#0a0a0a99] backdrop-blur-[16px] shadow-[0_32px_64px_-16px_#000000cc,inset_0_1px_0_0_#ffffff1a,inset_1px_0_0_0_#ffffff0d] rounded-lg p-8 flex flex-col space-y-8 z-20 border border-[#2a2a2a]/50" data-api-unique-id='fleetdetailview-r2f7b0e58057faaff-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
              
              {/* Pricing Display Header */}
              <div className="space-y-6" data-api-unique-id='fleetdetailview-r6d73205d1811169a-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
                <Tabs defaultValue="DAILY" className="w-full" data-api-unique-id='fleetdetailview-r63378f8b3426ec1a-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
                  <TabsList className="w-full grid grid-cols-3 bg-[#161616] rounded-sm p-1" data-api-unique-id='fleetdetailview-rc41fa1b55a8a3c3f-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
                    <TabsTrigger value="DAILY" className="font-body text-xs font-bold tracking-[0.1em] rounded-sm data-[state=active]:bg-[#1a1a1a] data-[state=active]:text-[#d4af37] data-[state=active]:shadow-sm" data-api-unique-id='fleetdetailview-r1407567b8ce78c9f-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>DAILY</TabsTrigger>
                    <TabsTrigger value="WEEKLY" className="font-body text-xs font-bold tracking-[0.1em] rounded-sm data-[state=active]:bg-[#1a1a1a] data-[state=active]:text-[#d4af37] data-[state=active]:shadow-sm" data-api-unique-id='fleetdetailview-r80f216e64a734b3a-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>WEEKLY</TabsTrigger>
                    <TabsTrigger value="MONTHLY" className="font-body text-xs font-bold tracking-[0.1em] rounded-sm data-[state=active]:bg-[#1a1a1a] data-[state=active]:text-[#d4af37] data-[state=active]:shadow-sm" data-api-unique-id='fleetdetailview-r0156b2a9dbe38ba6-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>MONTHLY</TabsTrigger>
                  </TabsList>
                  
                  <div className="mt-6 flex flex-col items-center text-center" data-api-unique-id='fleetdetailview-re9d087ac592d24eb-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
                    <TabsContent value="DAILY" className="mt-0" data-api-unique-id='fleetdetailview-r5ecc3bf74a28f219-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
                      <div className="flex items-baseline justify-center gap-2" data-api-unique-id='fleetdetailview-r9bdd4bbd70ddb0d9-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
                        <span className="font-body text-3xl font-extrabold text-[#d4af37] shrink-0" data-api-unique-id='fleetdetailview-r95c6c6aa9c33dcf1-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>€</span>
                        <span className="font-header text-6xl font-black text-[#f5f5f5] tracking-tight truncate max-w-[200px]" data-api-unique-id='fleetdetailview-re63aad48ced709aa-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>{car.daily_rate}</span>
                        <span className="font-body text-sm font-semibold uppercase text-[#888888] tracking-[0.1em] shrink-0" data-api-unique-id='fleetdetailview-ra8779d5222efd370-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>/ Day</span>
                      </div>
                    </TabsContent>
                    <TabsContent value="WEEKLY" className="mt-0" data-api-unique-id='fleetdetailview-r78c540017ed92444-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
                      <div className="flex items-baseline justify-center gap-2" data-api-unique-id='fleetdetailview-r5f71bea0249134eb-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
                        <span className="font-body text-3xl font-extrabold text-[#d4af37] shrink-0" data-api-unique-id='fleetdetailview-r5ea9916d9a40fbee-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>€</span>
                        <span className="font-header text-6xl font-black text-[#f5f5f5] tracking-tight truncate max-w-[200px]" data-api-unique-id='fleetdetailview-r008e6a40fccc81ee-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>{car.weekly_rate !== null ? car.weekly_rate : car.daily_rate * 7}</span>
                        <span className="font-body text-sm font-semibold uppercase text-[#888888] tracking-[0.1em] shrink-0" data-api-unique-id='fleetdetailview-r11a8ce47f5b20522-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>/ Week</span>
                      </div>
                    </TabsContent>
                    <TabsContent value="MONTHLY" className="mt-0" data-api-unique-id='fleetdetailview-rb0f0c649a6bab0d9-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
                      <div className="flex items-baseline justify-center gap-2" data-api-unique-id='fleetdetailview-r2116571d4d5b1818-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
                        <span className="font-body text-3xl font-extrabold text-[#d4af37] shrink-0" data-api-unique-id='fleetdetailview-rf7f7424232871082-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>€</span>
                        <span className="font-header text-6xl font-black text-[#f5f5f5] tracking-tight truncate max-w-[200px]" data-api-unique-id='fleetdetailview-r92b41c2cc48ff59f-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>{car.monthly_rate !== null ? car.monthly_rate : car.daily_rate * 30}</span>
                        <span className="font-body text-sm font-semibold uppercase text-[#888888] tracking-[0.1em] shrink-0" data-api-unique-id='fleetdetailview-rfd6ab21e50a2b9b8-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>/ Mth</span>
                      </div>
                    </TabsContent>
                  </div>
                </Tabs>
                
                <div className="bg-[#1a1a1a]/50 rounded-sm py-3 px-4 border border-[#2a2a2a] text-center" data-api-unique-id='fleetdetailview-r9ffb4d03a982cdd1-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
                  <p className="font-body text-xs font-semibold tracking-[0.1em] uppercase text-[#b0b0b0] truncate" data-api-unique-id='fleetdetailview-raed559c8d2bfc0ce-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
                    Security Deposit Required: <span className="text-[#f5f5f5]" data-api-unique-id='fleetdetailview-r7f433fcce2e8faef-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>€{car.deposit_amount}</span>
                  </p>
                </div>
              </div>

              <div className="h-px w-full bg-gradient-to-r from-transparent via-[#2a2a2a] to-transparent" data-api-unique-id='fleetdetailview-r2ae66bd1bf019113-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' />

              {/* Inline Booking Form */}
              <form onSubmit={e => e.preventDefault()} className="space-y-5" data-api-unique-id='fleetdetailview-r63b481bcc19e5c79-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
                
                <div className="space-y-4" data-api-unique-id='fleetdetailview-r93f3eb8229779f80-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
                  <div className="space-y-2" data-api-unique-id='fleetdetailview-rbcf7df250ccb58c2-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
                    <label className="font-body text-xs font-bold tracking-[0.2em] uppercase text-[#888888] flex items-center gap-2" data-api-unique-id='fleetdetailview-ree96cd649be0184f-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
                      <MapPin className="size-3.5 text-[#d4af37]" data-api-unique-id='fleetdetailview-r7dc3f5337cf2a0bd-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' /> Pickup
                    </label>
                    <Select value={bookingForm.pickupLocationId} onValueChange={v => handlers.handleFormChange('pickupLocationId', v)} data-api-unique-id='fleetdetailview-rf5cf9633203aa353-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
                      <SelectTrigger className="w-full h-14 bg-[#161616] border-[#2a2a2a] text-[#f5f5f5] rounded-sm focus:ring-2 focus:ring-[#d4af37] focus:ring-offset-0 focus:border-transparent" data-api-unique-id='fleetdetailview-r878bf460ac692bf6-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
                        <SelectValue placeholder="Select location" data-api-unique-id='fleetdetailview-rb579a7ae8265c918-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' />
                      </SelectTrigger>
                      <SelectContent className="bg-[#141414] border-[#2a2a2a] text-[#f5f5f5] rounded-sm" data-api-unique-id='fleetdetailview-r03d34bfbe6f3437a-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
                        {locations.map((loc, index) => <SelectItem key={loc.location_id} value={loc.location_id} className="focus:bg-[#1a1a1a] focus:text-[#d4af37]" data-api-unique-id='fleetdetailview-rc3fd3f3c5a6980d2-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' data-api-in-loop='1' data-api-bind-info={`locations-${index}-name`} data-api-map-var-name='loc'>
                            {loc.name} {loc.is_airport && `(${loc.airport_code})`}
                          </SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2" data-api-unique-id='fleetdetailview-r48469c39705d9e44-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
                    <label className="font-body text-xs font-bold tracking-[0.2em] uppercase text-[#888888] flex items-center gap-2" data-api-unique-id='fleetdetailview-rc2399492964e7643-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
                      <MapPin className="size-3.5 text-[#888888]" data-api-unique-id='fleetdetailview-r9e42be8e8dfaca2e-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' /> Drop-off
                    </label>
                    <Select value={bookingForm.dropoffLocationId} onValueChange={v => handlers.handleFormChange('dropoffLocationId', v)} data-api-unique-id='fleetdetailview-rf47350b037abbbcb-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
                      <SelectTrigger className="w-full h-14 bg-[#161616] border-[#2a2a2a] text-[#f5f5f5] rounded-sm focus:ring-2 focus:ring-[#d4af37] focus:ring-offset-0 focus:border-transparent" data-api-unique-id='fleetdetailview-r6555cb7cc6fec660-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
                        <SelectValue placeholder="Select location" data-api-unique-id='fleetdetailview-rec661c06cbae8cb2-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' />
                      </SelectTrigger>
                      <SelectContent className="bg-[#141414] border-[#2a2a2a] text-[#f5f5f5] rounded-sm" data-api-unique-id='fleetdetailview-r3a2ebfc7c49cef83-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
                        {locations.map((loc, index) => <SelectItem key={loc.location_id} value={loc.location_id} className="focus:bg-[#1a1a1a] focus:text-[#d4af37]" data-api-unique-id='fleetdetailview-rd5e3c3c4a83f1ad7-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' data-api-in-loop='1' data-api-bind-info={`locations-${index}-name`} data-api-map-var-name='loc'>
                            {loc.name} {loc.is_airport && `(${loc.airport_code})`}
                          </SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4" data-api-unique-id='fleetdetailview-r0150b6a57bae7cf1-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
                  <div className="space-y-2" data-api-unique-id='fleetdetailview-r4dcf52e35d8587ef-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
                    <label className="font-body text-xs font-bold tracking-[0.2em] uppercase text-[#888888] flex items-center gap-2 truncate" data-api-unique-id='fleetdetailview-r02049dbd0c3a7e1a-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
                      <Calendar className="size-3.5 text-[#d4af37]" data-api-unique-id='fleetdetailview-rf64d8ae574fd3367-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' /> Start
                    </label>
                    <Input type="datetime-local" value={bookingForm.pickupDate} onChange={e => handlers.handleInputChange('pickupDate', e)} onCompositionStart={handlers.handleInputCompositionStart} onCompositionEnd={(e: any) => handlers.handleInputCompositionEnd('pickupDate', e)} className="w-full h-14 bg-[#161616] border-[#2a2a2a] text-[#f5f5f5] rounded-sm px-4 focus-visible:ring-2 focus-visible:ring-[#d4af37] focus-visible:border-transparent [color-scheme:dark]" data-api-unique-id='fleetdetailview-r5dfe809fe5f7d8cb-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' />
                  </div>
                  <div className="space-y-2" data-api-unique-id='fleetdetailview-r00a65afc783dc2a6-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
                    <label className="font-body text-xs font-bold tracking-[0.2em] uppercase text-[#888888] flex items-center gap-2 truncate" data-api-unique-id='fleetdetailview-r3780d56dd1a73a5c-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
                      <Calendar className="size-3.5 text-[#888888]" data-api-unique-id='fleetdetailview-r3c3ba4192334ddf1-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' /> End
                    </label>
                    <Input type="datetime-local" value={bookingForm.returnDate} onChange={e => handlers.handleInputChange('returnDate', e)} onCompositionStart={handlers.handleInputCompositionStart} onCompositionEnd={(e: any) => handlers.handleInputCompositionEnd('returnDate', e)} className="w-full h-14 bg-[#161616] border-[#2a2a2a] text-[#f5f5f5] rounded-sm px-4 focus-visible:ring-2 focus-visible:ring-[#d4af37] focus-visible:border-transparent [color-scheme:dark]" data-api-unique-id='fleetdetailview-r0bd9ec9ec9c7ac69-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' />
                  </div>
                </div>

                {/* Dynamic Price Calculator */}
                <div className="min-h-[100px] flex flex-col justify-end pt-4" data-api-unique-id='fleetdetailview-r745343dd8e7b7df9-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
                  {calculatingPrice ? <div className="bg-[#000000]/80 border border-[#ffffff]/5 rounded-sm p-5 flex flex-col items-center justify-center space-y-3 animate-pulse" data-api-unique-id='fleetdetailview-rf3892b0389c51ad1-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
                      <div className="h-4 w-3/4 bg-[#2a2a2a] rounded" data-api-unique-id='fleetdetailview-r5da52857ea0677b0-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'></div>
                      <div className="h-8 w-1/2 bg-[#3a3a3a] rounded" data-api-unique-id='fleetdetailview-r2def33b1e550de60-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'></div>
                    </div> : priceEst ? <div className="bg-[#000000]/80 border border-[#ffffff]/5 rounded-sm p-5 space-y-4 shadow-inner" data-api-unique-id='fleetdetailview-r6192e56f25f4691f-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
                      <div className="space-y-2" data-api-unique-id='fleetdetailview-r83b609af97639895-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
                        <div className="flex justify-between items-center text-sm font-body" data-api-unique-id='fleetdetailview-r59dec972bf7de536-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
                          <span className="text-[#888888] truncate mr-2" data-api-unique-id='fleetdetailview-r691cb0a3a3938369-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>Rate ({labels.rateType[priceEst.rate_type] || priceEst.rate_type})</span>
                          <span className="text-[#e0e0e0] shrink-0 font-medium" data-api-unique-id='fleetdetailview-rd8488b8d642ac9a2-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>€ {priceEst.rate_amount}</span>
                        </div>
                        <div className="flex justify-between items-center text-sm font-body" data-api-unique-id='fleetdetailview-r4bb2dab1a91b3b15-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
                          <span className="text-[#888888] truncate mr-2" data-api-unique-id='fleetdetailview-r940396b771d82538-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>Duration</span>
                          <span className="text-[#e0e0e0] shrink-0 font-medium" data-api-unique-id='fleetdetailview-re6645ac9f2d5e91c-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>{priceEst.total_days} Days</span>
                        </div>
                      </div>
                      <div className="h-px w-full bg-[#2a2a2a]" data-api-unique-id='fleetdetailview-reab9d4afb14a154f-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' />
                      <div className="flex justify-between items-end" data-api-unique-id='fleetdetailview-rc3e5446b522aa506-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
                        <span className="font-body text-xs font-bold tracking-[0.1em] uppercase text-[#f5f5f5]" data-api-unique-id='fleetdetailview-r376019fc6e668be3-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>Est. Total</span>
                        <div className="flex items-baseline gap-1.5" data-api-unique-id='fleetdetailview-r213219940f091267-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
                          <span className="font-body text-lg font-bold text-[#d4af37]" data-api-unique-id='fleetdetailview-r8ef4f11e403ea7ce-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>€</span>
                          <span className="font-header text-3xl font-black text-[#f5f5f5] truncate max-w-[150px]" data-api-unique-id='fleetdetailview-r31b0a1d3078ff9d2-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>{priceEst.total_price}</span>
                        </div>
                      </div>
                    </div> : null}
                </div>

                {/* Primary Action Area */}
                <Button disabled={!isAvailable || submitting || !!bookingForm.pickupDate && !!bookingForm.returnDate && !priceEst} onClick={handlers.submitBookingForm} className={`w-full h-16 text-sm font-bold tracking-[0.15em] uppercase rounded-sm transition-all duration-500 ${!isAvailable ? 'bg-[#222222] text-[#888888] hover:bg-[#222222]' : 'bg-[#d4af37] text-[#080808] hover:bg-[#b8860b] hover:shadow-[0_0_24px_-4px_#d4af3766] hover:scale-[1.02] active:scale-[0.98]'}`} data-api-unique-id='fleetdetailview-r9c8189f39edc059c-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
                  {!isAvailable ? 'Currently Unavailable' : submitting ? 'Processing Authorization...' : 'Reserve This Vehicle'}
                </Button>
              </form>
            </div>
          </aside>
        </div>
      </section>

      {/* Section 3: Fleet Continuation (Related Vehicles) */}
      <section className="w-full bg-[#0a0a0a] border-t border-[#1a1a1a]" data-controller-name="Related Vehicles" data-api-unique-id='fleetdetailview-r3d1d9ef472030f0a-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
        <div className="container mx-auto px-8 py-24 space-y-12" data-api-unique-id='fleetdetailview-r97936b69ebf3b2e1-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
          
          {/* Section Header Row */}
          <header className="flex justify-between items-end" data-api-unique-id='fleetdetailview-reba3e757193d7c4c-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
            <div data-api-unique-id='fleetdetailview-r4aa14e8a1f9e85ee-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
              <h3 className="font-body text-xs font-bold tracking-[0.2em] uppercase text-[#d4af37] mb-3" data-api-unique-id='fleetdetailview-rc6fc7c7837c841cd-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>Continue Exploring</h3>
              <h2 className="font-header text-4xl font-extrabold tracking-tight uppercase text-[#f5f5f5]" data-api-unique-id='fleetdetailview-r159a9d2d9a0421c2-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>Explore Similar Vehicles</h2>
            </div>
            <div className="hidden md:flex gap-3" data-api-unique-id='fleetdetailview-r3d0d01c5183b50bf-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
              <button className="size-12 rounded-full border border-[#2a2a2a] flex items-center justify-center text-[#f5f5f5] hover:bg-[#1a1a1a] hover:border-[#d4af37] transition-all duration-300" data-api-unique-id='fleetdetailview-r71f28d30075a1b9e-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
                <ChevronLeft className="size-5" data-api-unique-id='fleetdetailview-re5f5981470eb469f-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' />
              </button>
              <button className="size-12 rounded-full border border-[#2a2a2a] flex items-center justify-center text-[#f5f5f5] hover:bg-[#1a1a1a] hover:border-[#d4af37] transition-all duration-300" data-api-unique-id='fleetdetailview-rf31ab05f659eb2c2-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
                <ChevronRight className="size-5" data-api-unique-id='fleetdetailview-r7c60e9eed8969605-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' />
              </button>
            </div>
          </header>

          {/* Strict Vehicle Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" data-api-unique-id='fleetdetailview-ra9e26b7193d0a208-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
            {relatedCars.length > 0 ? relatedCars.slice(0, 3).map((rc, index) => <div key={rc.car_id} className="bg-[#111111] rounded-lg relative overflow-hidden group shadow-[0_24px_48px_-12px_#00000099] hover:shadow-[0_32px_64px_-16px_#000000cc] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] flex flex-col cursor-pointer border border-transparent hover:border-[#ffffff1a]" onClick={() => handlers.navigateToCar(rc.car_slug)} data-api-unique-id='fleetdetailview-r1c7a155aee8c5040-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' data-api-in-loop='1'>
                  {/* Image Container (Top 60%) */}
                  <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#080808]" data-api-unique-id='fleetdetailview-r03e98ef416e37522-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' data-api-in-loop='1'>
                    <div className="absolute inset-0 group-hover:scale-[1.05] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]" data-api-unique-id='fleetdetailview-r7289cf3269463f4d-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' data-api-in-loop='1'>
                      <EditableImg propKey={`related-${rc.car_id}`} keywords={rc.primary_image_url} className="w-full h-full object-cover" data-api-unique-id='fleetdetailview-r6e18821d5e341f33-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' data-api-in-loop='1' />
                    </div>
                    {/* Shadow overlay to ground the image into the card */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent opacity-80" data-api-unique-id='fleetdetailview-r805c38add0d4469a-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' data-api-in-loop='1' />
                    
                    {/* Top Badges */}
                    <div className="absolute top-4 left-4" data-api-unique-id='fleetdetailview-r992f14d34b967024-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' data-api-in-loop='1'>
                      <span className="inline-flex items-center font-body text-[10px] font-bold tracking-[0.2em] uppercase bg-[#080808]/60 backdrop-blur-md px-3 py-1 rounded-sm text-[#f5f5f5]" data-api-unique-id='fleetdetailview-r38098ed7853d25f8-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' data-api-in-loop='1' data-api-bind-info={`relatedCars-${index}-category_name`} data-api-map-var-name='rc'>
                        {rc.category_name}
                      </span>
                    </div>
                  </div>

                  {/* Details Container (Bottom 40%) */}
                  <div className="p-6 flex flex-col flex-1 z-10 bg-[#111111] -mt-4 rounded-t-lg" data-api-unique-id='fleetdetailview-reea3e73e2be656d9-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' data-api-in-loop='1'>
                    <h3 className="font-header text-2xl font-bold uppercase text-[#f5f5f5] truncate w-full mb-4 group-hover:text-[#d4af37] transition-colors duration-300" data-api-unique-id='fleetdetailview-rc58781d209c5b10a-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' data-api-in-loop='1' data-api-bind-info={`relatedCars-${index}-model_name`} data-api-map-var-name='rc'>
                      {rc.model_name}
                    </h3>
                    
                    {/* 3 Quick Icons */}
                    <div className="grid grid-cols-3 gap-2 mb-6" data-api-unique-id='fleetdetailview-r31929f066c7c1427-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' data-api-in-loop='1'>
                      <div className="flex flex-col items-center bg-[#1a1a1a] rounded-sm py-2 px-1" data-api-unique-id='fleetdetailview-r309c6a844d44e989-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' data-api-in-loop='1'>
                        <Users className="size-4 text-[#888888] mb-1" data-api-unique-id='fleetdetailview-r25e40d3e8ab8655b-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' data-api-in-loop='1' />
                        <span className="font-body text-[10px] font-semibold text-[#f5f5f5] uppercase truncate w-full text-center" data-api-unique-id='fleetdetailview-r6a8ffc2a572d02f3-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' data-api-in-loop='1' data-api-bind-info={`relatedCars-${index}-seats`} data-api-map-var-name='rc'>{rc.seats} Sts</span>
                      </div>
                      <div className="flex flex-col items-center bg-[#1a1a1a] rounded-sm py-2 px-1" data-api-unique-id='fleetdetailview-r97c9554efccb5dd9-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' data-api-in-loop='1'>
                        <Cog className="size-4 text-[#888888] mb-1" data-api-unique-id='fleetdetailview-re800fa6cc789bf96-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' data-api-in-loop='1' />
                        <span className="font-body text-[10px] font-semibold text-[#f5f5f5] uppercase truncate w-full text-center" data-api-unique-id='fleetdetailview-r3ff472a99a69eedf-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' data-api-in-loop='1'>{labels.transmission[rc.transmission]?.substring(0, 4) || rc.transmission.substring(0, 4)}</span>
                      </div>
                      <div className="flex flex-col items-center bg-[#1a1a1a] rounded-sm py-2 px-1" data-api-unique-id='fleetdetailview-rc47fedce4d74758b-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' data-api-in-loop='1'>
                        <Fuel className="size-4 text-[#888888] mb-1" data-api-unique-id='fleetdetailview-raff615036c59421a-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' data-api-in-loop='1' />
                        <span className="font-body text-[10px] font-semibold text-[#f5f5f5] uppercase truncate w-full text-center" data-api-unique-id='fleetdetailview-r6185bacf0e0045d7-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' data-api-in-loop='1'>{labels.fuel[rc.fuel_type]?.substring(0, 4) || rc.fuel_type.substring(0, 4)}</span>
                      </div>
                    </div>

                    <div className="mt-auto flex items-end justify-between border-t border-[#2a2a2a] pt-4" data-api-unique-id='fleetdetailview-r39614287c3b36e81-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' data-api-in-loop='1'>
                      <div className="flex flex-col" data-api-unique-id='fleetdetailview-r2f72bce928fe0408-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' data-api-in-loop='1'>
                        <span className="font-body text-[10px] font-bold tracking-[0.2em] uppercase text-[#888888] mb-0.5" data-api-unique-id='fleetdetailview-r21260837f7acd505-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' data-api-in-loop='1'>Starting From</span>
                        <div className="flex items-baseline gap-1" data-api-unique-id='fleetdetailview-r60c7520deef1f772-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' data-api-in-loop='1'>
                          <span className="font-body text-sm font-bold text-[#d4af37]" data-api-unique-id='fleetdetailview-r8a53305ad98efffc-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' data-api-in-loop='1'>€</span>
                          <span className="font-header text-xl font-bold text-[#f5f5f5]" data-api-unique-id='fleetdetailview-rb7a058183655a0e6-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' data-api-in-loop='1' data-api-bind-info={`relatedCars-${index}-daily_rate`} data-api-map-var-name='rc'>{rc.daily_rate}</span>
                          <span className="font-body text-xs text-[#888888] uppercase" data-api-unique-id='fleetdetailview-re989dc4410f0faad-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' data-api-in-loop='1'>/ Day</span>
                        </div>
                      </div>
                      <div className="size-10 rounded-full bg-[#1a1a1a] flex items-center justify-center group-hover:bg-[#d4af37] group-hover:text-[#080808] transition-colors duration-300" data-api-unique-id='fleetdetailview-re733b6d3b38b0c2d-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' data-api-in-loop='1'>
                        <ArrowRight className="size-4" data-api-unique-id='fleetdetailview-ra5fc6b05e9f14a5a-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' data-api-in-loop='1' />
                      </div>
                    </div>
                  </div>
                </div>) : <div className="col-span-full py-12 flex flex-col items-center justify-center text-center bg-[#111111] rounded-lg border border-[#2a2a2a] border-dashed" data-api-unique-id='fleetdetailview-raed0bb773ca079fc-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>
                <CarFront className="size-12 text-[#2a2a2a] mb-4" data-api-unique-id='fleetdetailview-rd0a58f10b7dbd446-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView' />
                <p className="font-body text-[#888888] uppercase tracking-[0.1em] text-sm" data-api-unique-id='fleetdetailview-rcf6ba67a6a5fc172-s2187384766' data-api-unique-page-name='src/frontend/components/FleetDetailView'>No related vehicles currently available in this category.</p>
              </div>}
          </div>
        </div>
      </section>

    </main>;
};

// Fallback icon import not available in lucide list above
import { CarFront } from 'lucide-react';