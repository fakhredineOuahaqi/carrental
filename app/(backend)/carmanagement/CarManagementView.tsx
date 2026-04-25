'use client'

import React from 'react';
import { 
  Plus, 
  Search, 
  RotateCcw, 
  ChevronLeft, 
  ChevronRight, 
  Fuel, 
  Settings2, 
  Users, 
  Euro, 
  Calendar, 
  Trash2, 
  Edit3, 
  ArrowLeft,
  LayoutGrid,
  CheckCircle2,
  Image as ImageIcon,
  X
} from 'lucide-react';
import { CarManagement } from '@/backend/route-params';
import { 
  STATUS_LABELS, 
  TRANSMISSION_LABELS, 
  FUEL_LABELS,
  type CarManagementState, 
  type CarManagementHandlers 
} from '@/backend/hooks/useCarManagement';

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import EditableImg from '@/@base/EditableImg';

import type { 
  CarStatus, 
  TransmissionType, 
  FuelType 
} from '@/backend/actions/CarManagement';

interface Props {
  state: CarManagementState;
  handlers: CarManagementHandlers;
}

export const CarManagementView = ({ state, handlers }: Props) => {
  
  // View 1: Fleet Inventory List
  const renderList = () => (
    <div className="flex flex-col gap-6">
      {/* Header Section */}
      <section data-controller-name="Fleet Overview" className="w-full bg-card/50 border-b border-border">
        <div className="container mx-auto px-8 py-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-3">
                <h1 className="text-3xl font-display font-semibold tracking-tight text-foreground">Fleet Management</h1>
                <Badge variant="secondary" className="bg-secondary text-secondary-foreground font-medium px-2.5 py-0.5">
                  {state.total} Vehicles
                </Badge>
              </div>
              <p className="text-muted-foreground text-sm font-body">Manage your luxury vehicle inventory and availability.</p>
            </div>
            <Button 
              onClick={() => handlers.setIsCreating(true)}
              className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold"
            >
              <Plus className="mr-2 h-4 w-4" /> Add New Vehicle
            </Button>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section data-controller-name="Inventory Filters" className="w-full">
        <div className="container mx-auto px-8">
          <Card className="bg-card border-border shadow-sm">
            <CardContent className="p-4">
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex-1 min-w-[240px]">
                  <Input 
                    placeholder="Search by model name..." 
                    value={state.tempKeyword}
                    onChange={(e) => handlers.setTempKeyword(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handlers.handleSearch()}
                    className="bg-input border-border focus:ring-primary h-10"
                  />
                </div>
                
                <div className="w-[200px]">
                  <Select 
                    value={state.params.categoryId} 
                    onValueChange={(val) => CarManagement.navigateToByCategory(handlers.router, { categoryId: val })}
                  >
                    <SelectTrigger className="bg-input border-border h-10">
                      <SelectValue placeholder="All Categories" />
                    </SelectTrigger>
                    <SelectContent className="bg-popover border-border rounded-md">
                      <SelectItem value="all">All Categories</SelectItem>
                      {state.categories.map(c => (
                        <SelectItem key={c.value} value={c.value}>{c.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="w-[180px]">
                  <Select 
                    value={state.params.status} 
                    onValueChange={(val) => CarManagement.navigateToByStatus(handlers.router, { status: val })}
                  >
                    <SelectTrigger className="bg-input border-border h-10">
                      <SelectValue placeholder="All Statuses" />
                    </SelectTrigger>
                    <SelectContent className="bg-popover border-border rounded-md">
                      <SelectItem value="all">All Statuses</SelectItem>
                      {Object.entries(STATUS_LABELS).map(([key, label]) => (
                        <SelectItem key={key} value={key}>{label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center gap-2">
                  <Button onClick={handlers.handleSearch} className="bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-6">
                    Search
                  </Button>
                  <Button variant="outline" onClick={handlers.handleResetFilters} className="border-border text-foreground hover:bg-accent hover:text-accent-foreground h-10">
                    <RotateCcw className="mr-2 h-4 w-4" /> Reset
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Main Data Table */}
      <section data-controller-name="Vehicle Inventory" className="w-full">
        <div className="container mx-auto px-8 pb-12">
          <Card className="bg-card border-border overflow-hidden">
            <div className="overflow-x-auto">
              <Table className="font-body">
                <TableHeader className="bg-muted/50">
                  <TableRow className="hover:bg-transparent border-border">
                    <TableHead className="w-[350px] font-semibold py-4">Vehicle Identity</TableHead>
                    <TableHead className="font-semibold py-4">Classification</TableHead>
                    <TableHead className="font-semibold py-4">Quick Specs</TableHead>
                    <TableHead className="font-semibold py-4">Economics</TableHead>
                    <TableHead className="font-semibold py-4">Status</TableHead>
                    <TableHead className="text-right font-semibold py-4">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {state.loading ? (
                    <TableRow><TableCell colSpan={6} className="h-40 text-center text-muted-foreground">Loading inventory...</TableCell></TableRow>
                  ) : state.list.length === 0 ? (
                    <TableRow><TableCell colSpan={6} className="h-40 text-center text-muted-foreground">No vehicles found matching your filters.</TableCell></TableRow>
                  ) : (
                    state.list.map(car => (
                      <TableRow key={car.id} className="hover:bg-accent/30 border-border transition-colors">
                        <TableCell className="py-4">
                          <div className="flex items-center gap-4">
                            <div className="h-16 w-24 rounded-md overflow-hidden bg-muted border border-border flex-shrink-0">
                              {car.primaryImageUrl ? (
                                <EditableImg 
                                  propKey={`car-thumb-${car.id}`} 
                                  keywords={car.primaryImageUrl}
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center text-muted-foreground"><ImageIcon size={20} /></div>
                              )}
                            </div>
                            <div className="space-y-0.5">
                              <p className="font-header font-bold text-foreground leading-tight line-clamp-1">{car.modelName}</p>
                              <div className="flex items-center text-xs text-muted-foreground gap-1.5">
                                <Calendar className="h-3 w-3" /> {car.year || 'N/A'}
                              </div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className="border-border text-muted-foreground font-normal bg-transparent">
                            {car.categoryName}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="grid grid-cols-1 gap-1 text-xs text-foreground/80">
                            <div className="flex items-center gap-2"><Settings2 className="h-3 w-3 text-primary" /> {TRANSMISSION_LABELS[car.transmission]}</div>
                            <div className="flex items-center gap-2"><Fuel className="h-3 w-3 text-primary" /> {FUEL_LABELS[car.fuelType]}</div>
                            <div className="flex items-center gap-2"><Users className="h-3 w-3 text-primary" /> {car.seats} Seats</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-0.5">
                            <div className="flex items-center text-primary font-bold"><Euro className="h-3.5 w-3.5 mr-0.5" />{car.dailyRate.toLocaleString()}<span className="text-[10px] text-muted-foreground font-normal ml-1">/day</span></div>
                            <p className="text-[11px] text-muted-foreground">Deposit: €{car.depositAmount}</p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge 
                            className={`font-medium ${
                              car.status === 'AVAILABLE' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' : 
                              car.status === 'MAINTENANCE' ? 'bg-amber-500/10 text-amber-500 border-amber-500/20' : 
                              'bg-rose-500/10 text-rose-500 border-rose-500/20'
                            }`}
                          >
                            {STATUS_LABELS[car.status]}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={() => CarManagement.navigateToEdit(handlers.router, { carId: car.id })}
                              className="text-muted-foreground hover:text-foreground hover:bg-accent"
                            >
                              <Edit3 className="h-4 w-4" />
                            </Button>
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={() => handlers.handleDelete(car.id)}
                              disabled={car.hasActiveBookings}
                              className="text-muted-foreground hover:text-destructive hover:bg-destructive/10"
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
            <div className="flex items-center justify-between px-6 py-4 bg-muted/30 border-t border-border">
              <p className="text-sm text-muted-foreground">
                Showing page <span className="font-semibold text-foreground">{state.page}</span>
              </p>
              <div className="flex items-center gap-2">
                <Button 
                  variant="outline" 
                  size="sm"
                  disabled={state.page <= 1} 
                  onClick={() => handlers.setPage(p => p - 1)}
                  className="border-border hover:bg-accent h-8"
                >
                  <ChevronLeft className="h-4 w-4 mr-1" /> Previous
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  disabled={state.list.length < state.pageSize} 
                  onClick={() => handlers.setPage(p => p + 1)}
                  className="border-border hover:bg-accent h-8"
                >
                  Next <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );

  // View 2: Vehicle Detail Form
  const renderForm = () => {
    if (state.formLoading) return (
      <div className="h-screen flex items-center justify-center bg-background">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="text-muted-foreground font-body">Synchronizing vehicle details...</p>
        </div>
      </div>
    );

    return (
      <div className="min-h-screen bg-background flex flex-col">
        {/* Sticky Header */}
        <header data-controller-name="Form Action Bar" className="sticky top-0 z-50 w-full bg-card/80 backdrop-blur-md border-b border-border">
          <div className="container mx-auto px-8 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={handlers.handleCloseForm}
                  className="text-muted-foreground hover:text-foreground"
                >
                  <ArrowLeft className="mr-2 h-4 w-4" /> Back to Fleet
                </Button>
                <Separator orientation="vertical" className="h-6" />
                <h2 className="text-xl font-header font-bold text-foreground">
                  {state.params.carId ? `Edit: ${state.formData.modelName}` : 'Register New Vehicle'}
                </h2>
              </div>
              <div className="flex items-center gap-3">
                <Button variant="ghost" onClick={handlers.handleCloseForm} className="text-muted-foreground hover:text-foreground">
                  Cancel
                </Button>
                <Button 
                  onClick={handlers.handleSave} 
                  disabled={state.saving}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold px-8 shadow-sm"
                >
                  {state.saving ? (
                    <><div className="animate-spin mr-2 h-4 w-4 border-b-2 border-primary-foreground rounded-full" /> Saving...</>
                  ) : (
                    <><CheckCircle2 className="mr-2 h-4 w-4" /> Save Vehicle</>
                  )}
                </Button>
              </div>
            </div>
          </div>
        </header>

        <form onSubmit={e => e.preventDefault()} className="flex-1 overflow-auto">
          <div className="container mx-auto px-8 py-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Column A: Content & Media */}
              <div className="lg:col-span-8 space-y-8">
                
                {/* Basic Details */}
                <Card className="bg-card border-border">
                  <CardHeader>
                    <CardTitle className="font-header text-lg">Core Information</CardTitle>
                    <CardDescription>Primary vehicle identification and descriptive details.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Model Name</label>
                        <Input 
                          value={state.formData.modelName} 
                          onChange={e => handlers.handleFormFieldChange('modelName', e.target.value)} 
                          placeholder="e.g. Porsche 911 Carrera"
                          className="bg-input border-border h-11"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">URL Slug</label>
                        <Input 
                          value={state.formData.slug} 
                          onChange={e => handlers.handleFormFieldChange('slug', e.target.value.toLowerCase())} 
                          placeholder="porsche-911-carrera"
                          className="bg-input border-border h-11"
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Category</label>
                      <Select 
                        value={state.formData.categoryId} 
                        onValueChange={(val) => handlers.handleFormFieldChange('categoryId', val)}
                      >
                        <SelectTrigger className="bg-input border-border h-11"><SelectValue placeholder="Select vehicle category" /></SelectTrigger>
                        <SelectContent className="bg-popover border-border">
                          {state.categories.map(c => (
                            <SelectItem key={c.value} value={c.value}>{c.label}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Short Headline</label>
                      <Input 
                        value={state.formData.shortDescription || ''} 
                        onChange={e => handlers.handleFormFieldChange('shortDescription', e.target.value || null)} 
                        placeholder="Premium sports car with unmatched performance"
                        className="bg-input border-border h-11"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Detailed Description</label>
                      <Textarea 
                        rows={6}
                        value={state.formData.description || ''} 
                        onChange={e => handlers.handleFormFieldChange('description', e.target.value || null)} 
                        placeholder="Detailed technical specifications, history, and unique selling points..."
                        className="bg-input border-border resize-none"
                      />
                    </div>
                  </CardContent>
                </Card>

                {/* Media Management */}
                <Card className="bg-card border-border">
                  <CardHeader>
                    <CardTitle className="font-header text-lg">Media & Gallery</CardTitle>
                    <CardDescription>Visual assets for the vehicle showcase.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-8">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Primary Hero Image</label>
                        <Input 
                          type="file" 
                          id="primary-upload"
                          className="hidden" 
                          accept="image/*" 
                          onChange={handlers.handlePrimaryImageUpload} 
                        />
                        <Button 
                          variant="outline" 
                          size="sm" 
                          asChild
                          className="border-border cursor-pointer"
                        >
                          <label htmlFor="primary-upload">Change Image</label>
                        </Button>
                      </div>
                      <div className="relative aspect-video rounded-lg overflow-hidden bg-muted border border-border group">
                        {state.formData.primaryImageUrl ? (
                          <EditableImg 
                            propKey="form-primary-preview" 
                            keywords={state.formData.primaryImageUrl}
                            needLargeImage
                            description={state.formData.modelName}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        ) : (
                          <div className="absolute inset-0 flex flex-col items-center justify-center text-muted-foreground gap-2">
                            <ImageIcon size={40} strokeWidth={1.5} />
                            <p className="text-sm">No primary image selected</p>
                          </div>
                        )}
                      </div>
                      <Input 
                        value={state.formData.primaryImageUrl} 
                        onChange={e => handlers.handleFormFieldChange('primaryImageUrl', e.target.value)} 
                        placeholder="Primary image URL (https://...)"
                        className="bg-input border-border text-xs"
                      />
                    </div>

                    <Separator className="bg-border" />

                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Gallery Collection</label>
                        <Input 
                          type="file" 
                          id="gallery-upload"
                          className="hidden" 
                          accept="image/*" 
                          onChange={handlers.handleGalleryUpload} 
                        />
                        <Button 
                          variant="secondary" 
                          size="sm" 
                          asChild
                          className="bg-secondary text-secondary-foreground cursor-pointer"
                        >
                          <label htmlFor="gallery-upload"><Plus className="mr-2 h-4 w-4" /> Add to Gallery</label>
                        </Button>
                      </div>
                      
                      {state.formData.gallery.length > 0 ? (
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                          {state.formData.gallery.map((img, idx) => (
                            <div key={idx} className="group relative bg-muted rounded-lg border border-border overflow-hidden">
                              <div className="aspect-square">
                                <EditableImg 
                                  propKey={`gallery-${idx}`} 
                                  keywords={img.imageUrl}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div className="p-2 space-y-2 bg-card/90">
                                <Input 
                                  placeholder="Alt text" 
                                  value={img.altText || ''} 
                                  onChange={e => handlers.updateGalleryAltText(idx, e.target.value)}
                                  className="h-7 text-[10px] bg-input border-border px-2"
                                />
                                <Button 
                                  variant="destructive" 
                                  size="sm" 
                                  onClick={() => handlers.removeGalleryImage(idx)}
                                  className="w-full h-7 text-[10px]"
                                >
                                  Remove
                                </Button>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="py-12 border-2 border-dashed border-border rounded-lg flex flex-col items-center justify-center text-muted-foreground">
                          <LayoutGrid size={32} strokeWidth={1} />
                          <p className="mt-2 text-sm">Gallery is currently empty</p>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Column B: Settings & Economics */}
              <div className="lg:col-span-4 space-y-8">
                
                {/* Status & Featured */}
                <Card className="bg-card border-border">
                  <CardContent className="p-6 space-y-6">
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Availability Status</label>
                      <Select 
                        value={state.formData.status} 
                        onValueChange={(val: CarStatus) => handlers.handleFormFieldChange('status', val)}
                      >
                        <SelectTrigger className="bg-input border-border h-11"><SelectValue /></SelectTrigger>
                        <SelectContent className="bg-popover border-border">
                          {Object.entries(STATUS_LABELS).map(([key, label]) => (
                            <SelectItem key={key} value={key}>{label}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg border border-border">
                      <div className="space-y-0.5">
                        <p className="text-sm font-semibold text-foreground">Featured</p>
                        <p className="text-xs text-muted-foreground">Show in hero section</p>
                      </div>
                      <Switch 
                        checked={state.formData.featured} 
                        onCheckedChange={checked => handlers.handleFormFieldChange('featured', checked)} 
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Display Order</label>
                      <Input 
                        type="number" 
                        value={state.formData.sortOrder} 
                        onChange={e => handlers.handleFormFieldChange('sortOrder', parseInt(e.target.value) || 0)} 
                        className="bg-input border-border h-11"
                      />
                    </div>
                  </CardContent>
                </Card>

                {/* Economics */}
                <Card className="bg-card border-border">
                  <CardHeader className="pb-4">
                    <CardTitle className="font-header text-lg">Pricing & Economics</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Daily Rate (€)</label>
                      <Input 
                        type="number" 
                        step="0.01" 
                        value={state.formData.dailyRate} 
                        onChange={e => handlers.handleFormFieldChange('dailyRate', parseFloat(e.target.value) || 0)} 
                        className="bg-input border-border font-mono"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Weekly Rate (€)</label>
                        <Input 
                          type="number" 
                          value={state.formData.weeklyRate || ''} 
                          onChange={e => handlers.handleFormFieldChange('weeklyRate', e.target.value ? parseFloat(e.target.value) : null)} 
                          className="bg-input border-border font-mono"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Monthly (€)</label>
                        <Input 
                          type="number" 
                          value={state.formData.monthlyRate || ''} 
                          onChange={e => handlers.handleFormFieldChange('monthlyRate', e.target.value ? parseFloat(e.target.value) : null)} 
                          className="bg-input border-border font-mono"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Security Deposit (€)</label>
                      <Input 
                        type="number" 
                        value={state.formData.depositAmount} 
                        onChange={e => handlers.handleFormFieldChange('depositAmount', parseFloat(e.target.value) || 0)} 
                        className="bg-input border-border font-mono"
                      />
                    </div>
                  </CardContent>
                </Card>

                {/* Technical Specs */}
                <Card className="bg-card border-border">
                  <CardHeader className="pb-4">
                    <CardTitle className="font-header text-lg">Technical Specifications</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Transmission</label>
                        <Select 
                          value={state.formData.transmission} 
                          onValueChange={(val: TransmissionType) => handlers.handleFormFieldChange('transmission', val)}
                        >
                          <SelectTrigger className="bg-input border-border"><SelectValue /></SelectTrigger>
                          <SelectContent className="bg-popover border-border">
                            {Object.entries(TRANSMISSION_LABELS).map(([key, label]) => (
                              <SelectItem key={key} value={key}>{label}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Fuel Type</label>
                        <Select 
                          value={state.formData.fuelType} 
                          onValueChange={(val: FuelType) => handlers.handleFormFieldChange('fuelType', val)}
                        >
                          <SelectTrigger className="bg-input border-border"><SelectValue /></SelectTrigger>
                          <SelectContent className="bg-popover border-border">
                            {Object.entries(FUEL_LABELS).map(([key, label]) => (
                              <SelectItem key={key} value={key}>{label}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-muted-foreground uppercase">Seats</label>
                        <Input type="number" value={state.formData.seats} onChange={e => handlers.handleFormFieldChange('seats', parseInt(e.target.value) || 0)} className="bg-input border-border h-9" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-muted-foreground uppercase">Doors</label>
                        <Input type="number" value={state.formData.doors} onChange={e => handlers.handleFormFieldChange('doors', parseInt(e.target.value) || 0)} className="bg-input border-border h-9" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-muted-foreground uppercase">Luggage</label>
                        <Input type="number" value={state.formData.luggage} onChange={e => handlers.handleFormFieldChange('luggage', parseInt(e.target.value) || 0)} className="bg-input border-border h-9" />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Amenities */}
                <Card className="bg-card border-border">
                  <CardHeader className="pb-4">
                    <CardTitle className="font-header text-lg">Features & Amenities</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex gap-2">
                      <Input 
                        placeholder="Add feature (e.g. GPS)" 
                        value={state.newAmenity}
                        onChange={e => handlers.setNewAmenity(e.target.value)}
                        onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), handlers.addAmenity())}
                        className="bg-input border-border"
                      />
                      <Button type="button" size="sm" onClick={handlers.addAmenity} className="bg-primary text-primary-foreground">Add</Button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {state.formData.amenitiesJson?.items?.map(item => (
                        <Badge key={item} variant="secondary" className="bg-accent text-accent-foreground px-3 py-1 flex items-center gap-2">
                          {item}
                          <X className="h-3 w-3 cursor-pointer hover:text-destructive" onClick={() => handlers.removeAmenity(item)} />
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

            </div>
          </div>
        </form>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-background font-body text-foreground">
      {state.isFormOpen ? renderForm() : renderList()}
    </div>
  );
}
