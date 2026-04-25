'use client'

import React from 'react';
import { 
  Search, 
  Download, 
  User, 
  Mail, 
  Phone, 
  Calendar, 
  MoreHorizontal, 
  Trash2, 
  ChevronLeft, 
  ChevronRight,
  ShieldAlert,
  Info
} from 'lucide-react';
import type { MemberStatus, BookingStatus } from '@/backend/actions/CustomerManagement';
import {
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow,
  Button, 
  Input, 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue,
  Sheet, 
  SheetContent, 
  SheetHeader, 
  SheetTitle, 
  SheetDescription,
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle,
  Badge, 
  Avatar, 
  AvatarImage, 
  AvatarFallback,
  Alert,
  AlertTitle,
  AlertDescription,
  Separator
} from '@/backend/components/ui';
import type { CustomerManagementState, CustomerManagementHandlers } from '@/backend/hooks/useCustomerManagement';
import EditableImg from '@/@base/EditableImg';

// ===== Constants & Mappings =====
const STATUS_LABELS: Record<MemberStatus, string> = {
  ACTIVE: 'Active',
  DISABLED: 'Disabled',
};

const BOOKING_STATUS_LABELS: Record<BookingStatus, string> = {
  PENDING: 'Pending',
  CONFIRMED: 'Confirmed',
  ACTIVE: 'Active',
  COMPLETED: 'Completed',
  CANCELLED: 'Cancelled',
};

interface Props {
  state: CustomerManagementState;
  handlers: CustomerManagementHandlers;
}

