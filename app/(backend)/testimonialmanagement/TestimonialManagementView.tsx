'use client'

import React from 'react';
import { Star, Pencil, Trash, User, Search, Plus, ChevronLeft, ChevronRight, X, Loader2 } from 'lucide-react';
import type { 
  TestimonialManagementState, 
  TestimonialManagementHandlers 
} from '@/backend/hooks/useTestimonialManagement';
import { STATUS_LABELS, SORT_LABELS } from '@/backend/hooks/useTestimonialManagement';

// shadcn components
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetFooter } from '@/components/ui/sheet';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import EditableImg from '@/@base/EditableImg';

interface Props {
  state: TestimonialManagementState;
  handlers: TestimonialManagementHandlers;
}

export const TestimonialManagementView = ({ state, handlers }: Props) => {
  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      {/* 1. Page Header Section */}
      <section data-controller-name="Testimonial Management Header" className="w-full border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-8 py-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-display font-semibold tracking-tight text-foreground">
                Testimonial Management
              </h1>
              <p className="text-muted-foreground text-sm mt-1 font-header">
                Curate customer experiences and control global frontend review visibility.
              </p>
            </div>
            <Button 
              onClick={() => handlers.setIsAdding(true)}
              className="bg-primary text-primary-foreground hover:bg-primary/90 transition-all font-semibold"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add New Testimonial
            </Button>
          </div>
        </div>
      </section>

      {/* 2. Main Content Workspace */}
      <section data-controller-name="Testimonial List Workspace" className="w-full">
        <div className="container mx-auto px-8 py-8">
          <div className="flex flex-col gap-6">
            
            {/* Filter & Control Bar */}
            <Card className="border-border bg-card shadow-xs overflow-hidden">
              <CardContent className="p-4">
                <div className="flex flex-wrap items-center gap-4">
                  <div className="flex-1 min-w-[280px] max-w-md relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      placeholder="Search by Customer Name..."
                      className="pl-10 h-10 bg-secondary border-border focus:ring-primary"
                      value={state.searchInput}
                      onChange={(e) => handlers.handleSearchChange(e.target.value)}
                      onCompositionStart={() => handlers.handleSearchCompositionStart()}
                      onCompositionEnd={() => handlers.handleSearchCompositionEnd()}
                    />
                  </div>
                  
                  <div className="w-[180px]">
                    <Select value={state.params.status || 'ALL'} onValueChange={handlers.handleStatusFilterChange}>
                      <SelectTrigger className="h-10 bg-secondary border-border">
                        <SelectValue placeholder="Status" />
                      </SelectTrigger>
                      <SelectContent className="rounded-none border-border">
                        <SelectItem value="ALL" className="rounded-none">All Status</SelectItem>
                        <SelectItem value="ACTIVE" className="rounded-none">{STATUS_LABELS['ACTIVE']}</SelectItem>
                        <SelectItem value="INACTIVE" className="rounded-none">{STATUS_LABELS['INACTIVE']}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="w-[200px]">
                    <Select value={state.sortBy} onValueChange={handlers.handleSortChange}>
                      <SelectTrigger className="h-10 bg-secondary border-border">
                        <SelectValue placeholder="Sort By" />
                      </SelectTrigger>
                      <SelectContent className="rounded-none border-border">
                        {Object.entries(SORT_LABELS).map(([key, label]) => (
                          <SelectItem key={key} value={key} className="rounded-none">{label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Data Table */}
            <Card className="border-border bg-card shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader className="bg-muted/30">
                    <TableRow className="hover:bg-transparent border-border">
                      <TableHead className="w-[300px] text-muted-foreground font-semibold">Customer</TableHead>
                      <TableHead className="text-muted-foreground font-semibold">Traveler Type</TableHead>
                      <TableHead className="text-muted-foreground font-semibold">Rating</TableHead>
                      <TableHead className="text-muted-foreground font-semibold">Status</TableHead>
                      <TableHead className="text-right text-muted-foreground font-semibold">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {state.isLoadingList ? (
                      <TableRow>
                        <TableCell colSpan={5} className="h-64 text-center">
                          <div className="flex flex-col items-center justify-center gap-2">
                            <Loader2 className="w-8 h-8 animate-spin text-primary" />
                            <span className="text-muted-foreground">Loading testimonials...</span>
                          </div>
                        </TableCell>
                      </TableRow>
                    ) : state.list.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={5} className="h-64 text-center">
                          <div className="flex flex-col items-center justify-center gap-4">
                            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center">
                              <Search className="w-8 h-8 text-muted-foreground" />
                            </div>
                            <p className="text-lg font-medium">No testimonials found</p>
                            <p className="text-sm text-muted-foreground">Try adjusting your search or filters.</p>
                          </div>
                        </TableCell>
                      </TableRow>
                    ) : (
                      state.list.map((item) => (
                        <TableRow key={item.id} className="border-border hover:bg-accent/30 transition-colors">
                          <TableCell>
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-full overflow-hidden border border-border bg-muted flex-shrink-0">
                                {item.photoUrl ? (
                                  <EditableImg 
                                    propKey={`list_avatar_${item.id}`}
                                    keywords={item.photoUrl}
                                    className="w-full h-full object-cover"
                                  />
                                ) : (
                                  <div className="w-full h-full flex items-center justify-center bg-secondary">
                                    <User className="w-5 h-5 text-muted-foreground" />
                                  </div>
                                )}
                              </div>
                              <span className="font-medium text-foreground line-clamp-1">{item.customerName}</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <span className="text-sm text-muted-foreground">{item.travelerType || '—'}</span>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-0.5">
                              {[1, 2, 3, 4, 5].map((star) => (
                                <Star 
                                  key={star} 
                                  className={`w-4 h-4 ${item.rating >= star ? 'fill-primary text-primary' : 'text-muted'}`} 
                                />
                              ))}
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge 
                              variant="outline" 
                              className={`rounded-sm px-2 py-0.5 text-[10px] uppercase tracking-wider font-bold ${
                                item.status === 'ACTIVE' 
                                ? 'bg-primary/10 text-primary border-primary/20' 
                                : 'bg-muted text-muted-foreground border-border'
                              }`}
                            >
                              {STATUS_LABELS[item.status]}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="hover:bg-accent hover:text-accent-foreground rounded-md transition-all"
                              onClick={() => handlers.navigateToEdit(item.id)}
                            >
                              <Pencil className="w-4 h-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>

              {/* Pagination Component */}
              <div className="p-4 border-t border-border flex items-center justify-between bg-card/50">
                <p className="text-xs text-muted-foreground">
                  Showing Page {state.page} of {state.totalPages || 1}
                </p>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-8 w-8 p-0 border-border"
                    disabled={state.page === 1 || state.isLoadingList}
                    onClick={() => handlers.setPage(p => Math.max(1, p - 1))}
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </Button>
                  <div className="flex items-center gap-1">
                    <span className="text-sm font-medium px-3">{state.page}</span>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-8 w-8 p-0 border-border"
                    disabled={state.page >= state.totalPages || state.isLoadingList}
                    onClick={() => handlers.setPage(p => Math.min(state.totalPages, p + 1))}
                  >
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* 3. Right Pane - Inspector & Form Panel */}
      <Sheet open={state.isFormOpen} onOpenChange={(open) => !open && handlers.handleCloseForm()}>
        <SheetContent side="right" className="w-full sm:max-w-md bg-card border-l border-border p-0 flex flex-col h-full overflow-hidden">
          <SheetHeader className="px-6 py-6 border-b border-border">
            <SheetTitle className="text-xl font-display font-semibold flex items-center gap-2">
              {state.isEditing ? <Pencil className="w-5 h-5 text-primary" /> : <Plus className="w-5 h-5 text-primary" />}
              {state.isEditing ? 'Edit Testimonial' : 'New Testimonial'}
            </SheetTitle>
          </SheetHeader>
          
          <div className="flex-1 overflow-y-auto px-6 py-8 space-y-8">
            {state.isLoadingForm ? (
              <div className="h-full flex flex-col items-center justify-center gap-3">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
                <span className="text-muted-foreground">Loading details...</span>
              </div>
            ) : (
              <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">
                {/* Media Section */}
                <div className="space-y-4">
                  <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Customer Photo</Label>
                  <div className="flex items-center gap-6">
                    <div className="relative group w-24 h-24 rounded-full overflow-hidden bg-secondary border-2 border-dashed border-border flex items-center justify-center">
                      {state.formFields.photoUrl ? (
                        <>
                          <EditableImg 
                            propKey="form_avatar_preview"
                            keywords={state.formFields.photoUrl}
                            description={`Avatar for ${state.formFields.customerName}`}
                            className="w-full h-full object-cover"
                          />
                          <button 
                            onClick={() => handlers.handleFormFieldChange('photoUrl', null)}
                            className="absolute inset-0 bg-destructive/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-destructive-foreground"
                          >
                            <X className="w-6 h-6" />
                          </button>
                        </>
                      ) : (
                        <User className="w-10 h-10 text-muted-foreground" />
                      )}
                    </div>
                    <div className="flex-1">
                      <Input 
                        type="file" 
                        accept="image/*" 
                        className="cursor-pointer file:bg-primary file:text-primary-foreground file:font-semibold file:border-0 h-10 border-border bg-secondary"
                        onChange={handlers.handleImageUpload} 
                        disabled={state.isSubmitting} 
                      />
                      <p className="text-[10px] text-muted-foreground mt-2 uppercase tracking-tight">JPG, PNG or GIF. Max 2MB.</p>
                    </div>
                  </div>
                </div>

                <Separator className="bg-border" />

                {/* Customer Details Group */}
                <div className="grid gap-6">
                  <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Customer Name</Label>
                    <Input
                      className="h-11 bg-input border-border focus:ring-primary"
                      value={state.formFields.customerName}
                      onChange={(e) => handlers.handleTextInputChange('customerName', e.target.value)}
                      disabled={state.isSubmitting}
                      placeholder="e.g. Alexander Pierce"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Traveler Type</Label>
                    <Input
                      className="h-11 bg-input border-border focus:ring-primary"
                      value={state.formFields.travelerType}
                      onChange={(e) => handlers.handleTextInputChange('travelerType', e.target.value)}
                      disabled={state.isSubmitting}
                      placeholder="e.g. Business Class, Solo Explorer"
                    />
                  </div>
                </div>

                {/* Feedback & Rating Group */}
                <div className="space-y-4 p-4 bg-secondary/50 rounded-lg border border-border">
                  <div className="space-y-3">
                    <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Satisfaction Rating</Label>
                    <div className="flex items-center gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => handlers.handleFormFieldChange('rating', star)}
                          disabled={state.isSubmitting}
                          className="focus:outline-none hover:scale-110 transition-transform disabled:opacity-50"
                        >
                          <Star 
                            className={`w-8 h-8 ${state.formFields.rating >= star ? 'fill-primary text-primary' : 'text-muted'}`} 
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Review Quote</Label>
                    <Textarea
                      className="min-h-[120px] bg-input border-border focus:ring-primary resize-none leading-relaxed"
                      value={state.formFields.quote}
                      onChange={(e) => handlers.handleTextInputChange('quote', e.target.value)}
                      disabled={state.isSubmitting}
                      placeholder="The service was beyond expectation. Highly recommend for luxury travel..."
                    />
                  </div>
                </div>

                {/* Control & Visibility Group */}
                <div className="space-y-6">
                  <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Display Priority</Label>
                    <Input
                      type="number"
                      className="h-11 bg-input border-border focus:ring-primary"
                      value={state.formFields.displayOrder.toString()}
                      onChange={(e) => handlers.handleFormFieldChange('displayOrder', parseInt(e.target.value) || 0)}
                      disabled={state.isSubmitting}
                    />
                    <p className="text-[10px] text-muted-foreground italic">Lower numbers appear first on the frontend.</p>
                  </div>
                  
                  <div className="flex items-center justify-between p-4 bg-primary/5 rounded-lg border border-primary/10">
                    <div className="space-y-0.5">
                      <Label className="text-sm font-semibold">Live Visibility</Label>
                      <p className="text-xs text-muted-foreground">Make this testimonial public immediately.</p>
                    </div>
                    <div className="flex items-center gap-3">
                       <span className={`text-[10px] font-bold uppercase ${state.formFields.status === 'ACTIVE' ? 'text-primary' : 'text-muted-foreground'}`}>
                        {state.formFields.status === 'ACTIVE' ? 'Active' : 'Inactive'}
                      </span>
                      <Switch
                        checked={state.formFields.status === 'ACTIVE'}
                        onCheckedChange={(checked) => handlers.handleFormFieldChange('status', checked ? 'ACTIVE' : 'INACTIVE')}
                        disabled={state.isSubmitting}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <SheetFooter className="p-6 border-t border-border bg-muted/20 sm:justify-between flex-row items-center gap-4">
            {state.isEditing && (
              <Button 
                variant="ghost" 
                className="text-destructive hover:bg-destructive/10 hover:text-destructive transition-colors font-semibold"
                onClick={handlers.handleDelete} 
                disabled={state.isSubmitting || state.isLoadingForm}
              >
                <Trash className="w-4 h-4 mr-2" />
                Delete
              </Button>
            )}
            <div className="flex items-center gap-3 ml-auto">
              <Button 
                variant="outline" 
                className="border-border hover:bg-accent h-11 px-6"
                onClick={handlers.handleCloseForm} 
                disabled={state.isSubmitting}
              >
                Cancel
              </Button>
              <Button 
                className="bg-primary text-primary-foreground hover:bg-primary/90 h-11 px-8 font-semibold shadow-sm"
                onClick={handlers.handleSave} 
                disabled={state.isSubmitting || state.isLoadingForm}
              >
                {state.isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Saving...
                  </>
                ) : 'Save Testimonial'}
              </Button>
            </div>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </div>
  );
};
