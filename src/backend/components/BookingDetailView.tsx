'use client';

import React from 'react';
import { ChevronRight, MapPin, Calendar, Clock, User, Mail, Phone, UserCircle, Car, Settings2, Fuel, Save, AlertCircle, FileText, Euro, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import EditableImg from '@/@base/EditableImg';
import type { BookingDetailState, BookingDetailHandlers } from '@/backend/hooks/useBookingDetail';
interface Props {
  state: BookingDetailState;
  handlers: BookingDetailHandlers;
}
export const BookingDetailView = ({
  state,
  handlers
}: Props) => {
  const {
    loading,
    updating,
    detail,
    adminNotes,
    availableTransitions,
    isLocked,
    formattedPickupDate,
    formattedReturnDate,
    labels
  } = state;
  if (loading) {
    return <div className="flex items-center justify-center min-h-[400px] w-full bg-background text-muted-foreground font-body" data-api-unique-id="bookingdetailview-r847f0f91be76c81e-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
        <div className="flex flex-col items-center gap-4" data-api-unique-id="bookingdetailview-r48a2cb2a0cff9893-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" data-api-unique-id="bookingdetailview-rde79d56c785e1e30-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView" />
          <p className="text-sm font-medium tracking-wide uppercase" data-api-unique-id="bookingdetailview-r054c75a999b48208-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">Loading booking details...</p>
        </div>
      </div>;
  }
  if (!detail) {
    return <div className="container mx-auto px-8 py-12" data-api-unique-id="bookingdetailview-rf9368bb98373a85c-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
        <div className="flex items-center gap-3 p-6 rounded-lg bg-accent/50 border border-border text-muted-foreground" data-api-unique-id="bookingdetailview-r6b828b087b8a2d70-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
          <AlertCircle className="w-5 h-5 text-destructive" data-api-unique-id="bookingdetailview-rdda1b70034e561d6-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView" />
          <p className="font-body text-sm" data-api-unique-id="bookingdetailview-r8be8fb4acaabf711-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">Booking not found or unavailable.</p>
        </div>
      </div>;
  }
  return <div className="min-h-screen bg-background text-foreground font-body pb-20" data-api-unique-id="bookingdetailview-r08e12ba8e1305554-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
      {/* SECTION: Header & Breadcrumbs */}
      <section data-controller-name="Booking Administration Header" className="w-full border-b border-border bg-card/30 backdrop-blur-sm" data-api-unique-id="bookingdetailview-r1456e256fbf5cc85-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
        <div className="container mx-auto px-8 py-6" data-api-unique-id="bookingdetailview-ra5e9f4805fb1d80a-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
          <nav className="flex items-center gap-2 text-xs font-medium text-muted-foreground uppercase tracking-widest mb-4" data-api-unique-id="bookingdetailview-r7fa94297777da30f-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
            <span data-api-unique-id="bookingdetailview-rf2ee17a3ebe97b91-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">Bookings</span>
            <ChevronRight className="w-3 h-3" data-api-unique-id="bookingdetailview-r808c01998e92bc49-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView" />
            <span className="text-primary" data-api-unique-id="bookingdetailview-rb36ac4410071ff99-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">{detail.booking_code}</span>
          </nav>
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6" data-api-unique-id="bookingdetailview-r6c0ad4384b638072-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
            <div className="space-y-1" data-api-unique-id="bookingdetailview-r7754c6970d720635-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
              <h1 className="text-3xl font-display font-semibold tracking-tight" data-api-unique-id="bookingdetailview-rbfdc56b38c55db5b-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                Reference: <span className="text-primary" data-api-unique-id="bookingdetailview-r4babce3d233c991a-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">{detail.booking_code}</span>
              </h1>
              <p className="text-sm text-muted-foreground font-medium" data-api-unique-id="bookingdetailview-rdad034c0a4bfb1d4-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                Manage reservation status, customer data, and financial records
              </p>
            </div>
            <div className="flex items-center gap-3 bg-secondary/50 px-4 py-2 rounded-md border border-border" data-api-unique-id="bookingdetailview-r06c13ffbb704699b-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
              <span className="text-xs font-bold uppercase text-muted-foreground" data-api-unique-id="bookingdetailview-r7f46286cd536076f-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">Current Status</span>
              <Badge variant="outline" className="bg-primary text-primary-foreground border-none px-3 py-1 font-bold" data-api-unique-id="bookingdetailview-rcf82ffd1d759b256-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                {labels.STATUS_LABELS[detail.booking_status]}
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: Main Content Grid */}
      <section data-controller-name="Booking Details Workspace" className="w-full" data-api-unique-id="bookingdetailview-rc46a4b5a338c9915-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
        <div className="container mx-auto px-8 py-8" data-api-unique-id="bookingdetailview-r6001a2180d7146d5-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" data-api-unique-id="bookingdetailview-rd5a2677b75e44541-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
            
            {/* Left Column: Context & Details (8 Cols) */}
            <div className="lg:col-span-8 space-y-8" data-api-unique-id="bookingdetailview-r98bf060e0910b3cd-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
              
              {/* Rental Itinerary Card */}
              <Card className="border-border bg-card overflow-hidden" data-api-unique-id="bookingdetailview-r510b731522036496-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                <CardHeader className="border-b border-border py-4" data-api-unique-id="bookingdetailview-r061de8ed67e3b516-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                  <CardTitle className="text-sm font-header font-bold uppercase tracking-widest flex items-center gap-2" data-api-unique-id="bookingdetailview-rfcbc421e2d6e9eed-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                    <Calendar className="w-4 h-4 text-primary" data-api-unique-id="bookingdetailview-r169983d4e357d6fa-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView" />
                    Rental Itinerary
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8" data-api-unique-id="bookingdetailview-rf3b2e66c1772ccda-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-12 relative" data-api-unique-id="bookingdetailview-rf4804fc0afcd3cd6-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                    {/* Visual Route Connector */}
                    <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 items-center justify-center pointer-events-none" data-api-unique-id="bookingdetailview-rc83386c0e3236911-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                       <div className="h-[1px] w-24 bg-border relative" data-api-unique-id="bookingdetailview-r865255f0dc7286ec-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                          <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 bg-background p-1 border border-border rounded-full" data-api-unique-id="bookingdetailview-rb4dd4a7424e07f2a-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                             <ArrowRight className="w-3 h-3 text-primary" data-api-unique-id="bookingdetailview-r2df43229741f3a9b-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView" />
                          </div>
                       </div>
                    </div>

                    {/* Pickup Block */}
                    <div className="space-y-4" data-api-unique-id="bookingdetailview-ra04b73c20cc342cb-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                      <div className="flex items-center gap-2 text-xs font-bold text-primary uppercase tracking-wider" data-api-unique-id="bookingdetailview-rec8eb9e3e0cf57ca-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                        <div className="w-2 h-2 rounded-full bg-primary" data-api-unique-id="bookingdetailview-rb9891aa4a72cd3e9-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView" />
                        Pickup
                      </div>
                      <div className="space-y-1" data-api-unique-id="bookingdetailview-ra41bf351a3f11979-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                        <div className="text-xl font-header font-semibold" data-api-unique-id="bookingdetailview-r054f14674385a8e1-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">{formattedPickupDate}</div>
                        <div className="flex items-start gap-2 text-muted-foreground" data-api-unique-id="bookingdetailview-rdc99367d82df40f1-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                          <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" data-api-unique-id="bookingdetailview-r250717a85b1cabba-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView" />
                          <span className="text-sm leading-relaxed" data-api-unique-id="bookingdetailview-rdf3e07b079514bc2-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">{detail.pickup_location_name}</span>
                        </div>
                        {detail.pickup_is_airport && <Badge variant="secondary" className="mt-2 text-[10px] font-bold uppercase tracking-tight" data-api-unique-id="bookingdetailview-r4f19ec0ca7da3c13-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">Airport Location</Badge>}
                      </div>
                    </div>

                    {/* Dropoff Block */}
                    <div className="space-y-4 md:pl-12" data-api-unique-id="bookingdetailview-re3451e8545b604bf-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                      <div className="flex items-center gap-2 text-xs font-bold text-muted-foreground uppercase tracking-wider" data-api-unique-id="bookingdetailview-r8d844c030d269036-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                        <div className="w-2 h-2 rounded-full bg-muted-foreground" data-api-unique-id="bookingdetailview-rf988f84c9c1cdf58-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView" />
                        Dropoff
                      </div>
                      <div className="space-y-1" data-api-unique-id="bookingdetailview-r16e6d118206c5a83-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                        <div className="text-xl font-header font-semibold" data-api-unique-id="bookingdetailview-r5cba38d603536718-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">{formattedReturnDate}</div>
                        <div className="flex items-start gap-2 text-muted-foreground" data-api-unique-id="bookingdetailview-r6ad9243a4a971743-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                          <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" data-api-unique-id="bookingdetailview-raf984d32dff4c034-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView" />
                          <span className="text-sm leading-relaxed" data-api-unique-id="bookingdetailview-r3714f715d31f1f5f-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">{detail.dropoff_location_name}</span>
                        </div>
                        {detail.dropoff_is_airport && <Badge variant="secondary" className="mt-2 text-[10px] font-bold uppercase tracking-tight" data-api-unique-id="bookingdetailview-r51c8f5ddea715a45-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">Airport Location</Badge>}
                      </div>
                    </div>
                  </div>

                  <Separator className="my-8 bg-border" data-api-unique-id="bookingdetailview-r8ef15d5edde94db2-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView" />

                  <div className="flex flex-wrap items-center gap-8" data-api-unique-id="bookingdetailview-r2b20ea68785819d7-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                    <div className="flex items-center gap-3" data-api-unique-id="bookingdetailview-rb7a3ffa3ddb0025b-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                      <div className="p-2 rounded bg-secondary" data-api-unique-id="bookingdetailview-r8f34ff92e727a796-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                        <Clock className="w-4 h-4 text-primary" data-api-unique-id="bookingdetailview-r7e90b08a63b69131-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView" />
                      </div>
                      <div data-api-unique-id="bookingdetailview-r93de12753f4f35d2-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                        <p className="text-[10px] uppercase font-bold text-muted-foreground" data-api-unique-id="bookingdetailview-r8ffae44acc6c06ea-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">Total Duration</p>
                        <p className="text-sm font-semibold" data-api-unique-id="bookingdetailview-re9c2b498551237a3-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">{detail.total_days} Day(s)</p>
                      </div>
                    </div>
                    {detail.one_way && <Badge variant="outline" className="border-primary/50 text-primary uppercase text-[10px] py-1 px-3" data-api-unique-id="bookingdetailview-r06462a72ddb6c731-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                        One-Way Trip
                      </Badge>}
                  </div>

                  {detail.customer_message && <div className="mt-8 p-4 rounded-lg bg-accent/30 border border-border" data-api-unique-id="bookingdetailview-r19044b9a21e47b2b-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                      <div className="flex items-center gap-2 text-xs font-bold uppercase text-muted-foreground mb-2" data-api-unique-id="bookingdetailview-r7ba02d04868b6c8d-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                        <FileText className="w-3 h-3" data-api-unique-id="bookingdetailview-r3c8eb0df778ec5fb-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView" />
                        Customer Message
                      </div>
                      <p className="text-sm italic text-foreground leading-relaxed" data-api-unique-id="bookingdetailview-rea319566e9630310-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">"{detail.customer_message}"</p>
                    </div>}
                </CardContent>
              </Card>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8" data-api-unique-id="bookingdetailview-rddc21d3ed6affc0e-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                {/* Customer Profile Card */}
                <Card className="border-border bg-card flex flex-col h-full" data-api-unique-id="bookingdetailview-r41cf88dce9b93bb3-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                  <CardHeader className="border-b border-border py-4" data-api-unique-id="bookingdetailview-r7ab92317058f334f-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                    <CardTitle className="text-sm font-header font-bold uppercase tracking-widest flex items-center gap-2" data-api-unique-id="bookingdetailview-r51da0f17fce50d90-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                      <User className="w-4 h-4 text-primary" data-api-unique-id="bookingdetailview-r281fe816bb205547-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView" />
                      Customer Profile
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-6 flex-grow space-y-5" data-api-unique-id="bookingdetailview-r08d245ef50249351-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                    <div className="flex items-center gap-4" data-api-unique-id="bookingdetailview-r0f4b0d0949d43cc9-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                      <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-primary border border-border" data-api-unique-id="bookingdetailview-r6c41eed2e0970b0e-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                        <UserCircle className="w-8 h-8" data-api-unique-id="bookingdetailview-racd8840e3689d45e-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView" />
                      </div>
                      <div data-api-unique-id="bookingdetailview-rf365d3a6985042ac-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                        <p className="text-lg font-semibold font-header leading-none mb-1" data-api-unique-id="bookingdetailview-rf21c79e377038414-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">{detail.customer_name}</p>
                        <p className="text-xs text-muted-foreground font-medium uppercase tracking-tighter" data-api-unique-id="bookingdetailview-r3b83ffebd8aed78a-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">Member: {detail.member_account}</p>
                      </div>
                    </div>
                    <div className="space-y-3" data-api-unique-id="bookingdetailview-rf130e3341bcd31fa-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                      <div className="flex items-center gap-3 text-sm" data-api-unique-id="bookingdetailview-rcf65e24976d20a62-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                        <Mail className="w-4 h-4 text-muted-foreground" data-api-unique-id="bookingdetailview-re126f14d098419c2-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView" />
                        <span className="text-muted-foreground" data-api-unique-id="bookingdetailview-r2d5944450d125e22-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">{detail.customer_email}</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm" data-api-unique-id="bookingdetailview-r566b5162b34d45b4-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                        <Phone className="w-4 h-4 text-muted-foreground" data-api-unique-id="bookingdetailview-r8e71933b383ead17-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView" />
                        <span className="text-muted-foreground" data-api-unique-id="bookingdetailview-rdfc78a2aea463dce-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">{detail.customer_phone || 'Not provided'}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Assigned Vehicle Card */}
                <Card className="border-border bg-card flex flex-col h-full overflow-hidden" data-api-unique-id="bookingdetailview-r52884347d2d1547c-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                  <CardHeader className="border-b border-border py-4" data-api-unique-id="bookingdetailview-rf271265946e61a98-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                    <CardTitle className="text-sm font-header font-bold uppercase tracking-widest flex items-center gap-2" data-api-unique-id="bookingdetailview-r28647bbd84315863-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                      <Car className="w-4 h-4 text-primary" data-api-unique-id="bookingdetailview-rc3063e7fb1862005-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView" />
                      Assigned Vehicle
                    </CardTitle>
                  </CardHeader>
                  <div className="relative aspect-[16/9] w-full bg-secondary/50" data-api-unique-id="bookingdetailview-rf8a471094386d850-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                    <EditableImg propKey="car_primary_image" keywords={detail.car_primary_image_url} description={`${detail.car_model_name} ${detail.car_category_name}`} className="w-full h-full object-cover" data-api-unique-id="bookingdetailview-rb65666931bade07f-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView" />
                  </div>
                  <CardContent className="p-6 flex-grow space-y-4" data-api-unique-id="bookingdetailview-r42cfb4ff65dcbcd1-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                    <div data-api-unique-id="bookingdetailview-r108fdf7df46fd4ea-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                      <h3 className="text-lg font-bold font-header truncate" data-api-unique-id="bookingdetailview-r42d28acfef365a1a-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">{detail.car_model_name}</h3>
                      <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide" data-api-unique-id="bookingdetailview-rd571ecd014be05be-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">{detail.car_category_name}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-3" data-api-unique-id="bookingdetailview-r5054dd7016c5ddb8-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                      <div className="bg-secondary/40 p-2 rounded border border-border flex items-center gap-2" data-api-unique-id="bookingdetailview-r925a8237f68c6140-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                        <Settings2 className="w-3.5 h-3.5 text-primary" data-api-unique-id="bookingdetailview-r6044c0882158584c-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView" />
                        <span className="text-[10px] font-bold uppercase truncate" data-api-unique-id="bookingdetailview-r68552999226f096d-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">{labels.TRANSMISSION_LABELS[detail.car_transmission]}</span>
                      </div>
                      <div className="bg-secondary/40 p-2 rounded border border-border flex items-center gap-2" data-api-unique-id="bookingdetailview-r4712f400e83f0811-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                        <Fuel className="w-3.5 h-3.5 text-primary" data-api-unique-id="bookingdetailview-r9bae1685e938e96d-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView" />
                        <span className="text-[10px] font-bold uppercase truncate" data-api-unique-id="bookingdetailview-rccac3d38ea5c490c-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">{labels.FUEL_LABELS[detail.car_fuel_type]}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Internal Admin Notes Card */}
              <Card className="border-border bg-card" data-api-unique-id="bookingdetailview-r858ebd1ca12b3b53-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                <CardHeader className="border-b border-border py-4" data-api-unique-id="bookingdetailview-r8c264631ca45ea7d-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                  <CardTitle className="text-sm font-header font-bold uppercase tracking-widest flex items-center gap-2" data-api-unique-id="bookingdetailview-r0f9ddb1b60967a1e-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                    <FileText className="w-4 h-4 text-primary" data-api-unique-id="bookingdetailview-racfe00db20b23dd2-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView" />
                    Internal Admin Notes
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6" data-api-unique-id="bookingdetailview-r7e4552c6c6483eee-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                  <Textarea value={adminNotes} onChange={handlers.handleNotesChange} placeholder="Enter confidential internal observations or operational notes here..." className="min-h-[120px] bg-input border-border focus:ring-primary focus:border-primary resize-none text-sm leading-relaxed" disabled={updating} data-api-unique-id="bookingdetailview-rfca261dc977944b9-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView" />
                </CardContent>
                <CardFooter className="bg-secondary/20 border-t border-border py-4 px-6 flex justify-end" data-api-unique-id="bookingdetailview-r3e36e6640e98d5b7-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                  <Button onClick={handlers.handleNotesSave} disabled={updating} className="bg-primary text-primary-foreground hover:bg-primary/90 transition-all gap-2 px-6" data-api-unique-id="bookingdetailview-rab247cbb4f5a9032-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                    <Save className="w-4 h-4" data-api-unique-id="bookingdetailview-r7c3423720944f515-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView" />
                    Save Internal Notes
                  </Button>
                </CardFooter>
              </Card>
            </div>

            {/* Right Column: Administration & Financials (4 Cols) */}
            <div className="lg:col-span-4 space-y-8" data-api-unique-id="bookingdetailview-r699c9862732193c7-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
              
              {/* Workflow Control Panel */}
              <Card className="border-border bg-card" data-api-unique-id="bookingdetailview-re77d6c9510bd10d0-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                <CardHeader className="border-b border-border py-4 bg-secondary/10" data-api-unique-id="bookingdetailview-r1263c65b85d3694b-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                  <CardTitle className="text-sm font-header font-bold uppercase tracking-widest flex items-center gap-2" data-api-unique-id="bookingdetailview-rdc07b985553ae455-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                    <Settings2 className="w-4 h-4 text-primary" data-api-unique-id="bookingdetailview-r97bb892d84ceba4a-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView" />
                    Workflow Control
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6 space-y-6" data-api-unique-id="bookingdetailview-r2a34416f1463881c-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                  <div className="space-y-1" data-api-unique-id="bookingdetailview-rba6843c31901fd0a-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider" data-api-unique-id="bookingdetailview-r07c320a6dd3ce7bb-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">Current Stage</p>
                    <p className="text-lg font-semibold font-header text-primary" data-api-unique-id="bookingdetailview-r337ff6a9aaf5712b-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">{labels.STATUS_LABELS[detail.booking_status]}</p>
                  </div>
                  
                  <Separator className="bg-border" data-api-unique-id="bookingdetailview-rb8e13607c08623ee-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView" />

                  {isLocked ? <div className="p-4 rounded-lg bg-destructive/10 border border-destructive/20 flex gap-3 items-start" data-api-unique-id="bookingdetailview-rdadfc8516c4df845-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                      <AlertCircle className="w-5 h-5 text-destructive mt-0.5 flex-shrink-0" data-api-unique-id="bookingdetailview-rb4ff0b5204045a24-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView" />
                      <p className="text-sm text-destructive font-medium leading-relaxed" data-api-unique-id="bookingdetailview-r21622dad57729a17-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                        This booking is finalized and currently locked for administrative changes.
                      </p>
                    </div> : <div className="space-y-3" data-api-unique-id="bookingdetailview-rea0f35a6506faf44-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                      <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-2" data-api-unique-id="bookingdetailview-r807b1d12e379f463-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">Available Actions</p>
                      <div className="grid grid-cols-1 gap-2" data-api-unique-id="bookingdetailview-r0de7770077a224df-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                        {availableTransitions.map((status, index) => <Button key={status} onClick={() => handlers.handleStatusChange(status)} disabled={updating} variant={status === 'CANCELLED' ? 'destructive' : 'secondary'} className={`w-full justify-center font-bold uppercase tracking-tighter text-xs h-10 border ${status === 'CANCELLED' ? 'bg-destructive/10 text-destructive hover:bg-destructive hover:text-destructive-foreground' : 'bg-secondary border-border hover:bg-primary hover:text-primary-foreground'}`} data-api-unique-id="bookingdetailview-rc91e74a2994ce20d-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView" data-api-in-loop="1">
                            Set {labels.STATUS_LABELS[status]}
                          </Button>)}
                      </div>
                    </div>}
                </CardContent>
              </Card>

              {/* Pricing Summary Card */}
              <Card className="border-border bg-card overflow-hidden shadow-lg" data-api-unique-id="bookingdetailview-r766edcd8208badd8-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                <CardHeader className="border-b border-border py-4 bg-primary/5" data-api-unique-id="bookingdetailview-ra4776d30b0367b9b-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                  <CardTitle className="text-sm font-header font-bold uppercase tracking-widest flex items-center gap-2" data-api-unique-id="bookingdetailview-re2dffe61a0c27ab3-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                    <Euro className="w-4 h-4 text-primary" data-api-unique-id="bookingdetailview-r4c41a35cd0c225c8-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView" />
                    Pricing Summary
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6 space-y-6" data-api-unique-id="bookingdetailview-ra142cf8cdbf07dbe-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                  <div className="space-y-4" data-api-unique-id="bookingdetailview-r94378da38617df81-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                    <div className="flex justify-between items-center text-sm" data-api-unique-id="bookingdetailview-r724eb03b0aff0112-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                      <span className="text-muted-foreground font-medium" data-api-unique-id="bookingdetailview-r4490f2e9a62c3541-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">Rate Type</span>
                      <span className="font-semibold text-foreground uppercase tracking-tight" data-api-unique-id="bookingdetailview-r5fbbbce94d8958d6-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">{labels.RATE_LABELS[detail.rate_type]}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm" data-api-unique-id="bookingdetailview-r90de5815292fc8bf-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                      <span className="text-muted-foreground font-medium" data-api-unique-id="bookingdetailview-rc2a6b8c692bf9e5c-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">Daily Rate</span>
                      <span className="font-semibold text-foreground" data-api-unique-id="bookingdetailview-rf4a510cf4aa88594-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">€{detail.rate_amount.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm" data-api-unique-id="bookingdetailview-r38dfa19b2473c162-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                      <span className="text-muted-foreground font-medium" data-api-unique-id="bookingdetailview-rdb388b285fffedc8-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">Duration</span>
                      <span className="font-semibold text-foreground" data-api-unique-id="bookingdetailview-rcf7cc4215c433432-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">x {detail.total_days} Day(s)</span>
                    </div>
                  </div>

                  <Separator className="bg-border" data-api-unique-id="bookingdetailview-r3c474b32e97b1821-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView" />

                  <div className="space-y-4" data-api-unique-id="bookingdetailview-rcd7a7d03ea9025e0-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                    <div className="flex justify-between items-center text-sm" data-api-unique-id="bookingdetailview-r752c43ce1f8d51d9-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                      <span className="text-muted-foreground font-medium" data-api-unique-id="bookingdetailview-r289186916228c15d-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">Subtotal</span>
                      <span className="font-semibold text-foreground" data-api-unique-id="bookingdetailview-r7d18e5d2dfcf1fc2-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">€{detail.total_price.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm" data-api-unique-id="bookingdetailview-r5b7aa4d5fb2f4330-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                      <span className="text-muted-foreground font-medium" data-api-unique-id="bookingdetailview-r0a448f295311bbec-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">Security Deposit</span>
                      <span className="font-semibold text-primary" data-api-unique-id="bookingdetailview-r35b199dde77a2a9d-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">€{detail.deposit_amount.toFixed(2)}</span>
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-border" data-api-unique-id="bookingdetailview-ra23e60b2fc1bc8e8-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                    <div className="bg-secondary p-5 rounded-lg border border-primary/20" data-api-unique-id="bookingdetailview-r6e2dfabbfbb8ba8f-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                      <div className="flex justify-between items-end" data-api-unique-id="bookingdetailview-r71cb75930ffd9cfc-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                        <span className="text-[10px] font-bold text-primary uppercase tracking-[0.2em]" data-api-unique-id="bookingdetailview-rdad8ecb6037e3069-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">Grand Total</span>
                        <div className="text-right" data-api-unique-id="bookingdetailview-re7c4df6fe84b812a-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                          <span className="text-3xl font-display font-bold text-foreground" data-api-unique-id="bookingdetailview-r7fb29ed5ac42deb6-s2454137159" data-api-unique-page-name="src/backend/components/BookingDetailView">
                            €{detail.total_price.toLocaleString(undefined, {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2
                          })}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

            </div>
          </div>
        </div>
      </section>
    </div>;
};