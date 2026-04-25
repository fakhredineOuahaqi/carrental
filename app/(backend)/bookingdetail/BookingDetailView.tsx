'use client'

import React from 'react'
import { 
  ChevronRight, 
  MapPin, 
  Calendar, 
  Clock, 
  User, 
  Mail, 
  Phone, 
  UserCircle, 
  Car, 
  Settings2, 
  Fuel, 
  Save, 
  AlertCircle,
  FileText,
  Euro,
  ArrowRight
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import EditableImg from '@/@base/EditableImg'
import type { BookingDetailState, BookingDetailHandlers } from '@/backend/hooks/useBookingDetail'

interface Props {
  state: BookingDetailState
  handlers: BookingDetailHandlers
}

export const BookingDetailView = ({ state, handlers }: Props) => {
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
    return (
      <div className="flex items-center justify-center min-h-[400px] w-full bg-background text-muted-foreground font-body">
        <div className="flex flex-col items-center gap-4">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
          <p className="text-sm font-medium tracking-wide uppercase">Loading booking details...</p>
        </div>
      </div>
    );
  }

  if (!detail) {
    return (
      <div className="container mx-auto px-8 py-12">
        <div className="flex items-center gap-3 p-6 rounded-lg bg-accent/50 border border-border text-muted-foreground">
          <AlertCircle className="w-5 h-5 text-destructive" />
          <p className="font-body text-sm">Booking not found or unavailable.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground font-body pb-20">
      {/* SECTION: Header & Breadcrumbs */}
      <section data-controller-name="Booking Administration Header" className="w-full border-b border-border bg-card/30 backdrop-blur-sm">
        <div className="container mx-auto px-8 py-6">
          <nav className="flex items-center gap-2 text-xs font-medium text-muted-foreground uppercase tracking-widest mb-4">
            <span>Bookings</span>
            <ChevronRight className="w-3 h-3" />
            <span className="text-primary">{detail.booking_code}</span>
          </nav>
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-1">
              <h1 className="text-3xl font-display font-semibold tracking-tight">
                Reference: <span className="text-primary">{detail.booking_code}</span>
              </h1>
              <p className="text-sm text-muted-foreground font-medium">
                Manage reservation status, customer data, and financial records
              </p>
            </div>
            <div className="flex items-center gap-3 bg-secondary/50 px-4 py-2 rounded-md border border-border">
              <span className="text-xs font-bold uppercase text-muted-foreground">Current Status</span>
              <Badge variant="outline" className="bg-primary text-primary-foreground border-none px-3 py-1 font-bold">
                {labels.STATUS_LABELS[detail.booking_status]}
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: Main Content Grid */}
      <section data-controller-name="Booking Details Workspace" className="w-full">
        <div className="container mx-auto px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Context & Details (8 Cols) */}
            <div className="lg:col-span-8 space-y-8">
              
              {/* Rental Itinerary Card */}
              <Card className="border-border bg-card overflow-hidden">
                <CardHeader className="border-b border-border py-4">
                  <CardTitle className="text-sm font-header font-bold uppercase tracking-widest flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-primary" />
                    Rental Itinerary
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-12 relative">
                    {/* Visual Route Connector */}
                    <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 items-center justify-center pointer-events-none">
                       <div className="h-[1px] w-24 bg-border relative">
                          <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 bg-background p-1 border border-border rounded-full">
                             <ArrowRight className="w-3 h-3 text-primary" />
                          </div>
                       </div>
                    </div>

                    {/* Pickup Block */}
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-xs font-bold text-primary uppercase tracking-wider">
                        <div className="w-2 h-2 rounded-full bg-primary" />
                        Pickup
                      </div>
                      <div className="space-y-1">
                        <div className="text-xl font-header font-semibold">{formattedPickupDate}</div>
                        <div className="flex items-start gap-2 text-muted-foreground">
                          <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                          <span className="text-sm leading-relaxed">{detail.pickup_location_name}</span>
                        </div>
                        {detail.pickup_is_airport && (
                          <Badge variant="secondary" className="mt-2 text-[10px] font-bold uppercase tracking-tight">Airport Location</Badge>
                        )}
                      </div>
                    </div>

                    {/* Dropoff Block */}
                    <div className="space-y-4 md:pl-12">
                      <div className="flex items-center gap-2 text-xs font-bold text-muted-foreground uppercase tracking-wider">
                        <div className="w-2 h-2 rounded-full bg-muted-foreground" />
                        Dropoff
                      </div>
                      <div className="space-y-1">
                        <div className="text-xl font-header font-semibold">{formattedReturnDate}</div>
                        <div className="flex items-start gap-2 text-muted-foreground">
                          <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                          <span className="text-sm leading-relaxed">{detail.dropoff_location_name}</span>
                        </div>
                        {detail.dropoff_is_airport && (
                          <Badge variant="secondary" className="mt-2 text-[10px] font-bold uppercase tracking-tight">Airport Location</Badge>
                        )}
                      </div>
                    </div>
                  </div>

                  <Separator className="my-8 bg-border" />

                  <div className="flex flex-wrap items-center gap-8">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded bg-secondary">
                        <Clock className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <p className="text-[10px] uppercase font-bold text-muted-foreground">Total Duration</p>
                        <p className="text-sm font-semibold">{detail.total_days} Day(s)</p>
                      </div>
                    </div>
                    {detail.one_way && (
                      <Badge variant="outline" className="border-primary/50 text-primary uppercase text-[10px] py-1 px-3">
                        One-Way Trip
                      </Badge>
                    )}
                  </div>

                  {detail.customer_message && (
                    <div className="mt-8 p-4 rounded-lg bg-accent/30 border border-border">
                      <div className="flex items-center gap-2 text-xs font-bold uppercase text-muted-foreground mb-2">
                        <FileText className="w-3 h-3" />
                        Customer Message
                      </div>
                      <p className="text-sm italic text-foreground leading-relaxed">"{detail.customer_message}"</p>
                    </div>
                  )}
                </CardContent>
              </Card>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Customer Profile Card */}
                <Card className="border-border bg-card flex flex-col h-full">
                  <CardHeader className="border-b border-border py-4">
                    <CardTitle className="text-sm font-header font-bold uppercase tracking-widest flex items-center gap-2">
                      <User className="w-4 h-4 text-primary" />
                      Customer Profile
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-6 flex-grow space-y-5">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-primary border border-border">
                        <UserCircle className="w-8 h-8" />
                      </div>
                      <div>
                        <p className="text-lg font-semibold font-header leading-none mb-1">{detail.customer_name}</p>
                        <p className="text-xs text-muted-foreground font-medium uppercase tracking-tighter">Member: {detail.member_account}</p>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 text-sm">
                        <Mail className="w-4 h-4 text-muted-foreground" />
                        <span className="text-muted-foreground">{detail.customer_email}</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <Phone className="w-4 h-4 text-muted-foreground" />
                        <span className="text-muted-foreground">{detail.customer_phone || 'Not provided'}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Assigned Vehicle Card */}
                <Card className="border-border bg-card flex flex-col h-full overflow-hidden">
                  <CardHeader className="border-b border-border py-4">
                    <CardTitle className="text-sm font-header font-bold uppercase tracking-widest flex items-center gap-2">
                      <Car className="w-4 h-4 text-primary" />
                      Assigned Vehicle
                    </CardTitle>
                  </CardHeader>
                  <div className="relative aspect-[16/9] w-full bg-secondary/50">
                    <EditableImg 
                      propKey="car_primary_image"
                      keywords={detail.car_primary_image_url}
                      description={`${detail.car_model_name} ${detail.car_category_name}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <CardContent className="p-6 flex-grow space-y-4">
                    <div>
                      <h3 className="text-lg font-bold font-header truncate">{detail.car_model_name}</h3>
                      <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">{detail.car_category_name}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-secondary/40 p-2 rounded border border-border flex items-center gap-2">
                        <Settings2 className="w-3.5 h-3.5 text-primary" />
                        <span className="text-[10px] font-bold uppercase truncate">{labels.TRANSMISSION_LABELS[detail.car_transmission]}</span>
                      </div>
                      <div className="bg-secondary/40 p-2 rounded border border-border flex items-center gap-2">
                        <Fuel className="w-3.5 h-3.5 text-primary" />
                        <span className="text-[10px] font-bold uppercase truncate">{labels.FUEL_LABELS[detail.car_fuel_type]}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Internal Admin Notes Card */}
              <Card className="border-border bg-card">
                <CardHeader className="border-b border-border py-4">
                  <CardTitle className="text-sm font-header font-bold uppercase tracking-widest flex items-center gap-2">
                    <FileText className="w-4 h-4 text-primary" />
                    Internal Admin Notes
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <Textarea
                    value={adminNotes}
                    onChange={handlers.handleNotesChange}
                    placeholder="Enter confidential internal observations or operational notes here..."
                    className="min-h-[120px] bg-input border-border focus:ring-primary focus:border-primary resize-none text-sm leading-relaxed"
                    disabled={updating}
                  />
                </CardContent>
                <CardFooter className="bg-secondary/20 border-t border-border py-4 px-6 flex justify-end">
                  <Button 
                    onClick={handlers.handleNotesSave} 
                    disabled={updating}
                    className="bg-primary text-primary-foreground hover:bg-primary/90 transition-all gap-2 px-6"
                  >
                    <Save className="w-4 h-4" />
                    Save Internal Notes
                  </Button>
                </CardFooter>
              </Card>
            </div>

            {/* Right Column: Administration & Financials (4 Cols) */}
            <div className="lg:col-span-4 space-y-8">
              
              {/* Workflow Control Panel */}
              <Card className="border-border bg-card">
                <CardHeader className="border-b border-border py-4 bg-secondary/10">
                  <CardTitle className="text-sm font-header font-bold uppercase tracking-widest flex items-center gap-2">
                    <Settings2 className="w-4 h-4 text-primary" />
                    Workflow Control
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6 space-y-6">
                  <div className="space-y-1">
                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Current Stage</p>
                    <p className="text-lg font-semibold font-header text-primary">{labels.STATUS_LABELS[detail.booking_status]}</p>
                  </div>
                  
                  <Separator className="bg-border" />

                  {isLocked ? (
                    <div className="p-4 rounded-lg bg-destructive/10 border border-destructive/20 flex gap-3 items-start">
                      <AlertCircle className="w-5 h-5 text-destructive mt-0.5 flex-shrink-0" />
                      <p className="text-sm text-destructive font-medium leading-relaxed">
                        This booking is finalized and currently locked for administrative changes.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-2">Available Actions</p>
                      <div className="grid grid-cols-1 gap-2">
                        {availableTransitions.map((status) => (
                          <Button
                            key={status}
                            onClick={() => handlers.handleStatusChange(status)}
                            disabled={updating}
                            variant={status === 'CANCELLED' ? 'destructive' : 'secondary'}
                            className={`w-full justify-center font-bold uppercase tracking-tighter text-xs h-10 border ${
                              status === 'CANCELLED' 
                                ? 'bg-destructive/10 text-destructive hover:bg-destructive hover:text-destructive-foreground' 
                                : 'bg-secondary border-border hover:bg-primary hover:text-primary-foreground'
                            }`}
                          >
                            Set {labels.STATUS_LABELS[status]}
                          </Button>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Pricing Summary Card */}
              <Card className="border-border bg-card overflow-hidden shadow-lg">
                <CardHeader className="border-b border-border py-4 bg-primary/5">
                  <CardTitle className="text-sm font-header font-bold uppercase tracking-widest flex items-center gap-2">
                    <Euro className="w-4 h-4 text-primary" />
                    Pricing Summary
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6 space-y-6">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-muted-foreground font-medium">Rate Type</span>
                      <span className="font-semibold text-foreground uppercase tracking-tight">{labels.RATE_LABELS[detail.rate_type]}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-muted-foreground font-medium">Daily Rate</span>
                      <span className="font-semibold text-foreground">€{detail.rate_amount.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-muted-foreground font-medium">Duration</span>
                      <span className="font-semibold text-foreground">x {detail.total_days} Day(s)</span>
                    </div>
                  </div>

                  <Separator className="bg-border" />

                  <div className="space-y-4">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-muted-foreground font-medium">Subtotal</span>
                      <span className="font-semibold text-foreground">€{detail.total_price.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-muted-foreground font-medium">Security Deposit</span>
                      <span className="font-semibold text-primary">€{detail.deposit_amount.toFixed(2)}</span>
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-border">
                    <div className="bg-secondary p-5 rounded-lg border border-primary/20">
                      <div className="flex justify-between items-end">
                        <span className="text-[10px] font-bold text-primary uppercase tracking-[0.2em]">Grand Total</span>
                        <div className="text-right">
                          <span className="text-3xl font-display font-bold text-foreground">
                            €{detail.total_price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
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
    </div>
  );
}
