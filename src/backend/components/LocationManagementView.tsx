'use client';

import React from 'react';
import { Search, Plus, MapPin, Plane, Building2, Edit2, Trash2, ChevronLeft, ChevronRight, AlertCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetFooter, SheetDescription } from "@/components/ui/sheet";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import EditableImg from '@/@base/EditableImg';
import type { LocationManagementState, LocationManagementHandlers } from '@/backend/hooks/useLocationManagement';
interface Props {
  state: LocationManagementState;
  handlers: LocationManagementHandlers;
}
export const LocationManagementView = ({
  state,
  handlers
}: Props) => {
  return <div className="min-h-screen bg-background text-foreground font-body" data-api-unique-id="locationmanagementview-r6047c26ec093fd3b-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
      {/* Header Section */}
      <section className="w-full border-b border-border bg-card/50 backdrop-blur-sm" data-controller-name="Location Header" data-api-unique-id="locationmanagementview-rab44796569f166f7-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
        <div className="container mx-auto px-8 py-6" data-api-unique-id="locationmanagementview-ra78e6a1db324c06e-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6" data-api-unique-id="locationmanagementview-rdd093a860fa9304f-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
            <div data-api-unique-id="locationmanagementview-r0bc589de60b48a62-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
              <h1 className="text-3xl font-display font-semibold tracking-tight text-foreground" data-api-unique-id="locationmanagementview-r15b0e9a404322786-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
                Location Management
              </h1>
              <p className="text-muted-foreground mt-1 text-sm" data-api-unique-id="locationmanagementview-r25cc0dfc99ac52b0-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
                Configure and manage operational hubs, airports, and city service areas.
              </p>
            </div>
            <Button onClick={handlers.handleAddClick} className="bg-primary text-primary-foreground hover:bg-primary/90 font-medium px-6 h-11" data-api-unique-id="locationmanagementview-rc1bed2f678c8c765-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
              <Plus className="mr-2 h-4 w-4" data-api-unique-id="locationmanagementview-r463d4d82aed21227-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView" /> Add New Location
            </Button>
          </div>
        </div>
      </section>

      {/* Filter & Table Section */}
      <section className="w-full" data-controller-name="Location Table List" data-api-unique-id="locationmanagementview-rdd7b8996c240ed31-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
        <div className="container mx-auto px-8 py-8" data-api-unique-id="locationmanagementview-r971c53c1647b03f6-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
          <Card className="border-border bg-card overflow-hidden" data-api-unique-id="locationmanagementview-rd8a20141fe61491d-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
            {/* Toolbar */}
            <div className="p-4 border-b border-border bg-accent/30 flex flex-wrap items-center gap-4" data-api-unique-id="locationmanagementview-r4a2b834db59ce5b4-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
              <div className="w-full md:w-64" data-api-unique-id="locationmanagementview-rfbcad8e21b757a2a-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
                <Select value={state.statusParam || 'ALL'} onValueChange={handlers.handleStatusFilterChange} data-api-unique-id="locationmanagementview-rb366ff27500a6a8b-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
                  <SelectTrigger className="h-10 bg-input border-border focus:ring-primary" data-api-unique-id="locationmanagementview-re648f82d469db4aa-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
                    <SelectValue placeholder="Filter by Status" data-api-unique-id="locationmanagementview-r25b48641d4d2d2f6-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView" />
                  </SelectTrigger>
                  <SelectContent className="rounded-md" data-api-unique-id="locationmanagementview-re7785ffbc051f282-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
                    <SelectItem value="ALL" data-api-unique-id="locationmanagementview-rb2ff55656dc14e3f-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">All Status</SelectItem>
                    <SelectItem value="ACTIVE" data-api-unique-id="locationmanagementview-r0bcd6a207496fecd-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">{state.statusLabels['ACTIVE']}</SelectItem>
                    <SelectItem value="INACTIVE" data-api-unique-id="locationmanagementview-r824bc48bc2fdd58c-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">{state.statusLabels['INACTIVE']}</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex-1 min-w-[280px]" data-api-unique-id="locationmanagementview-rdc2542a6550b3943-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
                <Input placeholder="Search by city, airport or location name..." value={state.localSearchInput} onChange={e => handlers.handleSearchInputChange(e.target.value)} onCompositionStart={handlers.handleCompositionStart} onCompositionEnd={handlers.handleCompositionEnd} className="h-10 bg-input border-border focus:ring-primary px-4" data-api-unique-id="locationmanagementview-ra3467c84f1086b54-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView" />
              </div>
            </div>

            {/* Table Area */}
            <div className="relative" data-api-unique-id="locationmanagementview-rcd333a5be07b24c3-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
              <Table data-api-unique-id="locationmanagementview-r7cf4494d289e0155-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
                <TableHeader className="bg-muted/50" data-api-unique-id="locationmanagementview-ra47bdd88da0fc01d-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
                  <TableRow className="hover:bg-transparent border-border" data-api-unique-id="locationmanagementview-rcb2ae61bc5469e2c-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
                    <TableHead className="w-[350px] font-header text-muted-foreground py-4" data-api-unique-id="locationmanagementview-r3749233de37c77bd-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">Location Details</TableHead>
                    <TableHead className="font-header text-muted-foreground py-4" data-api-unique-id="locationmanagementview-rbb2f9c3108b80c53-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">Type</TableHead>
                    <TableHead className="font-header text-muted-foreground py-4" data-api-unique-id="locationmanagementview-rffbde65610166eb2-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">Airport Info</TableHead>
                    <TableHead className="font-header text-muted-foreground py-4" data-api-unique-id="locationmanagementview-r4037815ae1e87923-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">Status</TableHead>
                    <TableHead className="text-right font-header text-muted-foreground py-4 pr-6" data-api-unique-id="locationmanagementview-rc373e22d7f5674f4-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody data-api-unique-id="locationmanagementview-r1091c070f823dcb6-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
                  {state.isLoadingList ? <TableRow data-api-unique-id="locationmanagementview-rbe667083fa64b375-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
                      <TableCell colSpan={5} className="h-64 text-center" data-api-unique-id="locationmanagementview-rfc70e86dc89c0aab-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
                        <div className="flex flex-col items-center justify-center gap-3" data-api-unique-id="locationmanagementview-r37b570c829f4ed68-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
                          <Loader2 className="h-8 w-8 animate-spin text-primary" data-api-unique-id="locationmanagementview-r3c8831f2d7da0577-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView" />
                          <p className="text-muted-foreground animate-pulse" data-api-unique-id="locationmanagementview-rde5223e5501f8123-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">Retrieving global locations...</p>
                        </div>
                      </TableCell>
                    </TableRow> : state.locations.length === 0 ? <TableRow data-api-unique-id="locationmanagementview-r5b7436fee675c218-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
                      <TableCell colSpan={5} className="h-64 text-center" data-api-unique-id="locationmanagementview-r8b550b3ccf374b50-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
                        <div className="flex flex-col items-center justify-center gap-2 opacity-60" data-api-unique-id="locationmanagementview-r676928936971efa5-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
                          <MapPin className="h-12 w-12 text-muted-foreground" data-api-unique-id="locationmanagementview-rd92ab59ebe864475-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView" />
                          <p className="text-lg font-medium" data-api-unique-id="locationmanagementview-rb972f76bd2131ec7-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">No locations found</p>
                          <p className="text-sm" data-api-unique-id="locationmanagementview-r9974d60a0c302a73-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">Try adjusting your filters or add a new entry.</p>
                        </div>
                      </TableCell>
                    </TableRow> : state.locations.map((loc, index) => <TableRow key={loc.location_id} className="border-border hover:bg-accent/50 transition-colors group" data-api-unique-id="locationmanagementview-rea39a798ac625ca1-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView" data-api-in-loop="1">
                        <TableCell className="py-4" data-api-unique-id="locationmanagementview-r03f4423f6add0c84-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView" data-api-in-loop="1">
                          <div className="flex items-center gap-4" data-api-unique-id="locationmanagementview-r937bda0cd175a578-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView" data-api-in-loop="1">
                            <div className="h-16 w-16 rounded-md overflow-hidden bg-muted flex-shrink-0 border border-border" data-api-unique-id="locationmanagementview-r0d522711fe9e3d37-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView" data-api-in-loop="1">
                              <EditableImg propKey={`loc-${loc.location_id}`} keywords={loc.location_imageUrl} className="w-full h-full object-cover" data-api-unique-id="locationmanagementview-re93b3d2a169c0290-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView" data-api-in-loop="1" />
                            </div>
                            <div className="flex flex-col min-w-0" data-api-unique-id="locationmanagementview-r743261e63d623877-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView" data-api-in-loop="1">
                              <span className="font-header font-semibold text-foreground truncate block" data-api-unique-id="locationmanagementview-rbf5de48cf2a3dab6-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView" data-api-in-loop="1">
                                {loc.location_name}
                              </span>
                              <span className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5" data-api-unique-id="locationmanagementview-rf61aca3ff3e33b4e-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView" data-api-in-loop="1">
                                <MapPin className="h-3 w-3" data-api-unique-id="locationmanagementview-rb71275fe51aa122a-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView" data-api-in-loop="1" />
                                {loc.location_cityName}
                                {loc.location_address && ` • ${loc.location_address}`}
                              </span>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell data-api-unique-id="locationmanagementview-r07e0dd05996b8668-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView" data-api-in-loop="1">
                          {loc.location_isAirport ? <Badge variant="outline" className="border-primary/30 bg-primary/5 text-primary gap-1 px-2 py-0.5" data-api-unique-id="locationmanagementview-r4627b99243522b74-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView" data-api-in-loop="1">
                              <Plane className="h-3 w-3" data-api-unique-id="locationmanagementview-ra7e0e394a460e4f6-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView" data-api-in-loop="1" /> Airport
                            </Badge> : <Badge variant="outline" className="border-border bg-accent/20 text-muted-foreground gap-1 px-2 py-0.5" data-api-unique-id="locationmanagementview-rcf448e6808f754dc-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView" data-api-in-loop="1">
                              <Building2 className="h-3 w-3" data-api-unique-id="locationmanagementview-r783f312bc46c6099-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView" data-api-in-loop="1" /> City Hub
                            </Badge>}
                        </TableCell>
                        <TableCell data-api-unique-id="locationmanagementview-r59b3018de7db5fa8-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView" data-api-in-loop="1">
                          {loc.location_isAirport ? <div className="flex flex-col" data-api-unique-id="locationmanagementview-r40cccd52dd404223-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView" data-api-in-loop="1">
                              <span className="text-sm font-medium" data-api-unique-id="locationmanagementview-r818c78d12871acc6-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView" data-api-in-loop="1">{loc.location_airportName}</span>
                              <span className="text-xs text-primary/80 font-mono tracking-wider" data-api-unique-id="locationmanagementview-r6d0e52c531ee94da-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView" data-api-in-loop="1">{loc.location_airportCode}</span>
                            </div> : <span className="text-muted-foreground text-sm italic" data-api-unique-id="locationmanagementview-ra76f52f39f73a127-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView" data-api-in-loop="1">—</span>}
                        </TableCell>
                        <TableCell data-api-unique-id="locationmanagementview-r2558d22e28981c73-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView" data-api-in-loop="1">
                          <div className="flex items-center gap-2" data-api-unique-id="locationmanagementview-rc34aed0ab00e6112-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView" data-api-in-loop="1">
                            <div className={`h-2 w-2 rounded-full ${loc.location_status === 'ACTIVE' ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 'bg-muted-foreground'}`} data-api-unique-id="locationmanagementview-r0ef67477b8f5c831-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView" data-api-in-loop="1" />
                            <span className="text-sm font-medium" data-api-unique-id="locationmanagementview-radb6821870ee7a23-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView" data-api-in-loop="1">
                              {state.statusLabels[loc.location_status]}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className="text-right pr-6" data-api-unique-id="locationmanagementview-ref57060ff262d75d-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView" data-api-in-loop="1">
                          <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity" data-api-unique-id="locationmanagementview-rd59c11e423a16a90-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView" data-api-in-loop="1">
                            <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-accent hover:text-accent-foreground text-muted-foreground" onClick={() => handlers.handleEditClick(loc.location_id)} data-api-unique-id="locationmanagementview-r7ff649007be50410-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView" data-api-in-loop="1">
                              <Edit2 className="h-4 w-4" data-api-unique-id="locationmanagementview-rc0290223c362a018-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView" data-api-in-loop="1" />
                            </Button>
                            <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-destructive hover:text-destructive-foreground text-muted-foreground" onClick={() => handlers.handleDeleteClick(loc)} data-api-unique-id="locationmanagementview-r505c271fda8e7a21-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView" data-api-in-loop="1">
                              <Trash2 className="h-4 w-4" data-api-unique-id="locationmanagementview-refe2e22ca2c981b6-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView" data-api-in-loop="1" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>)}
                </TableBody>
              </Table>
            </div>

            {/* Pagination */}
            {state.totalPages > 1 && <div className="px-6 py-4 border-t border-border bg-accent/10 flex items-center justify-between" data-api-unique-id="locationmanagementview-r8e4dc6fb219b99f1-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
                <span className="text-sm text-muted-foreground" data-api-unique-id="locationmanagementview-rd5153e47c05af168-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
                  Showing page <span className="text-foreground font-medium" data-api-unique-id="locationmanagementview-r31b9fbfa9f072c90-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">{state.page}</span> of <span className="text-foreground font-medium" data-api-unique-id="locationmanagementview-rbb29e96202360b5a-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">{state.totalPages}</span>
                </span>
                <div className="flex items-center gap-2" data-api-unique-id="locationmanagementview-r2d7417cae67a3d65-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
                  <Button variant="outline" size="sm" className="h-8 w-8 p-0" disabled={state.page <= 1} onClick={() => handlers.handlePageChange(state.page - 1)} data-api-unique-id="locationmanagementview-rb5ea85613a44c797-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
                    <ChevronLeft className="h-4 w-4" data-api-unique-id="locationmanagementview-rae94e847cc1addc6-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView" />
                  </Button>
                  <Button variant="outline" size="sm" className="h-8 w-8 p-0" disabled={state.page >= state.totalPages} onClick={() => handlers.handlePageChange(state.page + 1)} data-api-unique-id="locationmanagementview-r7aecb78995753d51-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
                    <ChevronRight className="h-4 w-4" data-api-unique-id="locationmanagementview-r9a9036a40eda7a6f-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView" />
                  </Button>
                </div>
              </div>}
          </Card>
        </div>
      </section>

      {/* Add / Edit Drawer */}
      <Sheet open={state.isDrawerOpen} onOpenChange={handlers.handleDrawerOpenChange} data-api-unique-id="locationmanagementview-rcbe7f490b64b3d17-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
        <SheetContent className="sm:max-w-xl bg-card border-l border-border p-0 flex flex-col h-full" data-api-unique-id="locationmanagementview-rc580d09cdf8166d9-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
          <SheetHeader className="p-6 border-b border-border bg-accent/20" data-api-unique-id="locationmanagementview-r400e9a4f32462f7a-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
            <SheetTitle className="text-2xl font-display text-foreground flex items-center gap-2" data-api-unique-id="locationmanagementview-re90d9b6daf574e69-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
              {state.drawerMode === 'ADD' ? <Plus className="h-5 w-5 text-primary" data-api-unique-id="locationmanagementview-r3abd947356cc5808-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView" /> : <Edit2 className="h-5 w-5 text-primary" data-api-unique-id="locationmanagementview-r48346d2f8539dfab-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView" />}
              {state.drawerMode === 'ADD' ? 'Add New Location' : 'Edit Location Details'}
            </SheetTitle>
            <SheetDescription data-api-unique-id="locationmanagementview-r589742a46d752a90-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
              {state.drawerMode === 'ADD' ? 'Create a new service hub for your fleet operations.' : 'Update the information and settings for this operational hub.'}
            </SheetDescription>
          </SheetHeader>
          
          <ScrollArea className="flex-1 p-6" data-api-unique-id="locationmanagementview-re6ca23be813c9ef2-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
            {state.isLoadingDetail ? <div className="h-full flex flex-col items-center justify-center gap-4 py-20" data-api-unique-id="locationmanagementview-r7a28566d07d8abf1-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
                <Loader2 className="h-10 w-10 animate-spin text-primary" data-api-unique-id="locationmanagementview-r570cd737a6981331-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView" />
                <p className="text-muted-foreground" data-api-unique-id="locationmanagementview-r72a7fe0177c117b9-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">Loading entry details...</p>
              </div> : <form className="space-y-8 pb-10" data-api-unique-id="locationmanagementview-rdcdead8e2a8cfea1-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
                {/* Section: Core Identification */}
                <div className="space-y-4" data-api-unique-id="locationmanagementview-r388ff9d39215ba35-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
                  <div className="flex items-center gap-2 mb-2" data-api-unique-id="locationmanagementview-r7923b1f6a3ad4cc6-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
                    <span className="text-xs font-bold uppercase tracking-widest text-primary/70" data-api-unique-id="locationmanagementview-r60d7ce477682f263-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">01 Identification</span>
                    <Separator className="flex-1 bg-border" data-api-unique-id="locationmanagementview-r99aa956ef3b8e9b1-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView" />
                  </div>
                  <div className="grid gap-4" data-api-unique-id="locationmanagementview-rfd0563b0cd572333-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
                    <div className="space-y-2" data-api-unique-id="locationmanagementview-rc435365e19b1edfb-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
                      <Label className="text-sm text-muted-foreground font-medium" data-api-unique-id="locationmanagementview-r5b877246a19f45fb-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">Location Name</Label>
                      <Input value={state.formData.location_name} onChange={e => handlers.handleFormChange('location_name', e.target.value)} className="h-11 bg-input border-border focus:ring-primary" placeholder="e.g. Heathrow T5 Hub" data-api-unique-id="locationmanagementview-r2a4079d0f50156f0-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView" />
                    </div>
                    <div className="grid grid-cols-2 gap-4" data-api-unique-id="locationmanagementview-r1d55d822e4a9e682-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
                      <div className="space-y-2" data-api-unique-id="locationmanagementview-r9a826e435d784ea2-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
                        <Label className="text-sm text-muted-foreground font-medium" data-api-unique-id="locationmanagementview-r4041e7211dde5807-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">City Name</Label>
                        <Input value={state.formData.location_cityName} onChange={e => handlers.handleFormChange('location_cityName', e.target.value)} className="h-11 bg-input border-border focus:ring-primary" placeholder="London" data-api-unique-id="locationmanagementview-rdc791894cfb66b66-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView" />
                      </div>
                      <div className="space-y-2" data-api-unique-id="locationmanagementview-r02f2303409aa26b6-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
                        <Label className="text-sm text-muted-foreground font-medium" data-api-unique-id="locationmanagementview-rcd633b8933daed8b-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">Address (Optional)</Label>
                        <Input value={state.formData.location_address} onChange={e => handlers.handleFormChange('location_address', e.target.value)} className="h-11 bg-input border-border focus:ring-primary" placeholder="Starlight Way" data-api-unique-id="locationmanagementview-r315d4f06a401abf2-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Section: Configuration */}
                <div className="space-y-4" data-api-unique-id="locationmanagementview-rd902322d1af02b8d-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
                  <div className="flex items-center gap-2 mb-2" data-api-unique-id="locationmanagementview-r1cf890ff63abc1fd-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
                    <span className="text-xs font-bold uppercase tracking-widest text-primary/70" data-api-unique-id="locationmanagementview-r811966f62885786e-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">02 Configuration</span>
                    <Separator className="flex-1 bg-border" data-api-unique-id="locationmanagementview-r08436a0b0e6253b3-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView" />
                  </div>
                  <div className="flex items-center justify-between p-4 bg-accent/30 border border-border rounded-lg" data-api-unique-id="locationmanagementview-rb741ba4f419a7d24-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
                    <div className="flex flex-col gap-0.5" data-api-unique-id="locationmanagementview-rfb454c145a9e65ea-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
                      <Label className="text-sm font-semibold text-foreground" data-api-unique-id="locationmanagementview-rcbf9f492ecb50e09-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">Is Airport Location</Label>
                      <p className="text-xs text-muted-foreground" data-api-unique-id="locationmanagementview-rc1d7cceea642c77c-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">Enable specialized airport handling logic</p>
                    </div>
                    <Switch checked={state.formData.location_isAirport} onCheckedChange={checked => handlers.handleFormChange('location_isAirport', checked)} className="data-[state=checked]:bg-primary" data-api-unique-id="locationmanagementview-r753e4a047d8d7234-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView" />
                  </div>
                  
                  {state.formData.location_isAirport && <div className="grid gap-4 p-4 border border-border bg-accent/10 rounded-lg animate-in fade-in slide-in-from-top-1 duration-300" data-api-unique-id="locationmanagementview-r4124d7bee11515b6-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
                      <div className="space-y-2" data-api-unique-id="locationmanagementview-r099007330fad4bfa-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
                        <Label className="text-sm text-muted-foreground font-medium" data-api-unique-id="locationmanagementview-rab5cfe02d0880782-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">Full Airport Name</Label>
                        <Input value={state.formData.location_airportName} onChange={e => handlers.handleFormChange('location_airportName', e.target.value)} className="h-11 bg-input border-border focus:ring-primary" placeholder="London Heathrow Airport" data-api-unique-id="locationmanagementview-r882cd0866202d4f3-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView" />
                      </div>
                      <div className="space-y-2" data-api-unique-id="locationmanagementview-r6f3b15dc58b55a97-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
                        <Label className="text-sm text-muted-foreground font-medium" data-api-unique-id="locationmanagementview-re090ed0a7ef46faf-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">IATA Airport Code</Label>
                        <Input value={state.formData.location_airportCode} onChange={e => handlers.handleFormChange('location_airportCode', e.target.value)} className="h-11 bg-input border-border focus:ring-primary font-mono uppercase" placeholder="LHR" maxLength={3} data-api-unique-id="locationmanagementview-r6580dd76e70f1ae8-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView" />
                      </div>
                    </div>}
                </div>

                {/* Section: Media & Content */}
                <div className="space-y-4" data-api-unique-id="locationmanagementview-rdbfffce54eff5be6-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
                  <div className="flex items-center gap-2 mb-2" data-api-unique-id="locationmanagementview-ra65264d7aa3b0470-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
                    <span className="text-xs font-bold uppercase tracking-widest text-primary/70" data-api-unique-id="locationmanagementview-r2e2badc00771ef4e-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">03 Media & Description</span>
                    <Separator className="flex-1 bg-border" data-api-unique-id="locationmanagementview-r406c5fbeafc62281-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView" />
                  </div>
                  <div className="space-y-4" data-api-unique-id="locationmanagementview-r7a0b16146879883e-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
                    <div className="space-y-2" data-api-unique-id="locationmanagementview-r3cc1bf27729da658-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
                      <Label className="text-sm text-muted-foreground font-medium" data-api-unique-id="locationmanagementview-r742565d3adc8d9c6-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">Cover Image URL</Label>
                      <Input value={state.formData.location_imageUrl} onChange={e => handlers.handleFormChange('location_imageUrl', e.target.value)} className="h-11 bg-input border-border focus:ring-primary" placeholder="https://images.unsplash.com/..." data-api-unique-id="locationmanagementview-r99fed32eebc33001-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView" />
                    </div>
                    <div className="space-y-2" data-api-unique-id="locationmanagementview-ra289d36d1ee1a425-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
                      <Label className="text-sm text-muted-foreground font-medium" data-api-unique-id="locationmanagementview-r99be02698b1e2d87-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">Short Note (Summary)</Label>
                      <Input value={state.formData.location_shortNote} onChange={e => handlers.handleFormChange('location_shortNote', e.target.value)} className="h-11 bg-input border-border focus:ring-primary" placeholder="Brief summary for list views" data-api-unique-id="locationmanagementview-r8aad2ab6501ddcf2-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView" />
                    </div>
                    <div className="space-y-2" data-api-unique-id="locationmanagementview-r978aaff890168676-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
                      <Label className="text-sm text-muted-foreground font-medium" data-api-unique-id="locationmanagementview-rd3afd0032b6d133a-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">Detailed Description</Label>
                      <Textarea value={state.formData.location_description} onChange={e => handlers.handleFormChange('location_description', e.target.value)} className="min-h-[120px] bg-input border-border focus:ring-primary resize-none" placeholder="Full details about facilities, pickup points, etc." data-api-unique-id="locationmanagementview-rde171fdcd81faac9-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView" />
                    </div>
                  </div>
                </div>

                {/* Section: Visibility */}
                <div className="space-y-4" data-api-unique-id="locationmanagementview-rb935caa2fb9c6b36-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
                  <div className="flex items-center gap-2 mb-2" data-api-unique-id="locationmanagementview-r75a94bb8176c9e22-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
                    <span className="text-xs font-bold uppercase tracking-widest text-primary/70" data-api-unique-id="locationmanagementview-r9ab606767c420823-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">04 Visibility</span>
                    <Separator className="flex-1 bg-border" data-api-unique-id="locationmanagementview-rb77f9351aff083a2-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView" />
                  </div>
                  <div className="space-y-2" data-api-unique-id="locationmanagementview-r0da4b3b10db74619-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
                    <Label className="text-sm text-muted-foreground font-medium" data-api-unique-id="locationmanagementview-r89699535bc254d0d-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">Operational Status</Label>
                    <Select value={state.formData.location_status} onValueChange={(val: any) => handlers.handleFormChange('location_status', val)} data-api-unique-id="locationmanagementview-r8014afceb1399f17-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
                      <SelectTrigger className="h-11 bg-input border-border focus:ring-primary" data-api-unique-id="locationmanagementview-r8c141267351f1ed4-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
                        <SelectValue data-api-unique-id="locationmanagementview-re104b7b9f7772d92-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView" />
                      </SelectTrigger>
                      <SelectContent data-api-unique-id="locationmanagementview-r9f8adb38d17013b7-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
                        <SelectItem value="ACTIVE" data-api-unique-id="locationmanagementview-radfbe8659f06c32e-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">{state.statusLabels['ACTIVE']}</SelectItem>
                        <SelectItem value="INACTIVE" data-api-unique-id="locationmanagementview-rd8ca67fbaf2913ab-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">{state.statusLabels['INACTIVE']}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </form>}
          </ScrollArea>

          <SheetFooter className="p-6 border-t border-border bg-accent/20 sm:flex-row gap-3" data-api-unique-id="locationmanagementview-r479c406548a7bd62-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
            <Button variant="outline" className="flex-1 h-11 border-border hover:bg-accent text-foreground" onClick={() => handlers.handleDrawerOpenChange(false)} data-api-unique-id="locationmanagementview-rd3d2f8ef22457e48-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
              Cancel
            </Button>
            <Button className="flex-1 h-11 bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/10" onClick={handlers.handleSave} disabled={state.isSaving || state.isLoadingDetail} data-api-unique-id="locationmanagementview-racdf080b080d746f-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
              {state.isSaving ? <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" data-api-unique-id="locationmanagementview-r801e9085377c3a3b-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView" /> Saving...
                </> : 'Save Location'}
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>

      {/* Delete Confirmation Dialog */}
      <Dialog open={!!state.deleteTarget} onOpenChange={open => !open && handlers.closeDeleteDialog()} data-api-unique-id="locationmanagementview-r56c7aed64398cdee-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
        <DialogContent className="max-w-md bg-card border border-border" data-api-unique-id="locationmanagementview-r666acdf70897d216-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
          <DialogHeader className="space-y-3" data-api-unique-id="locationmanagementview-ra5dacb5a963af18e-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
            <div className="mx-auto w-12 h-12 rounded-full bg-destructive/10 flex items-center justify-center mb-2" data-api-unique-id="locationmanagementview-r760214c0d6a22674-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
              <AlertCircle className="h-6 w-6 text-destructive" data-api-unique-id="locationmanagementview-r722c75e900bb838e-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView" />
            </div>
            <DialogTitle className="text-xl text-center font-display" data-api-unique-id="locationmanagementview-ra9a14ec7f3c163d1-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">Delete Location</DialogTitle>
            <DialogDescription className="text-center text-muted-foreground" data-api-unique-id="locationmanagementview-r1945a71f8a3b4d08-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
              Are you sure you want to permanently delete <span className="text-foreground font-semibold" data-api-unique-id="locationmanagementview-r8e07b356caa08f86-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">"{state.deleteTarget?.location_name}"</span>? 
              This action cannot be undone and may affect active services.
            </DialogDescription>
          </DialogHeader>
          <div className="bg-destructive/5 border border-destructive/20 rounded-md p-3 text-xs text-destructive flex items-start gap-2 mt-2" data-api-unique-id="locationmanagementview-r4099e7c839e1270e-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
            <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" data-api-unique-id="locationmanagementview-r5c7b4ee3cb5b122b-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView" />
            <span data-api-unique-id="locationmanagementview-re062bcbd4c12b63d-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">Locations tied to active bookings cannot be deleted and will return an error from the system.</span>
          </div>
          <DialogFooter className="mt-6 flex flex-col sm:flex-row gap-3" data-api-unique-id="locationmanagementview-rcb4ad75aca13b03e-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
            <Button variant="outline" className="flex-1 h-11 border-border" onClick={handlers.closeDeleteDialog} data-api-unique-id="locationmanagementview-r0e0f07c55ac5c001-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
              Cancel
            </Button>
            <Button variant="destructive" className="flex-1 h-11 bg-destructive hover:bg-destructive/90" onClick={handlers.confirmDelete} disabled={state.isDeleting} data-api-unique-id="locationmanagementview-r333e62acd629f005-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView">
              {state.isDeleting ? <Loader2 className="h-4 w-4 animate-spin" data-api-unique-id="locationmanagementview-r2e53d4d5c7d22bcf-s2369903521" data-api-unique-page-name="src/backend/components/LocationManagementView" /> : 'Delete Permanent'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>;
};