export const CustomerManagementView = ({ state, handlers }: Props) => {
  return (
    <div className="min-h-screen bg-background text-foreground font-body pb-12">
      
      {/* 1. Page Header Section */}
      <section data-controller-name="Customer Overview Metrics" className="w-full border-b border-border bg-card/30 backdrop-blur-sm">
        <div className="container mx-auto px-8 py-8">
          <div className="flex flex-col gap-8">
            <div className="flex justify-between items-end">
              <div>
                <h1 className="text-3xl font-display font-semibold tracking-tight text-foreground">Customer Management</h1>
                <p className="text-muted-foreground mt-1 font-header">Manage your elite client base and monitor engagement.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="border-border bg-card shadow-sm">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-header font-medium text-muted-foreground uppercase tracking-wider">Total Customers</CardTitle>
                </CardHeader>
                <CardContent>
                  {state.isListLoading ? (
                    <div className="h-9 w-24 bg-muted animate-pulse rounded" />
                  ) : (
                    <div className="text-3xl font-display font-bold text-primary">{state.totalCount.toLocaleString()}</div>
                  )}
                </CardContent>
              </Card>
              <Card className="border-border bg-card shadow-sm">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-header font-medium text-muted-foreground uppercase tracking-wider">Active Accounts</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-display font-bold text-foreground">
                    {state.listData.filter(i => i.member_status === 'ACTIVE').length || '-'}
                  </div>
                </CardContent>
              </Card>
              <Card className="border-border bg-card shadow-sm">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-header font-medium text-muted-foreground uppercase tracking-wider">Total Bookings</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-display font-bold text-foreground">
                    {state.listData.reduce((acc, curr) => acc + curr.member_totalBookings, 0).toLocaleString()}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Operations Toolbar */}
      <section data-controller-name="Customer Control Toolbar" className="w-full">
        <div className="container mx-auto px-8 pt-8 pb-4">
          <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-lg bg-secondary border border-border">
            <div className="flex flex-wrap items-center gap-3 flex-1 min-w-0">
              <div className="relative w-full max-w-sm">
                <Input
                  className="bg-input border-border h-10 px-4 focus-visible:ring-primary"
                  placeholder="Search by account, name, or email..."
                  value={state.searchInputValue}
                  onChange={(e) => handlers.setSearchInputValue(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handlers.handleSearch()}
                />
              </div>
              <Button 
                onClick={handlers.handleSearch}
                className="bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-6 font-medium transition-all"
              >
                Search
              </Button>
              
              <div className="w-48">
                <Select value={state.statusFilter} onValueChange={handlers.handleStatusFilterChange}>
                  <SelectTrigger className="h-10 bg-input border-border focus:ring-primary">
                    <SelectValue placeholder="All Statuses" />
                  </SelectTrigger>
                  <SelectContent className="rounded-md border-border bg-popover">
                    <SelectItem value="ALL" className="rounded-none">All Statuses</SelectItem>
                    <SelectItem value="ACTIVE" className="rounded-none">{STATUS_LABELS.ACTIVE}</SelectItem>
                    <SelectItem value="DISABLED" className="rounded-none">{STATUS_LABELS.DISABLED}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Button variant="outline" disabled className="h-10 border-border hover:bg-accent hover:text-accent-foreground flex items-center gap-2">
              <Download className="w-4 h-4" />
              Export List
            </Button>
          </div>
        </div>
      </section>

      {/* 3. Main Data Grid Area */}
      <section data-controller-name="Customer Database Table" className="w-full">
        <div className="container mx-auto px-8 pb-8">
          <Card className="border-border bg-card overflow-hidden">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader className="bg-muted/50">
                  <TableRow className="hover:bg-transparent border-b border-border">
                    <TableHead className="py-4 px-6 text-muted-foreground font-header font-semibold uppercase text-xs tracking-wider">Customer</TableHead>
                    <TableHead className="py-4 px-6 text-muted-foreground font-header font-semibold uppercase text-xs tracking-wider">Contact Details</TableHead>
                    <TableHead className="py-4 px-6 text-muted-foreground font-header font-semibold uppercase text-xs tracking-wider">Status</TableHead>
                    <TableHead className="py-4 px-6 text-muted-foreground font-header font-semibold uppercase text-xs tracking-wider text-center">Engagement</TableHead>
                    <TableHead className="py-4 px-6 text-muted-foreground font-header font-semibold uppercase text-xs tracking-wider">Reg. Date</TableHead>
                    <TableHead className="py-4 px-6 text-muted-foreground font-header font-semibold uppercase text-xs tracking-wider text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {state.isListLoading ? (
                    Array.from({ length: 5 }).map((_, i) => (
                      <TableRow key={i} className="border-b border-border/50">
                        <TableCell colSpan={6} className="py-8 text-center">
                          <div className="flex items-center justify-center gap-2 text-muted-foreground">
                            <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                            Synchronizing customer records...
                          </div>
                        </TableCell>
                      </TableRow>
                    ))
                  ) : state.listData.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={6} className="py-12 text-center text-muted-foreground italic">
                        No customer profiles match your current selection.
                      </TableCell>
                    </TableRow>
                  ) : (
                    state.listData.map((item) => (
                      <TableRow key={item.member_id} className="hover:bg-accent/30 transition-colors border-b border-border/50">
                        <TableCell className="py-4 px-6">
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full overflow-hidden border border-border flex-shrink-0">
                               <EditableImg 
                                  propKey={`avatar-${item.member_id}`}
                                  keywords={item.member_avatarUrl || 'user avatar'}
                                  className="w-full h-full object-cover"
                               />
                            </div>
                            <div className="min-w-0">
                              <div className="text-sm font-header font-semibold text-foreground truncate">{item.member_name || 'Anonymous User'}</div>
                              <div className="text-xs text-muted-foreground font-mono">ID: {item.member_account}</div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="py-4 px-6">
                          <div className="space-y-1">
                            <div className="text-xs flex items-center gap-2 text-foreground/80">
                              <Mail className="w-3 h-3" /> {item.member_email}
                            </div>
                            <div className="text-xs flex items-center gap-2 text-muted-foreground">
                              <Phone className="w-3 h-3" /> {item.member_phone || 'Unlisted'}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="py-4 px-6">
                          <Badge 
                            variant={item.member_status === 'ACTIVE' ? 'default' : 'secondary'}
                            className={item.member_status === 'ACTIVE' ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}
                          >
                            {STATUS_LABELS[item.member_status]}
                          </Badge>
                        </TableCell>
                        <TableCell className="py-4 px-6 text-center font-header font-medium text-foreground">
                          {item.member_totalBookings}
                        </TableCell>
                        <TableCell className="py-4 px-6 text-sm text-muted-foreground">
                          {new Date(item.member_createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
                        </TableCell>
                        <TableCell className="py-4 px-6 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <Button 
                              variant="secondary" 
                              size="sm" 
                              className="h-8 bg-secondary text-secondary-foreground hover:bg-accent border border-border"
                              onClick={() => handlers.handleViewProfile(item.member_id)}
                            >
                              View Profile
                            </Button>
                            <Button
                              variant="destructive"
                              size="sm"
                              className="h-8 px-3"
                              disabled={state.isDeleting}
                              onClick={() => handlers.handleDeleteCustomer(item.member_id)}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>

            {/* Pagination Bar */}
            <div className="bg-muted/30 px-6 py-4 flex items-center justify-between border-t border-border">
              <p className="text-sm text-muted-foreground font-header">
                Showing page <span className="text-foreground font-bold">{state.page}</span> of <span className="text-foreground font-bold">{state.totalPages}</span>
              </p>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="h-9 px-4 border-border hover:bg-accent"
                  disabled={state.page <= 1 || state.isListLoading}
                  onClick={() => handlers.setPage(p => p - 1)}
                >
                  <ChevronLeft className="w-4 h-4 mr-1" />
                  Previous
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="h-9 px-4 border-border hover:bg-accent"
                  disabled={state.page >= state.totalPages || state.isListLoading}
                  onClick={() => handlers.setPage(p => p + 1)}
                >
                  Next
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* 4. Customer Detail Drawer */}
      <Sheet open={!!state.params.memberId} onOpenChange={(open) => { if (!open) handlers.handleCloseDrawer(); }}>
        <SheetContent className="w-full sm:max-w-[600px] bg-card border-l border-border p-0 overflow-hidden flex flex-col">
          <SheetHeader className="p-8 border-b border-border bg-muted/20">
            <div className="flex justify-between items-start">
              <div>
                <SheetTitle className="text-2xl font-display font-semibold text-foreground">Customer Profile</SheetTitle>
                <SheetDescription className="text-muted-foreground font-header mt-1">
                  Comprehensive history and identity verification.
                </SheetDescription>
              </div>
            </div>
          </SheetHeader>

          <div className="flex-1 overflow-auto p-8 space-y-8 custom-scrollbar">
            {state.isDetailLoading ? (
              <div className="flex flex-col items-center justify-center py-20 gap-4 text-muted-foreground">
                <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
                <p>Retrieving secure record...</p>
              </div>
            ) : !state.detailData ? (
              <div className="py-20 text-center text-muted-foreground">
                <Info className="w-12 h-12 mx-auto mb-4 opacity-20" />
                <p>Record not found or access denied.</p>
              </div>
            ) : (
              <>
                {/* Profile Intelligence Card */}
                <Card className="border-border bg-secondary overflow-hidden">
                  <CardHeader className="bg-muted/30 border-b border-border py-4">
                    <CardTitle className="text-sm font-header font-semibold uppercase tracking-widest text-muted-foreground">Identity & Core Intelligence</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row gap-6 items-center md:items-start">
                      <div className="w-24 h-24 rounded-2xl overflow-hidden border-2 border-border flex-shrink-0">
                        <EditableImg 
                           propKey={`detail-avatar-${state.detailData.member_id}`}
                           keywords={state.detailData.member_avatarUrl || 'profile'}
                           className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 space-y-4 text-center md:text-left">
                        <div>
                          <div className="flex items-center justify-center md:justify-start gap-3 mb-1">
                            <h3 className="text-xl font-header font-bold text-foreground">{state.detailData.member_name || 'Guest User'}</h3>
                            <Badge className="bg-primary text-primary-foreground font-semibold">
                              {STATUS_LABELS[state.detailData.member_status]}
                            </Badge>
                          </div>
                          <p className="text-sm font-mono text-muted-foreground uppercase">{state.detailData.member_account}</p>
                        </div>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                          <div className="flex items-center gap-3 text-sm text-foreground/90">
                            <Mail className="w-4 h-4 text-primary" />
                            <span className="truncate">{state.detailData.member_email}</span>
                          </div>
                          <div className="flex items-center gap-3 text-sm text-foreground/90">
                            <Phone className="w-4 h-4 text-primary" />
                            <span>{state.detailData.member_phone || 'No Phone'}</span>
                          </div>
                          <div className="flex items-center gap-3 text-sm text-foreground/90">
                            <Calendar className="w-4 h-4 text-primary" />
                            <span>Joined {new Date(state.detailData.member_createdAt).toLocaleDateString()}</span>
                          </div>
                          <div className="flex items-center gap-3 text-sm text-foreground/90">
                            <ShieldAlert className="w-4 h-4 text-primary" />
                            <span>Role: Regular Member</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Booking History Section */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-header font-bold text-foreground">Recent Booking Records</h3>
                    <Badge variant="outline" className="border-border text-muted-foreground">
                      {state.detailData.bookings.length} Total
                    </Badge>
                  </div>
                  
                  {state.detailData.bookings.length === 0 ? (
                    <div className="p-8 border border-dashed border-border rounded-lg text-center text-muted-foreground italic">
                      No transaction history found for this account.
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {state.detailData.bookings.map((booking) => (
                        <Card key={booking.booking_id} className="border-border bg-card hover:bg-accent/20 transition-all cursor-pointer group">
                          <CardContent className="p-4">
                            <div className="flex justify-between items-start mb-3">
                              <div>
                                <div className="text-xs font-mono text-muted-foreground mb-1">REF: {booking.booking_code}</div>
                                <div className="text-base font-header font-semibold text-foreground group-hover:text-primary transition-colors">
                                  {booking.car_modelName}
                                </div>
                              </div>
                              <Badge 
                                variant="outline" 
                                className="border-primary/50 text-primary uppercase text-[10px] tracking-widest px-2"
                              >
                                {BOOKING_STATUS_LABELS[booking.booking_status]}
                              </Badge>
                            </div>
                            
                            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border/50 pt-3">
                              <div className="text-xs text-muted-foreground flex items-center gap-2">
                                <Calendar className="w-3 h-3" />
                                {new Date(booking.booking_pickupDate).toLocaleDateString()} — {new Date(booking.booking_returnDate).toLocaleDateString()}
                              </div>
                              <div className="flex items-center gap-3">
                                <div className="text-sm font-bold text-foreground">€{booking.booking_totalPrice.toFixed(2)}</div>
                                <Button 
                                  size="sm" 
                                  variant="ghost" 
                                  className="h-7 text-xs text-primary hover:text-primary/80 hover:bg-primary/10"
                                  onClick={() => handlers.handleViewBooking(booking.booking_id)}
                                >
                                  Details
                                </Button>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  )}
                </div>

                {/* Danger Zone Section */}
                <Separator className="bg-border/50" />
                <div className="space-y-4">
                  <h3 className="text-lg font-header font-bold text-destructive">Administrative Controls</h3>
                  <div className="p-6 rounded-lg border border-destructive/20 bg-destructive/5 space-y-4">
                    <div className="space-y-1">
                      <p className="text-sm font-semibold text-foreground">Account Termination</p>
                      <p className="text-xs text-muted-foreground">Once deleted, all personal data and loyalty history will be permanently erased. This action cannot be undone.</p>
                    </div>
                    
                    {state.hasActiveBookingsInDetail && (
                      <Alert className="bg-secondary border-border py-3 px-4">
                        <ShieldAlert className="w-4 h-4 text-primary" />
                        <AlertTitle className="text-foreground text-sm font-semibold ml-2">Deletion Restricted</AlertTitle>
                        <AlertDescription className="text-muted-foreground text-xs ml-6">
                          Active bookings detected. Please complete or cancel all active rentals before attempting to delete this account.
                        </AlertDescription>
                      </Alert>
                    )}

                    <Button
                      variant="destructive"
                      className="w-full font-semibold shadow-lg shadow-destructive/20"
                      disabled={state.hasActiveBookingsInDetail || state.isDeleting}
                      onClick={() => handlers.handleDeleteCustomer(state.detailData!.member_id)}
                    >
                      {state.isDeleting ? 'Processing Termination...' : 'Permanently Delete Customer'}
                    </Button>
                  </div>
                </div>
              </>
            )}
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
};

export default CustomerManagementView;
