'use client';

import React from 'react';
import type { BookingManagementState, BookingManagementHandlers } from '@/backend/hooks/useBookingManagement';
import type { BookingStatus } from '@/backend/actions/BookingManagement';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { Card } from "@/components/ui/card";
import { Download, Search, ChevronLeft, ChevronRight, FileText, ArrowRight, Calendar, MapPin } from "lucide-react";
import EditableImg from '@/@base/EditableImg';
interface Props {
  state: BookingManagementState;
  handlers: BookingManagementHandlers;
}
export const BookingManagementView = ({
  state,
  handlers
}: Props) => {
  return <div className="min-h-screen bg-background text-foreground font-body" data-api-unique-id="bookingmanagementview-r81236e112d92424c-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView">
      {/* Header Section */}
      <section className="w-full border-b border-border bg-card/30 backdrop-blur-sm" data-controller-name="Booking Dashboard Header" data-api-unique-id="bookingmanagementview-rb3a6901efca06f59-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView">
        <div className="container mx-auto px-8 py-8 flex flex-col md:flex-row md:items-center justify-between gap-4" data-api-unique-id="bookingmanagementview-rc7ef6a00e5df6ed1-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView">
          <div className="space-y-1" data-api-unique-id="bookingmanagementview-ra70c407fcad73353-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView">
            <h1 className="text-3xl font-display font-semibold tracking-tight text-foreground" data-api-unique-id="bookingmanagementview-rd616de1fe44c7de3-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView">
              Booking Management
            </h1>
            <p className="text-muted-foreground text-sm flex items-center gap-2" data-api-unique-id="bookingmanagementview-r89bd75356c28aeb7-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" data-api-unique-id="bookingmanagementview-rd757c9b391edfca7-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView" />
              Monitoring {state.total.toLocaleString()} total booking records
            </p>
          </div>
          <div className="flex items-center gap-3" data-api-unique-id="bookingmanagementview-rccda979ee55a0ab7-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView">
            <Button onClick={handlers.handleExport} disabled={state.isExporting || state.total === 0} variant="outline" className="border-primary/20 hover:bg-primary hover:text-primary-foreground transition-all duration-300" data-api-unique-id="bookingmanagementview-r9517967021d092cb-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView">
              <Download className="mr-2 h-4 w-4" data-api-unique-id="bookingmanagementview-r24fa6d8d13cee161-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView" />
              {state.isExporting ? "Processing..." : "Export CSV Report"}
            </Button>
          </div>
        </div>
      </section>

      {/* Control & Filter Panel */}
      <section className="w-full bg-background" data-controller-name="Booking Filters" data-api-unique-id="bookingmanagementview-r75ad323877f02de4-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView">
        <div className="container mx-auto px-8 py-6 space-y-6" data-api-unique-id="bookingmanagementview-rd9d9e6d7428ea3a5-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6" data-api-unique-id="bookingmanagementview-ra8c5df8ed189d3af-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView">
            {/* Search Area */}
            <div className="flex items-center gap-2 w-full lg:max-w-md" data-api-unique-id="bookingmanagementview-r257f6339f1bc13b6-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView">
              <div className="relative flex-1" data-api-unique-id="bookingmanagementview-r7caef2e889e4ec2f-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView">
                <Input className="h-11 px-4 bg-input border-border focus-visible:ring-primary focus-visible:ring-offset-0 placeholder:text-muted-foreground/50" placeholder="Booking code or customer account..." value={state.localKeyword} onChange={handlers.handleKeywordChange} onKeyDown={handlers.handleKeyDown} onCompositionStart={handlers.onCompositionStart} onCompositionEnd={handlers.onCompositionEnd} data-api-unique-id="bookingmanagementview-r422ff0e39a0755ac-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView" />
              </div>
              <Button onClick={handlers.executeSearch} variant="secondary" className="h-11 px-6 bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground font-medium" data-api-unique-id="bookingmanagementview-rcbea1ae24e3ed06c-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView">
                Search
              </Button>
            </div>

            {/* Status Tabs */}
            <Tabs value={state.paramStatus} onValueChange={handlers.handleStatusChange} className="w-full lg:w-auto" data-api-unique-id="bookingmanagementview-r4c7ee0da879ed68e-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView">
              <TabsList className="bg-secondary p-1 h-11 border border-border" data-api-unique-id="bookingmanagementview-r51b4931fa577c4fc-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView">
                {state.STATUS_OPTIONS.map((status, index) => <TabsTrigger key={status} value={status} className="px-4 py-2 text-xs font-semibold data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all" data-api-unique-id="bookingmanagementview-r7023ba075e843b2f-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView" data-api-in-loop="1">
                    {status === 'ALL' ? 'ALL' : state.STATUS_LABELS[status as BookingStatus]}
                  </TabsTrigger>)}
              </TabsList>
            </Tabs>
          </div>
        </div>
      </section>

      {/* Main Table Section */}
      <section className="w-full" data-controller-name="Booking Inventory Table" data-api-unique-id="bookingmanagementview-rfa6141eedf26ca6a-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView">
        <div className="container mx-auto px-8 pb-12" data-api-unique-id="bookingmanagementview-rbf3bd14583b37f91-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView">
          <Card className="border border-border bg-card overflow-hidden" data-api-unique-id="bookingmanagementview-raf45c4b4dc30e500-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView">
            <div className="overflow-x-auto" data-api-unique-id="bookingmanagementview-r1c017661dff9c831-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView">
              <Table data-api-unique-id="bookingmanagementview-r6bd49048f6011f3c-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView">
                <TableHeader className="bg-secondary/50" data-api-unique-id="bookingmanagementview-r8ecb4ada497c3f3e-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView">
                  <TableRow className="hover:bg-transparent border-b border-border" data-api-unique-id="bookingmanagementview-r2d29a6e1f6034849-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView">
                    <TableHead className="w-[120px] font-header text-muted-foreground py-4" data-api-unique-id="bookingmanagementview-r1b857df97cbfe767-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView">ID</TableHead>
                    <TableHead className="font-header text-muted-foreground" data-api-unique-id="bookingmanagementview-r04d83442f169b884-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView">Customer</TableHead>
                    <TableHead className="font-header text-muted-foreground" data-api-unique-id="bookingmanagementview-r3fdba60b33bbc94c-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView">Vehicle</TableHead>
                    <TableHead className="font-header text-muted-foreground min-w-[300px]" data-api-unique-id="bookingmanagementview-rff862f9972a5c292-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView">Itinerary</TableHead>
                    <TableHead className="font-header text-muted-foreground" data-api-unique-id="bookingmanagementview-r713c6256c30df490-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView">Pricing</TableHead>
                    <TableHead className="font-header text-muted-foreground" data-api-unique-id="bookingmanagementview-rb35b72232c87d8e2-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView">Status</TableHead>
                    <TableHead className="font-header text-muted-foreground text-right" data-api-unique-id="bookingmanagementview-r76568719ccb2086e-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView">Operation</TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody data-api-unique-id="bookingmanagementview-r789414851f13c900-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView">
                  {state.isLoading ? Array.from({
                  length: 5
                }).map((_, index) => <TableRow key={index} className="animate-pulse" data-api-unique-id="bookingmanagementview-r4f58fda7ae20bc70-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView" data-api-in-loop="1">
                        <TableCell colSpan={7} className="h-16 bg-muted/5" data-api-unique-id="bookingmanagementview-rbc751493520c6c6c-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView" data-api-in-loop="1"></TableCell>
                      </TableRow>) : state.list.length === 0 ? <TableRow data-api-unique-id="bookingmanagementview-r49178fb704cd430f-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView">
                      <TableCell colSpan={7} className="h-[400px] text-center" data-api-unique-id="bookingmanagementview-r0f0efa9ab084e36e-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView">
                        <div className="flex flex-col items-center justify-center space-y-4 opacity-40" data-api-unique-id="bookingmanagementview-ra7d303c71651dd27-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView">
                          <FileText className="h-16 w-16 stroke-1" data-api-unique-id="bookingmanagementview-r746f2353beb59973-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView" />
                          <p className="text-lg font-medium" data-api-unique-id="bookingmanagementview-r017542db6f446660-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView">No booking records found.</p>
                          <p className="text-sm" data-api-unique-id="bookingmanagementview-r9985dcdc125f9ed7-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView">Try adjusting your filters or search keywords.</p>
                        </div>
                      </TableCell>
                    </TableRow> : state.list.map((item, index) => <TableRow key={item.booking_id} className="hover:bg-accent/30 transition-colors group" data-api-unique-id="bookingmanagementview-r92e8e6fdadcfdd44-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView" data-api-in-loop="1">
                        <TableCell className="font-mono text-xs font-semibold text-primary" data-api-unique-id="bookingmanagementview-rba54226d46b2bbb9-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView" data-api-in-loop="1">
                          #{item.booking_code}
                        </TableCell>
                        
                        <TableCell data-api-unique-id="bookingmanagementview-r7f52b56425af4a0b-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView" data-api-in-loop="1">
                          <div className="flex flex-col" data-api-unique-id="bookingmanagementview-rdbbca9c72778d414-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView" data-api-in-loop="1">
                            <span className="font-semibold text-foreground" data-api-unique-id="bookingmanagementview-r4d1fe6450fe77a37-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView" data-api-in-loop="1">{item.customer_name}</span>
                            <span className="text-xs text-muted-foreground truncate max-w-[180px]" data-api-unique-id="bookingmanagementview-r1bd90166ed9d5d1c-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView" data-api-in-loop="1">
                              {item.customer_account}
                            </span>
                          </div>
                        </TableCell>
                        
                        <TableCell data-api-unique-id="bookingmanagementview-r201e5a2cb2962ec2-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView" data-api-in-loop="1">
                          <div className="flex items-center gap-3" data-api-unique-id="bookingmanagementview-r9c7e9553636a40af-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView" data-api-in-loop="1">
                            <div className="w-14 h-10 rounded bg-muted overflow-hidden flex-shrink-0 border border-border" data-api-unique-id="bookingmanagementview-r51c687af3d7f754a-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView" data-api-in-loop="1">
                              <EditableImg propKey={`car-${item.booking_id}`} keywords={item.car_image_url || item.car_model_name} className="w-full h-full object-cover" data-api-unique-id="bookingmanagementview-rc19256bce87bf280-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView" data-api-in-loop="1" />
                            </div>
                            <span className="text-sm font-medium text-foreground truncate max-w-[120px]" data-api-unique-id="bookingmanagementview-r18696a6eb7e08a20-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView" data-api-in-loop="1">
                              {item.car_model_name}
                            </span>
                          </div>
                        </TableCell>
                        
                        <TableCell data-api-unique-id="bookingmanagementview-r0fb4180250aa4e1c-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView" data-api-in-loop="1">
                          <div className="flex items-center gap-4 text-xs" data-api-unique-id="bookingmanagementview-r4e1b51c9614eecc0-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView" data-api-in-loop="1">
                            <div className="flex flex-col gap-1" data-api-unique-id="bookingmanagementview-rd009ca2d3fea3bf9-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView" data-api-in-loop="1">
                              <div className="flex items-center gap-1.5 text-muted-foreground" data-api-unique-id="bookingmanagementview-r1e0b6c3e0db4c4db-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView" data-api-in-loop="1">
                                <Calendar className="h-3 w-3" data-api-unique-id="bookingmanagementview-r7a2b4e43b5076639-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView" data-api-in-loop="1" />
                                <span data-api-unique-id="bookingmanagementview-rdefecb2e4cfb157a-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView" data-api-in-loop="1">{new Date(item.pickup_date).toLocaleDateString()}</span>
                              </div>
                              <div className="flex items-center gap-1.5 font-medium" data-api-unique-id="bookingmanagementview-r060a8338d9092393-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView" data-api-in-loop="1">
                                <MapPin className="h-3 w-3 text-primary" data-api-unique-id="bookingmanagementview-r4c5035018085f34c-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView" data-api-in-loop="1" />
                                <span className="truncate max-w-[120px]" data-api-unique-id="bookingmanagementview-rbd0543694ea2a9f1-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView" data-api-in-loop="1">{item.pickup_location_name}</span>
                              </div>
                            </div>
                            
                            <ArrowRight className="h-4 w-4 text-muted-foreground/30 flex-shrink-0" data-api-unique-id="bookingmanagementview-r1901153a81d7ed85-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView" data-api-in-loop="1" />
                            
                            <div className="flex flex-col gap-1" data-api-unique-id="bookingmanagementview-r098210d01baf73b3-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView" data-api-in-loop="1">
                              <div className="flex items-center gap-1.5 text-muted-foreground" data-api-unique-id="bookingmanagementview-r364cb5807ea3eb4b-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView" data-api-in-loop="1">
                                <Calendar className="h-3 w-3" data-api-unique-id="bookingmanagementview-r39d82723bc28f408-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView" data-api-in-loop="1" />
                                <span data-api-unique-id="bookingmanagementview-ra80ca6f466346d71-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView" data-api-in-loop="1">{new Date(item.return_date).toLocaleDateString()}</span>
                              </div>
                              <div className="flex items-center gap-1.5 font-medium" data-api-unique-id="bookingmanagementview-rbe223c4f6027b57e-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView" data-api-in-loop="1">
                                <MapPin className="h-3 w-3 text-primary" data-api-unique-id="bookingmanagementview-rbe2935bf953e588d-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView" data-api-in-loop="1" />
                                <span className="truncate max-w-[120px]" data-api-unique-id="bookingmanagementview-rc38ce2c7d043480f-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView" data-api-in-loop="1">{item.dropoff_location_name}</span>
                              </div>
                            </div>
                          </div>
                        </TableCell>
                        
                        <TableCell data-api-unique-id="bookingmanagementview-r3509c59d5864dfb0-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView" data-api-in-loop="1">
                          <div className="flex flex-col" data-api-unique-id="bookingmanagementview-rcc0885022c9bf39b-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView" data-api-in-loop="1">
                            <span className="text-lg font-display font-semibold text-foreground" data-api-unique-id="bookingmanagementview-r6b45b3ef29e1909b-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView" data-api-in-loop="1">
                              €{item.total_price.toFixed(2)}
                            </span>
                            <span className="text-[10px] text-muted-foreground uppercase tracking-widest" data-api-unique-id="bookingmanagementview-r529ad448015d6cbe-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView" data-api-in-loop="1">EUR</span>
                          </div>
                        </TableCell>
                        
                        <TableCell data-api-unique-id="bookingmanagementview-r47e12fd560acfbec-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView" data-api-in-loop="1">
                          <Badge variant="outline" className="bg-accent/50 border-primary/20 text-primary-foreground font-medium rounded-sm" data-api-unique-id="bookingmanagementview-r5699f71c031f77e5-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView" data-api-in-loop="1">
                            {state.STATUS_LABELS[item.booking_status]}
                          </Badge>
                        </TableCell>
                        
                        <TableCell className="text-right" data-api-unique-id="bookingmanagementview-r65737286bc243d7a-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView" data-api-in-loop="1">
                          <Button onClick={() => handlers.handleViewDetails(item.booking_id)} size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-md font-semibold h-8" data-api-unique-id="bookingmanagementview-r7f66784841552264-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView" data-api-in-loop="1">
                            Details
                          </Button>
                        </TableCell>
                      </TableRow>)}
                </TableBody>
              </Table>
            </div>

            {/* Pagination Footer */}
            <div className="flex flex-col md:flex-row items-center justify-between px-6 py-4 border-t border-border bg-secondary/30 gap-4" data-api-unique-id="bookingmanagementview-rda92af0b44232c81-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView">
              <div className="flex items-center gap-4 text-sm text-muted-foreground" data-api-unique-id="bookingmanagementview-r567d1afacfb70341-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView">
                <span data-api-unique-id="bookingmanagementview-r1e9dfb3d75196ece-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView">
                  Showing <span className="text-foreground font-medium" data-api-unique-id="bookingmanagementview-r504d80476e4b6001-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView">{state.currentRangeStart}</span> to <span className="text-foreground font-medium" data-api-unique-id="bookingmanagementview-r2578b9abcccd4d08-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView">{state.currentRangeEnd}</span> of <span className="text-foreground font-medium" data-api-unique-id="bookingmanagementview-r24d2612bacfb0405-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView">{state.total}</span>
                </span>
                <div className="h-4 w-[1px] bg-border hidden md:block" data-api-unique-id="bookingmanagementview-rd2a9b72a7a545a19-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView" />
                <div className="flex items-center gap-2" data-api-unique-id="bookingmanagementview-rb170b4673e387fbd-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView">
                  <span className="text-xs" data-api-unique-id="bookingmanagementview-r0e4a0e75eee9cd08-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView">Per page</span>
                  <Select value={state.pageSize.toString()} onValueChange={handlers.handlePageSizeChange} disabled={state.isLoading} data-api-unique-id="bookingmanagementview-r43a9252a8e4343d7-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView">
                    <SelectTrigger className="h-8 w-20 bg-input border-border focus:ring-0" data-api-unique-id="bookingmanagementview-rc96360132bd15ed3-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView">
                      <SelectValue data-api-unique-id="bookingmanagementview-rce2090d3256e068d-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView" />
                    </SelectTrigger>
                    <SelectContent className="bg-popover border-border rounded-none" data-api-unique-id="bookingmanagementview-r5818294065eafef7-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView">
                      <SelectItem value="10" className="rounded-none" data-api-unique-id="bookingmanagementview-r03ce3f0b668d7ed5-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView">10</SelectItem>
                      <SelectItem value="20" className="rounded-none" data-api-unique-id="bookingmanagementview-r13edec4f78676a9b-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView">20</SelectItem>
                      <SelectItem value="50" className="rounded-none" data-api-unique-id="bookingmanagementview-r2eddaa371fb0f133-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView">50</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex items-center gap-4" data-api-unique-id="bookingmanagementview-r3b989923761756a2-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView">
                <div className="flex items-center gap-1" data-api-unique-id="bookingmanagementview-r97c577f4e642bc6d-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView">
                  <Button onClick={() => handlers.handlePageChange(state.page - 1)} disabled={state.page <= 1 || state.isLoading} variant="outline" size="icon" className="h-8 w-8 border-border hover:bg-primary hover:text-primary-foreground disabled:opacity-30" data-api-unique-id="bookingmanagementview-r0484aead9589804a-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView">
                    <ChevronLeft className="h-4 w-4" data-api-unique-id="bookingmanagementview-rc5682de292f0973c-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView" />
                  </Button>
                  <div className="flex items-center px-4 h-8 bg-secondary border border-border text-xs font-semibold" data-api-unique-id="bookingmanagementview-r79ce4d794123858e-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView">
                    PAGE {state.page} / {state.totalPages}
                  </div>
                  <Button onClick={() => handlers.handlePageChange(state.page + 1)} disabled={state.page >= state.totalPages || state.isLoading} variant="outline" size="icon" className="h-8 w-8 border-border hover:bg-primary hover:text-primary-foreground disabled:opacity-30" data-api-unique-id="bookingmanagementview-rc37c722186da9736-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView">
                    <ChevronRight className="h-4 w-4" data-api-unique-id="bookingmanagementview-r7db694da171bd59d-s3323465312" data-api-unique-page-name="src/backend/components/BookingManagementView" />
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </div>;
};
export default BookingManagementView;