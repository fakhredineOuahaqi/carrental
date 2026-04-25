'use client'

import React from 'react';
import { 
  Plus, 
  Search, 
  Copy, 
  Trash2, 
  ChevronUp, 
  ChevronDown, 
  ArrowLeft, 
  ArrowRight, 
  Image as ImageIcon, 
  Settings2, 
  Layers,
  Sparkles,
  ChevronRight
} from 'lucide-react';
import type { ServiceStatus } from '@/backend/actions/ServiceManagement';
import {
  ServiceManagementState,
  ServiceManagementHandlers,
  STATUS_LABELS
} from '@/backend/hooks/useServiceManagement';

// UI Components
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import EditableImg from '@/@base/EditableImg';

interface Props {
  state: ServiceManagementState;
  handlers: ServiceManagementHandlers;
}

export const ServiceManagementView = ({ state, handlers }: Props) => {
  return (
    <div className="min-h-screen bg-background font-body text-foreground">
      {/* 1. Header Section */}
      <section className="w-full border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-30" data-controller-name="Header Section">
        <div className="container mx-auto px-8 py-4">
          <div className="flex flex-col gap-2 mb-4">
            <nav className="flex items-center gap-2 text-xs text-muted-foreground uppercase tracking-widest font-display">
              <span>Admin</span>
              <ChevronRight className="w-3 h-3" />
              <span>Service Operations</span>
              <ChevronRight className="w-3 h-3" />
              <span className="text-primary font-semibold">Service Management</span>
            </nav>
          </div>
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <h1 className="text-3xl font-display font-semibold tracking-tight text-foreground">Service Management</h1>
              <p className="text-sm text-muted-foreground">Configure, catalog, and manage your luxury service offerings.</p>
            </div>
            <Button 
              onClick={handlers.navigateToCreate}
              className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-xs font-semibold px-6 h-11"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add New Service
            </Button>
          </div>
        </div>
      </section>

      {/* 2. Main Content Split Pane */}
      <section className="w-full" data-controller-name="Service Management Workspace">
        <div className="container mx-auto px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Pane: Service Directory */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <Card className="border-border bg-card shadow-sm overflow-hidden flex flex-col h-full">
                <CardHeader className="pb-4 border-b border-border">
                  <CardTitle className="text-lg font-header font-bold flex items-center gap-2">
                    <Layers className="w-5 h-5 text-primary" />
                    Service Directory
                  </CardTitle>
                </CardHeader>
                
                <div className="p-4 bg-muted/30 flex flex-col gap-3">
                  <div className="flex gap-2 flex-wrap lg:flex-nowrap">
                    <div className="relative flex-1 min-w-[200px]">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        placeholder="Search services..."
                        className="pl-10 h-10 bg-input border-border focus:ring-primary"
                        value={state.searchKeyword}
                        onChange={(e) => handlers.setSearchKeyword(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handlers.handleSearchSubmit()}
                      />
                    </div>
                    <Select
                      value={state.routeStatus || "ALL"}
                      onValueChange={handlers.handleFilterChange}
                    >
                      <SelectTrigger className="w-[140px] h-10 bg-input border-border">
                        <SelectValue placeholder="Status" />
                      </SelectTrigger>
                      <SelectContent className="rounded-none">
                        <SelectItem className="rounded-none" value="ALL">All Status</SelectItem>
                        <SelectItem className="rounded-none" value="ACTIVE">{STATUS_LABELS.ACTIVE}</SelectItem>
                        <SelectItem className="rounded-none" value="INACTIVE">{STATUS_LABELS.INACTIVE}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button 
                    variant="secondary" 
                    className="w-full h-10 bg-secondary text-secondary-foreground hover:bg-secondary/80"
                    onClick={handlers.handleSearchSubmit}
                  >
                    Apply Filters
                  </Button>
                </div>

                <div className="relative overflow-x-auto min-h-[400px]">
                  <Table>
                    <TableHeader className="bg-muted/50">
                      <TableRow className="hover:bg-transparent border-b border-border">
                        <TableHead className="w-[200px] text-xs font-bold uppercase tracking-wider text-muted-foreground">Service Identity</TableHead>
                        <TableHead className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Order</TableHead>
                        <TableHead className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Status</TableHead>
                        <TableHead className="text-right text-xs font-bold uppercase tracking-wider text-muted-foreground">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {state.isListLoading && state.services.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={4} className="h-40 text-center text-muted-foreground animate-pulse">
                            Loading directory data...
                          </TableCell>
                        </TableRow>
                      ) : state.services.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={4} className="h-40 text-center text-muted-foreground">
                            No services matching your criteria.
                          </TableCell>
                        </TableRow>
                      ) : (
                        state.services.map(service => (
                          <TableRow key={service.service_id} className="border-b border-border/50 hover:bg-accent group">
                            <TableCell className="py-4">
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-md border border-border bg-muted overflow-hidden flex-shrink-0">
                                  <EditableImg 
                                    propKey={`icon-${service.service_id}`}
                                    keywords={service.service_iconUrl}
                                    className="w-full h-full object-cover"
                                  />
                                </div>
                                <div className="min-w-0">
                                  <div className="font-semibold text-sm truncate leading-none mb-1 group-hover:text-primary transition-colors">
                                    {service.service_title}
                                  </div>
                                  <div className="text-[10px] text-muted-foreground truncate uppercase tracking-tighter">
                                    {service.service_slug}
                                  </div>
                                </div>
                              </div>
                            </TableCell>
                            <TableCell>
                              <Badge variant="outline" className="font-mono text-xs border-border bg-background">
                                {service.service_displayOrder}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <Badge className={
                                service.service_status === 'ACTIVE' 
                                ? "bg-primary text-primary-foreground text-[10px]" 
                                : "bg-muted text-muted-foreground text-[10px]"
                              }>
                                {STATUS_LABELS[service.service_status]}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-right space-x-1">
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 hover:bg-primary hover:text-primary-foreground transition-all"
                                onClick={() => handlers.navigateToEdit(service.service_id)}
                              >
                                <Settings2 className="w-4 h-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 hover:bg-secondary hover:text-secondary-foreground"
                                onClick={() => handlers.handleDuplicate(service.service_id)}
                                disabled={state.isActionLoading}
                              >
                                <Copy className="w-4 h-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 hover:bg-destructive hover:text-destructive-foreground"
                                onClick={() => handlers.triggerDelete(service.service_id)}
                                disabled={state.isActionLoading}
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))
                      )}
                    </TableBody>
                  </Table>
                </div>

                <CardContent className="mt-auto p-4 border-t border-border bg-card">
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-xs text-muted-foreground">
                      Page <span className="font-bold text-foreground">{state.page}</span> of {state.totalPages}
                    </p>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="h-8 w-8 p-0"
                        disabled={state.page <= 1 || state.isListLoading}
                        onClick={() => handlers.handlePageChange(state.page - 1)}
                      >
                        <ArrowLeft className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="h-8 w-8 p-0"
                        disabled={state.page >= state.totalPages || state.isListLoading}
                        onClick={() => handlers.handlePageChange(state.page + 1)}
                      >
                        <ArrowRight className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Pane: Service Configuration Form */}
            <div className="lg:col-span-7">
              <Card className="border-border bg-card shadow-md flex flex-col h-full sticky top-[130px]">
                <CardHeader className="border-b border-border pb-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <CardTitle className="text-xl font-header font-bold text-primary">
                        {state.isEditing ? 'Update Service Details' : 'Create New Service'}
                      </CardTitle>
                      <CardDescription className="text-xs uppercase tracking-widest text-muted-foreground mt-1">
                        {state.isEditing ? `Refining: ${state.formValues.title}` : 'Drafting new offering'}
                      </CardDescription>
                    </div>
                    {state.formValues.status && (
                       <Badge className={
                        state.formValues.status === 'ACTIVE' 
                        ? "bg-primary text-primary-foreground" 
                        : "bg-muted text-muted-foreground"
                      }>
                        {STATUS_LABELS[state.formValues.status]}
                      </Badge>
                    )}
                  </div>
                </CardHeader>

                <div className="max-h-[calc(100vh-280px)] overflow-y-auto custom-scrollbar p-6">
                  {state.isFormLoading ? (
                    <div className="flex flex-col items-center justify-center h-80 space-y-4">
                      <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
                      <p className="text-sm text-muted-foreground">Loading configuration suite...</p>
                    </div>
                  ) : (
                    <form className="space-y-10" onSubmit={e => e.preventDefault()}>
                      {/* Section: Core Information */}
                      <div className="space-y-4">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-1 h-4 bg-primary rounded-full" />
                          <h3 className="text-sm font-bold uppercase tracking-wider">Core Information</h3>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <label className="text-xs font-semibold text-muted-foreground">Service Title</label>
                            <Input
                              className="bg-input border-border h-11"
                              value={state.formValues.title}
                              onChange={(e) => handlers.handleFormFieldChange('title', e.target.value)}
                              placeholder="e.g., Executive Airport Transfer"
                            />
                          </div>
                          <div className="space-y-2">
                            <label className="text-xs font-semibold text-muted-foreground">URL Slug</label>
                            <div className="flex gap-2">
                              <Input
                                className="bg-input border-border h-11 flex-1 font-mono text-[13px]"
                                value={state.formValues.slug}
                                onChange={(e) => handlers.handleFormFieldChange('slug', e.target.value)}
                                placeholder="airport-transfer"
                              />
                              <Button 
                                type="button" 
                                variant="secondary" 
                                className="h-11 px-3 bg-secondary text-secondary-foreground hover:bg-secondary/80"
                                onClick={handlers.handleGenerateSlug}
                              >
                                <Sparkles className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-semibold text-muted-foreground">Description</label>
                          <Textarea
                            className="bg-input border-border min-h-[120px] resize-none"
                            value={state.formValues.description}
                            onChange={(e) => handlers.handleFormFieldChange('description', e.target.value)}
                            placeholder="Detailed description of the service deliverables and value..."
                          />
                        </div>
                      </div>

                      <Separator className="bg-border/40" />

                      {/* Section: Visual Assets */}
                      <div className="space-y-4">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-1 h-4 bg-primary rounded-full" />
                          <h3 className="text-sm font-bold uppercase tracking-wider">Visual Identity</h3>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-3">
                            <label className="text-xs font-semibold text-muted-foreground">Icon Asset (URL)</label>
                            <Input
                              className="bg-input border-border"
                              value={state.formValues.iconUrl}
                              onChange={(e) => handlers.handleFormFieldChange('iconUrl', e.target.value)}
                              placeholder="https://example.com/icon.svg"
                            />
                            <div className="aspect-square w-20 rounded-lg bg-muted border border-border flex items-center justify-center overflow-hidden">
                              {state.formValues.iconUrl ? (
                                <EditableImg 
                                  propKey="form-icon-preview" 
                                  keywords={state.formValues.iconUrl} 
                                  className="w-full h-full object-contain p-2"
                                />
                              ) : (
                                <ImageIcon className="w-6 h-6 text-muted-foreground/30" />
                              )}
                            </div>
                          </div>
                          <div className="space-y-3">
                            <label className="text-xs font-semibold text-muted-foreground">Feature Image (URL)</label>
                            <Input
                              className="bg-input border-border"
                              value={state.formValues.imageUrl}
                              onChange={(e) => handlers.handleFormFieldChange('imageUrl', e.target.value)}
                              placeholder="https://example.com/feature.jpg"
                            />
                            <div className="aspect-video w-full rounded-lg bg-muted border border-border flex items-center justify-center overflow-hidden relative">
                              {state.formValues.imageUrl ? (
                                <EditableImg 
                                  propKey="form-image-preview" 
                                  keywords={state.formValues.imageUrl} 
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <ImageIcon className="w-8 h-8 text-muted-foreground/30" />
                              )}
                            </div>
                          </div>
                        </div>
                      </div>

                      <Separator className="bg-border/40" />

                      {/* Section: Value Proposition */}
                      <div className="space-y-4">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <div className="w-1 h-4 bg-primary rounded-full" />
                            <h3 className="text-sm font-bold uppercase tracking-wider">Service Benefits</h3>
                          </div>
                          <Button 
                            type="button" 
                            size="sm" 
                            variant="outline" 
                            className="h-8 border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                            onClick={handlers.handleBenefitAdd}
                          >
                            <Plus className="w-3.5 h-3.5 mr-1.5" />
                            Add Point
                          </Button>
                        </div>
                        <div className="space-y-3">
                          {state.formValues.benefits.map((benefit, index) => (
                            <div key={index} className="group flex items-center gap-2 animate-in fade-in slide-in-from-top-1 duration-200">
                              <div className="flex flex-col gap-1">
                                <Button 
                                  variant="ghost" 
                                  size="icon" 
                                  className="h-5 w-5 hover:bg-muted p-0"
                                  onClick={() => handlers.handleBenefitMoveUp(index)} 
                                  disabled={index === 0}
                                >
                                  <ChevronUp className="w-3 h-3" />
                                </Button>
                                <Button 
                                  variant="ghost" 
                                  size="icon" 
                                  className="h-5 w-5 hover:bg-muted p-0"
                                  onClick={() => handlers.handleBenefitMoveDown(index)} 
                                  disabled={index === state.formValues.benefits.length - 1}
                                >
                                  <ChevronDown className="w-3 h-3" />
                                </Button>
                              </div>
                              <Input
                                className="flex-1 bg-input border-border h-10 text-sm"
                                value={benefit}
                                onChange={(e) => handlers.handleBenefitChange(index, e.target.value)}
                                placeholder="e.g. Complimentary Wi-Fi and Refreshments"
                              />
                              <Button 
                                variant="ghost" 
                                size="icon" 
                                className="h-10 w-10 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                                onClick={() => handlers.handleBenefitRemove(index)}
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          ))}
                          {state.formValues.benefits.length === 0 && (
                            <div className="text-center py-6 border-2 border-dashed border-border rounded-lg text-muted-foreground text-xs italic">
                              No value propositions added yet.
                            </div>
                          )}
                        </div>
                      </div>

                      <Separator className="bg-border/40" />

                      {/* Section: Display Logic */}
                      <div className="space-y-4">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-1 h-4 bg-primary rounded-full" />
                          <h3 className="text-sm font-bold uppercase tracking-wider">Deployment Logic</h3>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <label className="text-xs font-semibold text-muted-foreground">Sorting Priority</label>
                            <Input
                              type="number"
                              className="bg-input border-border h-11"
                              value={state.formValues.displayOrder}
                              onChange={(e) => handlers.handleFormFieldChange('displayOrder', Number(e.target.value))}
                            />
                          </div>
                          <div className="space-y-2">
                            <label className="text-xs font-semibold text-muted-foreground">Publication Status</label>
                            <Select
                              value={state.formValues.status}
                              onValueChange={(val: ServiceStatus) => handlers.handleFormFieldChange('status', val)}
                            >
                              <SelectTrigger className="bg-input border-border h-11 rounded-none">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent className="rounded-none">
                                <SelectItem className="rounded-none" value="ACTIVE">{STATUS_LABELS.ACTIVE}</SelectItem>
                                <SelectItem className="rounded-none" value="INACTIVE">{STATUS_LABELS.INACTIVE}</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                      </div>
                    </form>
                  )}
                </div>

                <div className="p-6 border-t border-border bg-card mt-auto flex items-center justify-end gap-3">
                  <Button 
                    type="button" 
                    variant="outline" 
                    className="h-11 px-6 border-border hover:bg-accent"
                    onClick={handlers.handleRevert} 
                    disabled={state.isSaving || state.isFormLoading}
                  >
                    Discard Changes
                  </Button>
                  <Button 
                    type="button" 
                    className="h-11 px-10 bg-primary text-primary-foreground hover:bg-primary/90 font-bold shadow-xs"
                    onClick={handlers.handleSave} 
                    disabled={state.isSaving || state.isFormLoading}
                  >
                    {state.isSaving ? (
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                        <span>Processing...</span>
                      </div>
                    ) : (
                      state.isEditing ? 'Commit Updates' : 'Publish Service'
                    )}
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Confirmation Dialog */}
      <Dialog open={!!state.deletingId} onOpenChange={(isOpen) => !isOpen && handlers.cancelDelete()}>
        <DialogContent className="bg-popover border-border max-w-md p-8">
          <DialogHeader>
            <div className="w-12 h-12 bg-destructive/10 rounded-full flex items-center justify-center mb-4">
              <Trash2 className="w-6 h-6 text-destructive" />
            </div>
            <DialogTitle className="text-xl font-header font-bold text-foreground">Irreversible Action</DialogTitle>
            <DialogDescription className="text-muted-foreground pt-2">
              Are you sure you want to permanently delete this service record? This will remove all associated visual assets and metadata from the live catalog.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="mt-8 gap-3 sm:justify-end">
            <Button 
              variant="outline" 
              className="px-6 border-border" 
              onClick={handlers.cancelDelete} 
              disabled={state.isActionLoading}
            >
              Retain Service
            </Button>
            <Button 
              variant="destructive" 
              className="px-6 bg-destructive text-destructive-foreground hover:bg-destructive/90" 
              onClick={handlers.confirmDelete} 
              disabled={state.isActionLoading}
            >
              {state.isActionLoading ? 'Deleting...' : 'Confirm Deletion'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};
