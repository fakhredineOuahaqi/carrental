'use client'

import React from 'react';
import { 
  Search, 
  Plus, 
  MapPin, 
  Plane, 
  Building2, 
  Edit2, 
  Trash2, 
  ChevronLeft, 
  ChevronRight,
  AlertCircle,
  Loader2
} from "lucide-react";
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

export const LocationManagementView = ({ state, handlers }: Props) => {
  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      {/* Header Section */}
      <section className="w-full border-b border-border bg-card/50 backdrop-blur-sm" data-controller-name="Location Header">
        <div className="container mx-auto px-8 py-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h1 className="text-3xl font-display font-semibold tracking-tight text-foreground">
                Location Management
              </h1>
              <p className="text-muted-foreground mt-1 text-sm">
                Configure and manage operational hubs, airports, and city service areas.
              </p>
            </div>
            <Button 
              onClick={handlers.handleAddClick}
              className="bg-primary text-primary-foreground hover:bg-primary/90 font-medium px-6 h-11"
            >
              <Plus className="mr-2 h-4 w-4" /> Add New Location
            </Button>
          </div>
        </div>
      </section>

      {/* Filter & Table Section */}
      <section className="w-full" data-controller-name="Location Table List">
        <div className="container mx-auto px-8 py-8">
          <Card className="border-border bg-card overflow-hidden">
            {/* Toolbar */}
            <div className="p-4 border-b border-border bg-accent/30 flex flex-wrap items-center gap-4">
              <div className="w-full md:w-64">
                <Select 
                  value={state.statusParam || 'ALL'} 
                  onValueChange={handlers.handleStatusFilterChange}
                >
                  <SelectTrigger className="h-10 bg-input border-border focus:ring-primary">
                    <SelectValue placeholder="Filter by Status" />
                  </SelectTrigger>
                  <SelectContent className="rounded-md">
                    <SelectItem value="ALL">All Status</SelectItem>
                    <SelectItem value="ACTIVE">{state.statusLabels['ACTIVE']}</SelectItem>
                    <SelectItem value="INACTIVE">{state.statusLabels['INACTIVE']}</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex-1 min-w-[280px]">
                <Input 
                  placeholder="Search by city, airport or location name..." 
                  value={state.localSearchInput}
                  onChange={(e) => handlers.handleSearchInputChange(e.target.value)}
                  onCompositionStart={handlers.handleCompositionStart}
                  onCompositionEnd={handlers.handleCompositionEnd}
                  className="h-10 bg-input border-border focus:ring-primary px-4"
                />
              </div>
            </div>

            {/* Table Area */}
            <div className="relative">
              <Table>
                <TableHeader className="bg-muted/50">
                  <TableRow className="hover:bg-transparent border-border">
                    <TableHead className="w-[350px] font-header text-muted-foreground py-4">Location Details</TableHead>
                    <TableHead className="font-header text-muted-foreground py-4">Type</TableHead>
                    <TableHead className="font-header text-muted-foreground py-4">Airport Info</TableHead>
                    <TableHead className="font-header text-muted-foreground py-4">Status</TableHead>
                    <TableHead className="text-right font-header text-muted-foreground py-4 pr-6">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {state.isLoadingList ? (
                    <TableRow>
                      <TableCell colSpan={5} className="h-64 text-center">
                        <div className="flex flex-col items-center justify-center gap-3">
                          <Loader2 className="h-8 w-8 animate-spin text-primary" />
                          <p className="text-muted-foreground animate-pulse">Retrieving global locations...</p>
                        </div>
                      </TableCell>
                    </TableRow>
                  ) : state.locations.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={5} className="h-64 text-center">
                        <div className="flex flex-col items-center justify-center gap-2 opacity-60">
                          <MapPin className="h-12 w-12 text-muted-foreground" />
                          <p className="text-lg font-medium">No locations found</p>
                          <p className="text-sm">Try adjusting your filters or add a new entry.</p>
                        </div>
                      </TableCell>
                    </TableRow>
                  ) : (
                    state.locations.map((loc) => (
                      <TableRow key={loc.location_id} className="border-border hover:bg-accent/50 transition-colors group">
                        <TableCell className="py-4">
                          <div className="flex items-center gap-4">
                            <div className="h-16 w-16 rounded-md overflow-hidden bg-muted flex-shrink-0 border border-border">
                              <EditableImg 
                                propKey={`loc-${loc.location_id}`}
                                keywords={loc.location_imageUrl}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="flex flex-col min-w-0">
                              <span className="font-header font-semibold text-foreground truncate block">
                                {loc.location_name}
                              </span>
                              <span className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                                <MapPin className="h-3 w-3" />
                                {loc.location_cityName}
                                {loc.location_address && ` • ${loc.location_address}`}
                              </span>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          {loc.location_isAirport ? (
                            <Badge variant="outline" className="border-primary/30 bg-primary/5 text-primary gap-1 px-2 py-0.5">
                              <Plane className="h-3 w-3" /> Airport
                            </Badge>
                          ) : (
                            <Badge variant="outline" className="border-border bg-accent/20 text-muted-foreground gap-1 px-2 py-0.5">
                              <Building2 className="h-3 w-3" /> City Hub
                            </Badge>
                          )}
                        </TableCell>
                        <TableCell>
                          {loc.location_isAirport ? (
                            <div className="flex flex-col">
                              <span className="text-sm font-medium">{loc.location_airportName}</span>
                              <span className="text-xs text-primary/80 font-mono tracking-wider">{loc.location_airportCode}</span>
                            </div>
                          ) : (
                            <span className="text-muted-foreground text-sm italic">—</span>
                          )}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div className={`h-2 w-2 rounded-full ${loc.location_status === 'ACTIVE' ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 'bg-muted-foreground'}`} />
                            <span className="text-sm font-medium">
                              {state.statusLabels[loc.location_status]}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className="text-right pr-6">
                          <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Button 
                              variant="ghost" 
                              size="icon" 
                              className="h-8 w-8 hover:bg-accent hover:text-accent-foreground text-muted-foreground"
                              onClick={() => handlers.handleEditClick(loc.location_id)}
                            >
                              <Edit2 className="h-4 w-4" />
                            </Button>
                            <Button 
                              variant="ghost" 
                              size="icon" 
                              className="h-8 w-8 hover:bg-destructive hover:text-destructive-foreground text-muted-foreground"
                              onClick={() => handlers.handleDeleteClick(loc)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>

            {/* Pagination */}
            {state.totalPages > 1 && (
              <div className="px-6 py-4 border-t border-border bg-accent/10 flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  Showing page <span className="text-foreground font-medium">{state.page}</span> of <span className="text-foreground font-medium">{state.totalPages}</span>
                </span>
                <div className="flex items-center gap-2">
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="h-8 w-8 p-0"
                    disabled={state.page <= 1} 
                    onClick={() => handlers.handlePageChange(state.page - 1)}
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="h-8 w-8 p-0"
                    disabled={state.page >= state.totalPages} 
                    onClick={() => handlers.handlePageChange(state.page + 1)}
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}
          </Card>
        </div>
      </section>

      {/* Add / Edit Drawer */}
      <Sheet open={state.isDrawerOpen} onOpenChange={handlers.handleDrawerOpenChange}>
        <SheetContent className="sm:max-w-xl bg-card border-l border-border p-0 flex flex-col h-full">
          <SheetHeader className="p-6 border-b border-border bg-accent/20">
            <SheetTitle className="text-2xl font-display text-foreground flex items-center gap-2">
              {state.drawerMode === 'ADD' ? <Plus className="h-5 w-5 text-primary" /> : <Edit2 className="h-5 w-5 text-primary" />}
              {state.drawerMode === 'ADD' ? 'Add New Location' : 'Edit Location Details'}
            </SheetTitle>
            <SheetDescription>
              {state.drawerMode === 'ADD' 
                ? 'Create a new service hub for your fleet operations.' 
                : 'Update the information and settings for this operational hub.'}
            </SheetDescription>
          </SheetHeader>
          
          <ScrollArea className="flex-1 p-6">
            {state.isLoadingDetail ? (
              <div className="h-full flex flex-col items-center justify-center gap-4 py-20">
                <Loader2 className="h-10 w-10 animate-spin text-primary" />
                <p className="text-muted-foreground">Loading entry details...</p>
              </div>
            ) : (
              <form className="space-y-8 pb-10">
                {/* Section: Core Identification */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-bold uppercase tracking-widest text-primary/70">01 Identification</span>
                    <Separator className="flex-1 bg-border" />
                  </div>
                  <div className="grid gap-4">
                    <div className="space-y-2">
                      <Label className="text-sm text-muted-foreground font-medium">Location Name</Label>
                      <Input 
                        value={state.formData.location_name} 
                        onChange={(e) => handlers.handleFormChange('location_name', e.target.value)} 
                        className="h-11 bg-input border-border focus:ring-primary"
                        placeholder="e.g. Heathrow T5 Hub"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label className="text-sm text-muted-foreground font-medium">City Name</Label>
                        <Input 
                          value={state.formData.location_cityName} 
                          onChange={(e) => handlers.handleFormChange('location_cityName', e.target.value)} 
                          className="h-11 bg-input border-border focus:ring-primary"
                          placeholder="London"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-sm text-muted-foreground font-medium">Address (Optional)</Label>
                        <Input 
                          value={state.formData.location_address} 
                          onChange={(e) => handlers.handleFormChange('location_address', e.target.value)} 
                          className="h-11 bg-input border-border focus:ring-primary"
                          placeholder="Starlight Way"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Section: Configuration */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-bold uppercase tracking-widest text-primary/70">02 Configuration</span>
                    <Separator className="flex-1 bg-border" />
                  </div>
                  <div className="flex items-center justify-between p-4 bg-accent/30 border border-border rounded-lg">
                    <div className="flex flex-col gap-0.5">
                      <Label className="text-sm font-semibold text-foreground">Is Airport Location</Label>
                      <p className="text-xs text-muted-foreground">Enable specialized airport handling logic</p>
                    </div>
                    <Switch 
                      checked={state.formData.location_isAirport} 
                      onCheckedChange={(checked) => handlers.handleFormChange('location_isAirport', checked)} 
                      className="data-[state=checked]:bg-primary"
                    />
                  </div>
                  
                  {state.formData.location_isAirport && (
                    <div className="grid gap-4 p-4 border border-border bg-accent/10 rounded-lg animate-in fade-in slide-in-from-top-1 duration-300">
                      <div className="space-y-2">
                        <Label className="text-sm text-muted-foreground font-medium">Full Airport Name</Label>
                        <Input 
                          value={state.formData.location_airportName} 
                          onChange={(e) => handlers.handleFormChange('location_airportName', e.target.value)} 
                          className="h-11 bg-input border-border focus:ring-primary"
                          placeholder="London Heathrow Airport"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-sm text-muted-foreground font-medium">IATA Airport Code</Label>
                        <Input 
                          value={state.formData.location_airportCode} 
                          onChange={(e) => handlers.handleFormChange('location_airportCode', e.target.value)} 
                          className="h-11 bg-input border-border focus:ring-primary font-mono uppercase"
                          placeholder="LHR"
                          maxLength={3}
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Section: Media & Content */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-bold uppercase tracking-widest text-primary/70">03 Media & Description</span>
                    <Separator className="flex-1 bg-border" />
                  </div>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label className="text-sm text-muted-foreground font-medium">Cover Image URL</Label>
                      <Input 
                        value={state.formData.location_imageUrl} 
                        onChange={(e) => handlers.handleFormChange('location_imageUrl', e.target.value)} 
                        className="h-11 bg-input border-border focus:ring-primary"
                        placeholder="https://images.unsplash.com/..."
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-sm text-muted-foreground font-medium">Short Note (Summary)</Label>
                      <Input 
                        value={state.formData.location_shortNote} 
                        onChange={(e) => handlers.handleFormChange('location_shortNote', e.target.value)} 
                        className="h-11 bg-input border-border focus:ring-primary"
                        placeholder="Brief summary for list views"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-sm text-muted-foreground font-medium">Detailed Description</Label>
                      <Textarea 
                        value={state.formData.location_description} 
                        onChange={(e) => handlers.handleFormChange('location_description', e.target.value)} 
                        className="min-h-[120px] bg-input border-border focus:ring-primary resize-none"
                        placeholder="Full details about facilities, pickup points, etc."
                      />
                    </div>
                  </div>
                </div>

                {/* Section: Visibility */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-bold uppercase tracking-widest text-primary/70">04 Visibility</span>
                    <Separator className="flex-1 bg-border" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm text-muted-foreground font-medium">Operational Status</Label>
                    <Select 
                      value={state.formData.location_status} 
                      onValueChange={(val: any) => handlers.handleFormChange('location_status', val)}
                    >
                      <SelectTrigger className="h-11 bg-input border-border focus:ring-primary">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ACTIVE">{state.statusLabels['ACTIVE']}</SelectItem>
                        <SelectItem value="INACTIVE">{state.statusLabels['INACTIVE']}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </form>
            )}
          </ScrollArea>

          <SheetFooter className="p-6 border-t border-border bg-accent/20 sm:flex-row gap-3">
            <Button 
              variant="outline" 
              className="flex-1 h-11 border-border hover:bg-accent text-foreground"
              onClick={() => handlers.handleDrawerOpenChange(false)}
            >
              Cancel
            </Button>
            <Button 
              className="flex-1 h-11 bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/10"
              onClick={handlers.handleSave} 
              disabled={state.isSaving || state.isLoadingDetail}
            >
              {state.isSaving ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Saving...
                </>
              ) : 'Save Location'}
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>

      {/* Delete Confirmation Dialog */}
      <Dialog open={!!state.deleteTarget} onOpenChange={(open) => !open && handlers.closeDeleteDialog()}>
        <DialogContent className="max-w-md bg-card border border-border">
          <DialogHeader className="space-y-3">
            <div className="mx-auto w-12 h-12 rounded-full bg-destructive/10 flex items-center justify-center mb-2">
              <AlertCircle className="h-6 w-6 text-destructive" />
            </div>
            <DialogTitle className="text-xl text-center font-display">Delete Location</DialogTitle>
            <DialogDescription className="text-center text-muted-foreground">
              Are you sure you want to permanently delete <span className="text-foreground font-semibold">"{state.deleteTarget?.location_name}"</span>? 
              This action cannot be undone and may affect active services.
            </DialogDescription>
          </DialogHeader>
          <div className="bg-destructive/5 border border-destructive/20 rounded-md p-3 text-xs text-destructive flex items-start gap-2 mt-2">
            <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />
            <span>Locations tied to active bookings cannot be deleted and will return an error from the system.</span>
          </div>
          <DialogFooter className="mt-6 flex flex-col sm:flex-row gap-3">
            <Button 
              variant="outline" 
              className="flex-1 h-11 border-border" 
              onClick={handlers.closeDeleteDialog}
            >
              Cancel
            </Button>
            <Button 
              variant="destructive" 
              className="flex-1 h-11 bg-destructive hover:bg-destructive/90" 
              onClick={handlers.confirmDelete} 
              disabled={state.isDeleting}
            >
              {state.isDeleting ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : 'Delete Permanent'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
