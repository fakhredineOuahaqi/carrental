'use client'

import React from 'react';
import type { BookingManagementState, BookingManagementHandlers } from '@/backend/hooks/useBookingManagement';
import type { BookingStatus } from '@/backend/actions/BookingManagement';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Card } from "@/components/ui/card";
import { 
  Download, 
  Search, 
  ChevronLeft, 
  ChevronRight, 
  FileText, 
  ArrowRight,
  Calendar,
  MapPin
} from "lucide-react";
import EditableImg from '@/@base/EditableImg';

interface Props {
  state: BookingManagementState;
  handlers: BookingManagementHandlers;
}

export const BookingManagementView = ({ state, handlers }: Props) => {
  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      {/* Header Section */}
      <section 
        className="w-full border-b border-border bg-card/30 backdrop-blur-sm"
        data-controller-name="Booking Dashboard Header"
      >
        <div className="container mx-auto px-8 py-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-3xl font-display font-semibold tracking-tight text-foreground">
              Booking Management
            </h1>
            <p className="text-muted-foreground text-sm flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              Monitoring {state.total.toLocaleString()} total booking records
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button
              onClick={handlers.handleExport}
              disabled={state.isExporting || state.total === 0}
              variant="outline"
              className="border-primary/20 hover:bg-primary hover:text-primary-foreground transition-all duration-300"
            >
              <Download className="mr-2 h-4 w-4" />
              {state.isExporting ? "Processing..." : "Export CSV Report"}
            </Button>
          </div>
        </div>
      </section>

      {/* Control & Filter Panel */}
      <section 
        className="w-full bg-background"
        data-controller-name="Booking Filters"
      >
        <div className="container mx-auto px-8 py-6 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            {/* Search Area */}
            <div className="flex items-center gap-2 w-full lg:max-w-md">
              <div className="relative flex-1">
                <Input
                  className="h-11 px-4 bg-input border-border focus-visible:ring-primary focus-visible:ring-offset-0 placeholder:text-muted-foreground/50"
                  placeholder="Booking code or customer account..."
                  value={state.localKeyword}
                  onChange={handlers.handleKeywordChange}
                  onKeyDown={handlers.handleKeyDown}
                  onCompositionStart={handlers.onCompositionStart}
                  onCompositionEnd={handlers.onCompositionEnd}
                />
              </div>
              <Button 
                onClick={handlers.executeSearch} 
                variant="secondary"
                className="h-11 px-6 bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground font-medium"
              >
                Search
              </Button>
            </div>

            {/* Status Tabs */}
            <Tabs 
              value={state.paramStatus} 
              onValueChange={handlers.handleStatusChange}
              className="w-full lg:w-auto"
            >
              <TabsList className="bg-secondary p-1 h-11 border border-border">
                {state.STATUS_OPTIONS.map((status) => (
                  <TabsTrigger
                    key={status}
                    value={status}
                    className="px-4 py-2 text-xs font-semibold data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all"
                  >
                    {status === 'ALL' ? 'ALL' : state.STATUS_LABELS[status as BookingStatus]}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </div>
        </div>
      </section>

      {/* Main Table Section */}
      <section 
        className="w-full"
        data-controller-name="Booking Inventory Table"
      >
        <div className="container mx-auto px-8 pb-12">
          <Card className="border border-border bg-card overflow-hidden">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader className="bg-secondary/50">
                  <TableRow className="hover:bg-transparent border-b border-border">
                    <TableHead className="w-[120px] font-header text-muted-foreground py-4">ID</TableHead>
                    <TableHead className="font-header text-muted-foreground">Customer</TableHead>
                    <TableHead className="font-header text-muted-foreground">Vehicle</TableHead>
                    <TableHead className="font-header text-muted-foreground min-w-[300px]">Itinerary</TableHead>
                    <TableHead className="font-header text-muted-foreground">Pricing</TableHead>
                    <TableHead className="font-header text-muted-foreground">Status</TableHead>
                    <TableHead className="font-header text-muted-foreground text-right">Operation</TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {state.isLoading ? (
                    Array.from({ length: 5 }).map((_, i) => (
                      <TableRow key={i} className="animate-pulse">
                        <TableCell colSpan={7} className="h-16 bg-muted/5"></TableCell>
                      </TableRow>
                    ))
                  ) : state.list.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={7} className="h-[400px] text-center">
                        <div className="flex flex-col items-center justify-center space-y-4 opacity-40">
                          <FileText className="h-16 w-16 stroke-1" />
                          <p className="text-lg font-medium">No booking records found.</p>
                          <p className="text-sm">Try adjusting your filters or search keywords.</p>
                        </div>
                      </TableCell>
                    </TableRow>
                  ) : (
                    state.list.map((item) => (
                      <TableRow key={item.booking_id} className="hover:bg-accent/30 transition-colors group">
                        <TableCell className="font-mono text-xs font-semibold text-primary">
                          #{item.booking_code}
                        </TableCell>
                        
                        <TableCell>
                          <div className="flex flex-col">
                            <span className="font-semibold text-foreground">{item.customer_name}</span>
                            <span className="text-xs text-muted-foreground truncate max-w-[180px]">
                              {item.customer_account}
                            </span>
                          </div>
                        </TableCell>
                        
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <div className="w-14 h-10 rounded bg-muted overflow-hidden flex-shrink-0 border border-border">
                              <EditableImg 
                                propKey={`car-${item.booking_id}`}
                                keywords={item.car_image_url || item.car_model_name}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <span className="text-sm font-medium text-foreground truncate max-w-[120px]">
                              {item.car_model_name}
                            </span>
                          </div>
                        </TableCell>
                        
                        <TableCell>
                          <div className="flex items-center gap-4 text-xs">
                            <div className="flex flex-col gap-1">
                              <div className="flex items-center gap-1.5 text-muted-foreground">
                                <Calendar className="h-3 w-3" />
                                <span>{new Date(item.pickup_date).toLocaleDateString()}</span>
                              </div>
                              <div className="flex items-center gap-1.5 font-medium">
                                <MapPin className="h-3 w-3 text-primary" />
                                <span className="truncate max-w-[120px]">{item.pickup_location_name}</span>
                              </div>
                            </div>
                            
                            <ArrowRight className="h-4 w-4 text-muted-foreground/30 flex-shrink-0" />
                            
                            <div className="flex flex-col gap-1">
                              <div className="flex items-center gap-1.5 text-muted-foreground">
                                <Calendar className="h-3 w-3" />
                                <span>{new Date(item.return_date).toLocaleDateString()}</span>
                              </div>
                              <div className="flex items-center gap-1.5 font-medium">
                                <MapPin className="h-3 w-3 text-primary" />
                                <span className="truncate max-w-[120px]">{item.dropoff_location_name}</span>
                              </div>
                            </div>
                          </div>
                        </TableCell>
                        
                        <TableCell>
                          <div className="flex flex-col">
                            <span className="text-lg font-display font-semibold text-foreground">
                              €{item.total_price.toFixed(2)}
                            </span>
                            <span className="text-[10px] text-muted-foreground uppercase tracking-widest">EUR</span>
                          </div>
                        </TableCell>
                        
                        <TableCell>
                          <Badge 
                            variant="outline" 
                            className="bg-accent/50 border-primary/20 text-primary-foreground font-medium rounded-sm"
                          >
                            {state.STATUS_LABELS[item.booking_status]}
                          </Badge>
                        </TableCell>
                        
                        <TableCell className="text-right">
                          <Button 
                            onClick={() => handlers.handleViewDetails(item.booking_id)} 
                            size="sm"
                            className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-md font-semibold h-8"
                          >
                            Details
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>

            {/* Pagination Footer */}
            <div className="flex flex-col md:flex-row items-center justify-between px-6 py-4 border-t border-border bg-secondary/30 gap-4">
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span>
                  Showing <span className="text-foreground font-medium">{state.currentRangeStart}</span> to <span className="text-foreground font-medium">{state.currentRangeEnd}</span> of <span className="text-foreground font-medium">{state.total}</span>
                </span>
                <div className="h-4 w-[1px] bg-border hidden md:block" />
                <div className="flex items-center gap-2">
                  <span className="text-xs">Per page</span>
                  <Select 
                    value={state.pageSize.toString()} 
                    onValueChange={handlers.handlePageSizeChange} 
                    disabled={state.isLoading}
                  >
                    <SelectTrigger className="h-8 w-20 bg-input border-border focus:ring-0">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-popover border-border rounded-none">
                      <SelectItem value="10" className="rounded-none">10</SelectItem>
                      <SelectItem value="20" className="rounded-none">20</SelectItem>
                      <SelectItem value="50" className="rounded-none">50</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                  <Button 
                    onClick={() => handlers.handlePageChange(state.page - 1)} 
                    disabled={state.page <= 1 || state.isLoading}
                    variant="outline"
                    size="icon"
                    className="h-8 w-8 border-border hover:bg-primary hover:text-primary-foreground disabled:opacity-30"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <div className="flex items-center px-4 h-8 bg-secondary border border-border text-xs font-semibold">
                    PAGE {state.page} / {state.totalPages}
                  </div>
                  <Button 
                    onClick={() => handlers.handlePageChange(state.page + 1)} 
                    disabled={state.page >= state.totalPages || state.isLoading}
                    variant="outline"
                    size="icon"
                    className="h-8 w-8 border-border hover:bg-primary hover:text-primary-foreground disabled:opacity-30"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default BookingManagementView;
