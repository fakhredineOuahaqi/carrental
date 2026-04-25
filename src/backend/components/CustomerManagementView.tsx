'use client';

import React from 'react';
import { Search, Download, User, Mail, Phone, Calendar, MoreHorizontal, Trash2, ChevronLeft, ChevronRight, ShieldAlert, Info } from 'lucide-react';
import type { MemberStatus, BookingStatus } from '@/backend/actions/CustomerManagement';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow, Button, Input, Select, SelectContent, SelectItem, SelectTrigger, SelectValue, Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, Card, CardContent, CardHeader, CardTitle, Badge, Avatar, AvatarImage, AvatarFallback, Alert, AlertTitle, AlertDescription, Separator } from '@/backend/components/ui';
import type { CustomerManagementState, CustomerManagementHandlers } from '@/backend/hooks/useCustomerManagement';
import EditableImg from '@/@base/EditableImg';

// ===== Constants & Mappings =====
const STATUS_LABELS: Record<MemberStatus, string> = {
  ACTIVE: 'Active',
  DISABLED: 'Disabled'
};
const BOOKING_STATUS_LABELS: Record<BookingStatus, string> = {
  PENDING: 'Pending',
  CONFIRMED: 'Confirmed',
  ACTIVE: 'Active',
  COMPLETED: 'Completed',
  CANCELLED: 'Cancelled'
};
interface Props {
  state: CustomerManagementState;
  handlers: CustomerManagementHandlers;
}
export const CustomerManagementView = ({
  state,
  handlers
}: Props) => {
  return <div className="min-h-screen bg-background text-foreground font-body pb-12" data-api-unique-id="customermanagementview-r86d39aeb056d774e-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
      
      {/* 1. Page Header Section */}
      <section data-controller-name="Customer Overview Metrics" className="w-full border-b border-border bg-card/30 backdrop-blur-sm" data-api-unique-id="customermanagementview-r39ae13d237c031d0-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
        <div className="container mx-auto px-8 py-8" data-api-unique-id="customermanagementview-rdd4c10cc7838c315-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
          <div className="flex flex-col gap-8" data-api-unique-id="customermanagementview-r5560f816a9c9d208-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
            <div className="flex justify-between items-end" data-api-unique-id="customermanagementview-rb305e6cad864292e-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
              <div data-api-unique-id="customermanagementview-r524cb382617b3e1b-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                <h1 className="text-3xl font-display font-semibold tracking-tight text-foreground" data-api-unique-id="customermanagementview-r1047beaa62c7fd00-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">Customer Management</h1>
                <p className="text-muted-foreground mt-1 font-header" data-api-unique-id="customermanagementview-r1e6130fc70a89125-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">Manage your elite client base and monitor engagement.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6" data-api-unique-id="customermanagementview-r6e3497a094c2480c-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
              <Card className="border-border bg-card shadow-sm" data-api-unique-id="customermanagementview-rd056884bebcaf587-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                <CardHeader className="pb-2" data-api-unique-id="customermanagementview-r4aedd0a171f278f1-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                  <CardTitle className="text-sm font-header font-medium text-muted-foreground uppercase tracking-wider" data-api-unique-id="customermanagementview-r05e9fe74f49f5263-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">Total Customers</CardTitle>
                </CardHeader>
                <CardContent data-api-unique-id="customermanagementview-rf1ce6aabe0dd131f-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                  {state.isListLoading ? <div className="h-9 w-24 bg-muted animate-pulse rounded" data-api-unique-id="customermanagementview-rf9a30ffe6b9c4c56-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView" /> : <div className="text-3xl font-display font-bold text-primary" data-api-unique-id="customermanagementview-r03fc6a1cb63ecbb9-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">{state.totalCount.toLocaleString()}</div>}
                </CardContent>
              </Card>
              <Card className="border-border bg-card shadow-sm" data-api-unique-id="customermanagementview-r6e77b8aa024cfaa9-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                <CardHeader className="pb-2" data-api-unique-id="customermanagementview-rb5288af621c44adb-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                  <CardTitle className="text-sm font-header font-medium text-muted-foreground uppercase tracking-wider" data-api-unique-id="customermanagementview-r3efca505a27748e9-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">Active Accounts</CardTitle>
                </CardHeader>
                <CardContent data-api-unique-id="customermanagementview-rebcff9abf23d77f7-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                  <div className="text-3xl font-display font-bold text-foreground" data-api-unique-id="customermanagementview-r2eec5f91da9a7d5f-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                    {state.listData.filter(i => i.member_status === 'ACTIVE').length || '-'}
                  </div>
                </CardContent>
              </Card>
              <Card className="border-border bg-card shadow-sm" data-api-unique-id="customermanagementview-rab1ea413c4e2e54b-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                <CardHeader className="pb-2" data-api-unique-id="customermanagementview-rc2595f58ea7ff9ec-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                  <CardTitle className="text-sm font-header font-medium text-muted-foreground uppercase tracking-wider" data-api-unique-id="customermanagementview-r038bfa22689276aa-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">Total Bookings</CardTitle>
                </CardHeader>
                <CardContent data-api-unique-id="customermanagementview-rf0b800f057052bcc-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                  <div className="text-3xl font-display font-bold text-foreground" data-api-unique-id="customermanagementview-r6f5849c68a633444-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                    {state.listData.reduce((acc, curr) => acc + curr.member_totalBookings, 0).toLocaleString()}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Operations Toolbar */}
      <section data-controller-name="Customer Control Toolbar" className="w-full" data-api-unique-id="customermanagementview-r1e9264ecf07f290c-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
        <div className="container mx-auto px-8 pt-8 pb-4" data-api-unique-id="customermanagementview-r1891ca38904edee0-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
          <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-lg bg-secondary border border-border" data-api-unique-id="customermanagementview-ra8035d03c6b2d3cf-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
            <div className="flex flex-wrap items-center gap-3 flex-1 min-w-0" data-api-unique-id="customermanagementview-r52d086cb53769c51-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
              <div className="relative w-full max-w-sm" data-api-unique-id="customermanagementview-ra1a563aed578709e-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                <Input className="bg-input border-border h-10 px-4 focus-visible:ring-primary" placeholder="Search by account, name, or email..." value={state.searchInputValue} onChange={e => handlers.setSearchInputValue(e.target.value)} onKeyDown={e => e.key === 'Enter' && handlers.handleSearch()} data-api-unique-id="customermanagementview-r87b28dd2a81a80e0-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView" />
              </div>
              <Button onClick={handlers.handleSearch} className="bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-6 font-medium transition-all" data-api-unique-id="customermanagementview-r33d6df372f8d6f2e-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                Search
              </Button>
              
              <div className="w-48" data-api-unique-id="customermanagementview-r1709deef5c3fa2a1-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                <Select value={state.statusFilter} onValueChange={handlers.handleStatusFilterChange} data-api-unique-id="customermanagementview-r0142b63fb5ff09cd-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                  <SelectTrigger className="h-10 bg-input border-border focus:ring-primary" data-api-unique-id="customermanagementview-r08c60f01d5a8b1fc-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                    <SelectValue placeholder="All Statuses" data-api-unique-id="customermanagementview-r8e51fa0f34362af8-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView" />
                  </SelectTrigger>
                  <SelectContent className="rounded-md border-border bg-popover" data-api-unique-id="customermanagementview-r03c60742928aa849-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                    <SelectItem value="ALL" className="rounded-none" data-api-unique-id="customermanagementview-r3ec97a20e67ec5e1-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">All Statuses</SelectItem>
                    <SelectItem value="ACTIVE" className="rounded-none" data-api-unique-id="customermanagementview-r2b29f477134db685-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">{STATUS_LABELS.ACTIVE}</SelectItem>
                    <SelectItem value="DISABLED" className="rounded-none" data-api-unique-id="customermanagementview-rabc6c6d42c1bb2c1-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">{STATUS_LABELS.DISABLED}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Button variant="outline" disabled className="h-10 border-border hover:bg-accent hover:text-accent-foreground flex items-center gap-2" data-api-unique-id="customermanagementview-r5089accea096d1db-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
              <Download className="w-4 h-4" data-api-unique-id="customermanagementview-r01e6e73fa30740bf-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView" />
              Export List
            </Button>
          </div>
        </div>
      </section>

      {/* 3. Main Data Grid Area */}
      <section data-controller-name="Customer Database Table" className="w-full" data-api-unique-id="customermanagementview-r406237de3f4f5f44-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
        <div className="container mx-auto px-8 pb-8" data-api-unique-id="customermanagementview-r53b2f7e2dc5011e6-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
          <Card className="border-border bg-card overflow-hidden" data-api-unique-id="customermanagementview-r55f0c5235d970b37-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
            <div className="overflow-x-auto" data-api-unique-id="customermanagementview-r22ef0cf69786ca81-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
              <Table data-api-unique-id="customermanagementview-r230cdd10e049423a-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                <TableHeader className="bg-muted/50" data-api-unique-id="customermanagementview-r24a1dc9f7c6cfd75-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                  <TableRow className="hover:bg-transparent border-b border-border" data-api-unique-id="customermanagementview-rd1fe3b26373c10ea-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                    <TableHead className="py-4 px-6 text-muted-foreground font-header font-semibold uppercase text-xs tracking-wider" data-api-unique-id="customermanagementview-r1e481dda701ffb64-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">Customer</TableHead>
                    <TableHead className="py-4 px-6 text-muted-foreground font-header font-semibold uppercase text-xs tracking-wider" data-api-unique-id="customermanagementview-r182691a5de82a61c-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">Contact Details</TableHead>
                    <TableHead className="py-4 px-6 text-muted-foreground font-header font-semibold uppercase text-xs tracking-wider" data-api-unique-id="customermanagementview-r431ed273533b74ed-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">Status</TableHead>
                    <TableHead className="py-4 px-6 text-muted-foreground font-header font-semibold uppercase text-xs tracking-wider text-center" data-api-unique-id="customermanagementview-r1e96a05e309e13af-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">Engagement</TableHead>
                    <TableHead className="py-4 px-6 text-muted-foreground font-header font-semibold uppercase text-xs tracking-wider" data-api-unique-id="customermanagementview-r82cd8b3963545ba8-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">Reg. Date</TableHead>
                    <TableHead className="py-4 px-6 text-muted-foreground font-header font-semibold uppercase text-xs tracking-wider text-right" data-api-unique-id="customermanagementview-r93539f106541e7b1-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody data-api-unique-id="customermanagementview-r510f931b42153f55-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                  {state.isListLoading ? Array.from({
                  length: 5
                }).map((_, index) => <TableRow key={index} className="border-b border-border/50" data-api-unique-id="customermanagementview-r6cc2da904e42d83d-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1">
                        <TableCell colSpan={6} className="py-8 text-center" data-api-unique-id="customermanagementview-r03b55e8702423848-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1">
                          <div className="flex items-center justify-center gap-2 text-muted-foreground" data-api-unique-id="customermanagementview-r1fb8668cd285d37e-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1">
                            <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" data-api-unique-id="customermanagementview-rb6799dc620ef26b1-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1" />
                            Synchronizing customer records...
                          </div>
                        </TableCell>
                      </TableRow>) : state.listData.length === 0 ? <TableRow data-api-unique-id="customermanagementview-r6f3399fe5a72c277-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                      <TableCell colSpan={6} className="py-12 text-center text-muted-foreground italic" data-api-unique-id="customermanagementview-r91983afe60512277-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                        No customer profiles match your current selection.
                      </TableCell>
                    </TableRow> : state.listData.map((item, index) => <TableRow key={item.member_id} className="hover:bg-accent/30 transition-colors border-b border-border/50" data-api-unique-id="customermanagementview-rccde89c597feb1da-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1">
                        <TableCell className="py-4 px-6" data-api-unique-id="customermanagementview-rc04e823caedb54db-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1">
                          <div className="flex items-center gap-4" data-api-unique-id="customermanagementview-rf555cda53b19b739-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1">
                            <div className="w-10 h-10 rounded-full overflow-hidden border border-border flex-shrink-0" data-api-unique-id="customermanagementview-rf5478ec2b55fd831-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1">
                               <EditableImg propKey={`avatar-${item.member_id}`} keywords={item.member_avatarUrl || 'user avatar'} className="w-full h-full object-cover" data-api-unique-id="customermanagementview-r7e6f9be425bafeac-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1" />
                            </div>
                            <div className="min-w-0" data-api-unique-id="customermanagementview-rf4526ff20f55ea62-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1">
                              <div className="text-sm font-header font-semibold text-foreground truncate" data-api-unique-id="customermanagementview-r61acf9ed2cba6cb0-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1">{item.member_name || 'Anonymous User'}</div>
                              <div className="text-xs text-muted-foreground font-mono" data-api-unique-id="customermanagementview-r71c0d92595270813-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1">ID: {item.member_account}</div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="py-4 px-6" data-api-unique-id="customermanagementview-r6b3dcd4e6fd43013-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1">
                          <div className="space-y-1" data-api-unique-id="customermanagementview-r383e0a1c13e95de8-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1">
                            <div className="text-xs flex items-center gap-2 text-foreground/80" data-api-unique-id="customermanagementview-r32b02dc26218625a-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1">
                              <Mail className="w-3 h-3" data-api-unique-id="customermanagementview-r576a17443ad1e00d-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1" /> {item.member_email}
                            </div>
                            <div className="text-xs flex items-center gap-2 text-muted-foreground" data-api-unique-id="customermanagementview-rf4dc1b6c8f5cdf60-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1">
                              <Phone className="w-3 h-3" data-api-unique-id="customermanagementview-r57919f951bb93a64-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1" /> {item.member_phone || 'Unlisted'}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="py-4 px-6" data-api-unique-id="customermanagementview-reb41ffcbd8214061-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1">
                          <Badge variant={item.member_status === 'ACTIVE' ? 'default' : 'secondary'} className={item.member_status === 'ACTIVE' ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'} data-api-unique-id="customermanagementview-r81f73319a2b48e55-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1">
                            {STATUS_LABELS[item.member_status]}
                          </Badge>
                        </TableCell>
                        <TableCell className="py-4 px-6 text-center font-header font-medium text-foreground" data-api-unique-id="customermanagementview-rcd07e9d5e5d94e01-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1">
                          {item.member_totalBookings}
                        </TableCell>
                        <TableCell className="py-4 px-6 text-sm text-muted-foreground" data-api-unique-id="customermanagementview-rbbdf86b302fa1ac0-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1">
                          {new Date(item.member_createdAt).toLocaleDateString(undefined, {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric'
                    })}
                        </TableCell>
                        <TableCell className="py-4 px-6 text-right" data-api-unique-id="customermanagementview-r0dba459e8cbced4e-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1">
                          <div className="flex items-center justify-end gap-2" data-api-unique-id="customermanagementview-r715d170fb8877ce8-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1">
                            <Button variant="secondary" size="sm" className="h-8 bg-secondary text-secondary-foreground hover:bg-accent border border-border" onClick={() => handlers.handleViewProfile(item.member_id)} data-api-unique-id="customermanagementview-rc7eb2e18186dd476-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1">
                              View Profile
                            </Button>
                            <Button variant="destructive" size="sm" className="h-8 px-3" disabled={state.isDeleting} onClick={() => handlers.handleDeleteCustomer(item.member_id)} data-api-unique-id="customermanagementview-rf88024e7332be93d-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1">
                              <Trash2 className="w-4 h-4" data-api-unique-id="customermanagementview-r3db3523943a5d0e0-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>)}
                </TableBody>
              </Table>
            </div>

            {/* Pagination Bar */}
            <div className="bg-muted/30 px-6 py-4 flex items-center justify-between border-t border-border" data-api-unique-id="customermanagementview-r41b6c62f5385c969-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
              <p className="text-sm text-muted-foreground font-header" data-api-unique-id="customermanagementview-r0cccc31d6987ef39-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                Showing page <span className="text-foreground font-bold" data-api-unique-id="customermanagementview-rd017f58dd9d12778-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">{state.page}</span> of <span className="text-foreground font-bold" data-api-unique-id="customermanagementview-re409af5d364b430b-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">{state.totalPages}</span>
              </p>
              <div className="flex gap-2" data-api-unique-id="customermanagementview-r5acfa5a50efd49b6-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                <Button variant="outline" size="sm" className="h-9 px-4 border-border hover:bg-accent" disabled={state.page <= 1 || state.isListLoading} onClick={() => handlers.setPage(p => p - 1)} data-api-unique-id="customermanagementview-r7abc2df09f1af266-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                  <ChevronLeft className="w-4 h-4 mr-1" data-api-unique-id="customermanagementview-ra7e1d6c76f84680d-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView" />
                  Previous
                </Button>
                <Button variant="outline" size="sm" className="h-9 px-4 border-border hover:bg-accent" disabled={state.page >= state.totalPages || state.isListLoading} onClick={() => handlers.setPage(p => p + 1)} data-api-unique-id="customermanagementview-r76ddeb788ec3885d-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                  Next
                  <ChevronRight className="w-4 h-4 ml-1" data-api-unique-id="customermanagementview-re3840e30850d0850-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView" />
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* 4. Customer Detail Drawer */}
      <Sheet open={!!state.params.memberId} onOpenChange={open => {
      if (!open) handlers.handleCloseDrawer();
    }} data-api-unique-id="customermanagementview-rb0f0b22774db44fb-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
        <SheetContent className="w-full sm:max-w-[600px] bg-card border-l border-border p-0 overflow-hidden flex flex-col" data-api-unique-id="customermanagementview-r1cbfc39bf7b8e7d6-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
          <SheetHeader className="p-8 border-b border-border bg-muted/20" data-api-unique-id="customermanagementview-rcc972e418ab47a2c-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
            <div className="flex justify-between items-start" data-api-unique-id="customermanagementview-r584c72706be18dff-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
              <div data-api-unique-id="customermanagementview-rad00be9fb035bf68-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                <SheetTitle className="text-2xl font-display font-semibold text-foreground" data-api-unique-id="customermanagementview-r60e2ec6903c5bc30-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">Customer Profile</SheetTitle>
                <SheetDescription className="text-muted-foreground font-header mt-1" data-api-unique-id="customermanagementview-r97ee72572a19a46e-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                  Comprehensive history and identity verification.
                </SheetDescription>
              </div>
            </div>
          </SheetHeader>

          <div className="flex-1 overflow-auto p-8 space-y-8 custom-scrollbar" data-api-unique-id="customermanagementview-r9eb2bdfbd6dfe5ab-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
            {state.isDetailLoading ? <div className="flex flex-col items-center justify-center py-20 gap-4 text-muted-foreground" data-api-unique-id="customermanagementview-r185e277b7017838e-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" data-api-unique-id="customermanagementview-rfffd08c5e74a0628-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView" />
                <p data-api-unique-id="customermanagementview-r5dff13dffc63866e-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">Retrieving secure record...</p>
              </div> : !state.detailData ? <div className="py-20 text-center text-muted-foreground" data-api-unique-id="customermanagementview-rd97c134b768ee735-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                <Info className="w-12 h-12 mx-auto mb-4 opacity-20" data-api-unique-id="customermanagementview-r844307095fe25c7f-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView" />
                <p data-api-unique-id="customermanagementview-rfe983c96e1b8bd9b-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">Record not found or access denied.</p>
              </div> : <>
                {/* Profile Intelligence Card */}
                <Card className="border-border bg-secondary overflow-hidden" data-api-unique-id="customermanagementview-r7d7c3daed065abda-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                  <CardHeader className="bg-muted/30 border-b border-border py-4" data-api-unique-id="customermanagementview-r8152eb886c36b9af-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                    <CardTitle className="text-sm font-header font-semibold uppercase tracking-widest text-muted-foreground" data-api-unique-id="customermanagementview-ree45ae80b3dec021-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">Identity & Core Intelligence</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6" data-api-unique-id="customermanagementview-r79ea9b5960acf20b-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                    <div className="flex flex-col md:flex-row gap-6 items-center md:items-start" data-api-unique-id="customermanagementview-rb2fa510e880a3a08-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                      <div className="w-24 h-24 rounded-2xl overflow-hidden border-2 border-border flex-shrink-0" data-api-unique-id="customermanagementview-r19a8d002b39c1251-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                        <EditableImg propKey={`detail-avatar-${state.detailData.member_id}`} keywords={state.detailData.member_avatarUrl || 'profile'} className="w-full h-full object-cover" data-api-unique-id="customermanagementview-r761fbd76a03e535b-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView" />
                      </div>
                      <div className="flex-1 space-y-4 text-center md:text-left" data-api-unique-id="customermanagementview-raca37c707452ce6e-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                        <div data-api-unique-id="customermanagementview-r221b87cabf6e28be-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                          <div className="flex items-center justify-center md:justify-start gap-3 mb-1" data-api-unique-id="customermanagementview-r6c368ac6bc859fd1-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                            <h3 className="text-xl font-header font-bold text-foreground" data-api-unique-id="customermanagementview-r8a3be3005f1d3f81-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">{state.detailData.member_name || 'Guest User'}</h3>
                            <Badge className="bg-primary text-primary-foreground font-semibold" data-api-unique-id="customermanagementview-r28f380061e8ea784-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                              {STATUS_LABELS[state.detailData.member_status]}
                            </Badge>
                          </div>
                          <p className="text-sm font-mono text-muted-foreground uppercase" data-api-unique-id="customermanagementview-r0e67260e39724963-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">{state.detailData.member_account}</p>
                        </div>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2" data-api-unique-id="customermanagementview-r845454c5c8d630fa-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                          <div className="flex items-center gap-3 text-sm text-foreground/90" data-api-unique-id="customermanagementview-re1c459f65fde50e2-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                            <Mail className="w-4 h-4 text-primary" data-api-unique-id="customermanagementview-r872640a740184dd4-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView" />
                            <span className="truncate" data-api-unique-id="customermanagementview-r5546dc7d72dc4e59-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">{state.detailData.member_email}</span>
                          </div>
                          <div className="flex items-center gap-3 text-sm text-foreground/90" data-api-unique-id="customermanagementview-r23a3e73b974c9f71-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                            <Phone className="w-4 h-4 text-primary" data-api-unique-id="customermanagementview-r1a879d1402b950d6-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView" />
                            <span data-api-unique-id="customermanagementview-r3179dd0220321edb-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">{state.detailData.member_phone || 'No Phone'}</span>
                          </div>
                          <div className="flex items-center gap-3 text-sm text-foreground/90" data-api-unique-id="customermanagementview-rdd689bc90e9ab15b-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                            <Calendar className="w-4 h-4 text-primary" data-api-unique-id="customermanagementview-r0bc73f07eb521589-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView" />
                            <span data-api-unique-id="customermanagementview-rb5e9388ef0d0873d-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">Joined {new Date(state.detailData.member_createdAt).toLocaleDateString()}</span>
                          </div>
                          <div className="flex items-center gap-3 text-sm text-foreground/90" data-api-unique-id="customermanagementview-r343c217b1b6a541a-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                            <ShieldAlert className="w-4 h-4 text-primary" data-api-unique-id="customermanagementview-r5cfea6100a253508-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView" />
                            <span data-api-unique-id="customermanagementview-r75ca6719e7ca2739-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">Role: Regular Member</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Booking History Section */}
                <div className="space-y-4" data-api-unique-id="customermanagementview-r5f7ab17eef83290d-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                  <div className="flex items-center justify-between" data-api-unique-id="customermanagementview-rc75f1671cde6e13e-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                    <h3 className="text-lg font-header font-bold text-foreground" data-api-unique-id="customermanagementview-r27686ee92601b3c5-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">Recent Booking Records</h3>
                    <Badge variant="outline" className="border-border text-muted-foreground" data-api-unique-id="customermanagementview-rac15bce99a9ab3af-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                      {state.detailData.bookings.length} Total
                    </Badge>
                  </div>
                  
                  {state.detailData.bookings.length === 0 ? <div className="p-8 border border-dashed border-border rounded-lg text-center text-muted-foreground italic" data-api-unique-id="customermanagementview-rec2c1ed03677ab33-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                      No transaction history found for this account.
                    </div> : <div className="space-y-3" data-api-unique-id="customermanagementview-rb24c39d9fa94e0ed-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                      {state.detailData.bookings.map((booking, index) => <Card key={booking.booking_id} className="border-border bg-card hover:bg-accent/20 transition-all cursor-pointer group" data-api-unique-id="customermanagementview-r8fa954468212d55d-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1">
                          <CardContent className="p-4" data-api-unique-id="customermanagementview-r5a7cfb9df948cb6a-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1">
                            <div className="flex justify-between items-start mb-3" data-api-unique-id="customermanagementview-r43ea525d21029b86-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1">
                              <div data-api-unique-id="customermanagementview-ra97fdd1b1d6656af-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1">
                                <div className="text-xs font-mono text-muted-foreground mb-1" data-api-unique-id="customermanagementview-rd90e891a1ddb1729-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1">REF: {booking.booking_code}</div>
                                <div className="text-base font-header font-semibold text-foreground group-hover:text-primary transition-colors" data-api-unique-id="customermanagementview-r6d5dfebedb17593b-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1">
                                  {booking.car_modelName}
                                </div>
                              </div>
                              <Badge variant="outline" className="border-primary/50 text-primary uppercase text-[10px] tracking-widest px-2" data-api-unique-id="customermanagementview-rc600281507fa26b9-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1">
                                {BOOKING_STATUS_LABELS[booking.booking_status]}
                              </Badge>
                            </div>
                            
                            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border/50 pt-3" data-api-unique-id="customermanagementview-r5af982815637e6cb-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1">
                              <div className="text-xs text-muted-foreground flex items-center gap-2" data-api-unique-id="customermanagementview-rbef9be299e726fb3-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1">
                                <Calendar className="w-3 h-3" data-api-unique-id="customermanagementview-rfa67bb2d44e746a8-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1" />
                                {new Date(booking.booking_pickupDate).toLocaleDateString()} — {new Date(booking.booking_returnDate).toLocaleDateString()}
                              </div>
                              <div className="flex items-center gap-3" data-api-unique-id="customermanagementview-r6d362546ded05d27-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1">
                                <div className="text-sm font-bold text-foreground" data-api-unique-id="customermanagementview-re011cb5189428c5c-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1">€{booking.booking_totalPrice.toFixed(2)}</div>
                                <Button size="sm" variant="ghost" className="h-7 text-xs text-primary hover:text-primary/80 hover:bg-primary/10" onClick={() => handlers.handleViewBooking(booking.booking_id)} data-api-unique-id="customermanagementview-r06a4910db1a2d233-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView" data-api-in-loop="1">
                                  Details
                                </Button>
                              </div>
                            </div>
                          </CardContent>
                        </Card>)}
                    </div>}
                </div>

                {/* Danger Zone Section */}
                <Separator className="bg-border/50" data-api-unique-id="customermanagementview-re3ecf186b1522ed2-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView" />
                <div className="space-y-4" data-api-unique-id="customermanagementview-r320e02e13a17fed2-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                  <h3 className="text-lg font-header font-bold text-destructive" data-api-unique-id="customermanagementview-r897710c665785fdf-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">Administrative Controls</h3>
                  <div className="p-6 rounded-lg border border-destructive/20 bg-destructive/5 space-y-4" data-api-unique-id="customermanagementview-rdb61254b1c2e3dbf-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                    <div className="space-y-1" data-api-unique-id="customermanagementview-r34956802332a4d5f-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                      <p className="text-sm font-semibold text-foreground" data-api-unique-id="customermanagementview-r366f2ae558a492e7-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">Account Termination</p>
                      <p className="text-xs text-muted-foreground" data-api-unique-id="customermanagementview-re74990d721acfd4d-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">Once deleted, all personal data and loyalty history will be permanently erased. This action cannot be undone.</p>
                    </div>
                    
                    {state.hasActiveBookingsInDetail && <Alert className="bg-secondary border-border py-3 px-4" data-api-unique-id="customermanagementview-re2cf1560e6baccff-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                        <ShieldAlert className="w-4 h-4 text-primary" data-api-unique-id="customermanagementview-r35ff6faac2c7ba4b-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView" />
                        <AlertTitle className="text-foreground text-sm font-semibold ml-2" data-api-unique-id="customermanagementview-ra49b8c8d9fab144c-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">Deletion Restricted</AlertTitle>
                        <AlertDescription className="text-muted-foreground text-xs ml-6" data-api-unique-id="customermanagementview-ra9797b991a92fd0d-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                          Active bookings detected. Please complete or cancel all active rentals before attempting to delete this account.
                        </AlertDescription>
                      </Alert>}

                    <Button variant="destructive" className="w-full font-semibold shadow-lg shadow-destructive/20" disabled={state.hasActiveBookingsInDetail || state.isDeleting} onClick={() => handlers.handleDeleteCustomer(state.detailData!.member_id)} data-api-unique-id="customermanagementview-rc5c2ca636861d1f6-s4224678105" data-api-unique-page-name="src/backend/components/CustomerManagementView">
                      {state.isDeleting ? 'Processing Termination...' : 'Permanently Delete Customer'}
                    </Button>
                  </div>
                </div>
              </>}
          </div>
        </SheetContent>
      </Sheet>
    </div>;
};
export default CustomerManagementView;