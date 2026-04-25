'use client'

import React from 'react';
import { 
  ChevronUp, 
  ChevronDown, 
  Search, 
  Plus, 
  Edit3, 
  Trash2, 
  FilterX, 
  ArrowLeft, 
  ArrowRight,
  HelpCircle,
  AlertCircle
} from "lucide-react";
import type { FaqCategory } from '@/backend/actions/FaqManagement';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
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
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
  SheetDescription,
} from "@/components/ui/sheet";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import type { FaqManagementState, FaqManagementHandlers } from '@/backend/hooks/useFaqManagement';

interface Props {
  state: FaqManagementState;
  handlers: FaqManagementHandlers;
}

export const FaqManagementView = ({ state, handlers }: Props) => {
  return (
    <div className="min-h-screen bg-background font-body text-foreground">
      {/* 1. Page Header Section */}
      <section 
        className="w-full border-b border-border bg-background" 
        data-controller-name="Page Header"
      >
        <div className="container mx-auto px-8 py-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                FAQ Management
              </h1>
              <p className="mt-2 font-body text-sm text-muted-foreground">
                Configure and organize frequently asked questions for user support.
              </p>
            </div>
            <Button 
              size="lg"
              onClick={handlers.openCreateDrawer}
              className="h-11 bg-primary px-6 font-header font-semibold text-primary-foreground transition-all hover:bg-primary/90 hover:text-primary-foreground"
            >
              <Plus className="mr-2 h-4 w-4" />
              Add New FAQ
            </Button>
          </div>
        </div>
      </section>

      {/* 2. Filter & Control Toolbar Surface */}
      <section 
        className="w-full bg-accent/30" 
        data-controller-name="Filter & Control Toolbar"
      >
        <div className="container mx-auto px-8 py-6">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex min-w-[300px] flex-1 items-center gap-2">
              <Input
                placeholder="Search questions or answers..."
                value={state.keywordFilter}
                onChange={(e) => handlers.setKeywordFilter(e.target.value)}
                className="h-10 border-border bg-input px-4 ring-offset-background placeholder:text-muted-foreground focus-visible:ring-1 focus-visible:ring-primary"
              />
              <Button 
                onClick={handlers.handleSearch}
                className="h-10 bg-secondary px-5 text-secondary-foreground hover:bg-secondary/80 hover:text-secondary-foreground"
              >
                Search
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="w-[180px]">
                <Select 
                  value={state.routeParams.category || 'ALL'} 
                  onValueChange={handlers.handleCategoryFilter}
                >
                  <SelectTrigger className="h-10 border-border bg-input px-4 text-foreground ring-offset-background focus:ring-1 focus:ring-primary">
                    <SelectValue placeholder="All Categories" />
                  </SelectTrigger>
                  <SelectContent className="border-border bg-popover font-body shadow-sm">
                    <SelectItem value="ALL" className="focus:bg-primary focus:text-primary-foreground">All Categories</SelectItem>
                    {Object.entries(state.CATEGORY_LABELS).map(([key, label]) => (
                      <SelectItem key={key} value={key} className="focus:bg-primary focus:text-primary-foreground">
                        {label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="w-[160px]">
                <Select 
                  value={state.routeParams.status || 'ALL'} 
                  onValueChange={handlers.handleStatusFilter}
                >
                  <SelectTrigger className="h-10 border-border bg-input px-4 text-foreground ring-offset-background focus:ring-1 focus:ring-primary">
                    <SelectValue placeholder="All Status" />
                  </SelectTrigger>
                  <SelectContent className="border-border bg-popover font-body shadow-sm">
                    <SelectItem value="ALL" className="focus:bg-primary focus:text-primary-foreground">All Status</SelectItem>
                    {Object.entries(state.STATUS_LABELS).map(([key, label]) => (
                      <SelectItem key={key} value={key} className="focus:bg-primary focus:text-primary-foreground">
                        {label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Button 
                variant="outline" 
                onClick={handlers.handleClearFilters}
                className="h-10 border-border bg-transparent text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                <FilterX className="mr-2 h-4 w-4" />
                Clear
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Main Data View Surface */}
      <section 
        className="w-full bg-background" 
        data-controller-name="Main Data Table"
      >
        <div className="container mx-auto px-8 py-8">
          <Card className="overflow-hidden border-border bg-card shadow-md">
            <div className="w-full overflow-x-auto">
              <Table>
                <TableHeader className="bg-accent/50">
                  <TableRow className="border-b border-border hover:bg-transparent">
                    <TableHead className="w-[120px] px-6 py-4 font-header text-xs font-semibold uppercase tracking-wider text-muted-foreground">Order</TableHead>
                    <TableHead className="px-6 py-4 font-header text-xs font-semibold uppercase tracking-wider text-muted-foreground">Question</TableHead>
                    <TableHead className="w-[150px] px-6 py-4 font-header text-xs font-semibold uppercase tracking-wider text-muted-foreground">Category</TableHead>
                    <TableHead className="w-[120px] px-6 py-4 font-header text-xs font-semibold uppercase tracking-wider text-muted-foreground">Status</TableHead>
                    <TableHead className="w-[150px] px-6 py-4 text-right font-header text-xs font-semibold uppercase tracking-wider text-muted-foreground">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {state.isLoading ? (
                    <TableRow>
                      <TableCell colSpan={5} className="h-32 text-center text-muted-foreground">
                        <div className="flex flex-col items-center justify-center gap-2">
                          <div className="h-5 w-5 animate-spin rounded-full border-2 border-primary border-t-transparent" />
                          <span>Loading FAQs...</span>
                        </div>
                      </TableCell>
                    </TableRow>
                  ) : state.list.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={5} className="h-32 text-center text-muted-foreground">
                        <div className="flex flex-col items-center justify-center gap-2">
                          <HelpCircle className="h-8 w-8 text-muted/50" />
                          <span>No FAQs found matching your criteria.</span>
                        </div>
                      </TableCell>
                    </TableRow>
                  ) : (
                    state.list.map((item, index) => (
                      <TableRow key={item.faq_id} className="border-b border-border transition-colors hover:bg-accent/20">
                        <TableCell className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <span className="font-header text-sm font-medium text-primary">#{item.faq_displayOrder}</span>
                            <div className="flex flex-col gap-0.5">
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-6 w-6 text-muted-foreground hover:bg-primary hover:text-primary-foreground disabled:opacity-30"
                                disabled={index === 0}
                                onClick={() => handlers.handleMoveOrder(index, 'UP')}
                              >
                                <ChevronUp className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-6 w-6 text-muted-foreground hover:bg-primary hover:text-primary-foreground disabled:opacity-30"
                                disabled={index === state.list.length - 1}
                                onClick={() => handlers.handleMoveOrder(index, 'DOWN')}
                              >
                                <ChevronDown className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="max-w-md px-6 py-4">
                          <span className="line-clamp-2 block text-sm font-medium leading-relaxed text-foreground">
                            {item.faq_question}
                          </span>
                        </TableCell>
                        <TableCell className="px-6 py-4">
                          <Badge variant="outline" className="border-primary/20 bg-primary/5 px-2 py-0.5 font-body text-[11px] font-medium text-primary uppercase">
                            {state.CATEGORY_LABELS[item.faq_category]}
                          </Badge>
                        </TableCell>
                        <TableCell className="px-6 py-4">
                          <Badge 
                            className={`px-2 py-0.5 font-body text-[11px] font-semibold uppercase tracking-wide ${
                              item.faq_status === 'ACTIVE' 
                                ? 'bg-primary text-primary-foreground' 
                                : 'bg-muted text-muted-foreground'
                            }`}
                          >
                            {state.STATUS_LABELS[item.faq_status]}
                          </Badge>
                        </TableCell>
                        <TableCell className="px-6 py-4 text-right">
                          <div className="flex justify-end gap-2">
                            <Button 
                              variant="ghost" 
                              size="icon" 
                              onClick={() => handlers.openEditDrawer(item)}
                              className="h-8 w-8 text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                            >
                              <Edit3 className="h-4 w-4" />
                            </Button>
                            <Button 
                              variant="ghost" 
                              size="icon" 
                              onClick={() => handlers.setDeleteConfirmId(item.faq_id)}
                              className="h-8 w-8 text-muted-foreground transition-colors hover:bg-destructive hover:text-destructive-foreground"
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
            
            {/* Table Footer / Pagination */}
            <div className="flex items-center justify-between border-t border-border bg-accent/20 px-6 py-4">
              <div className="text-xs font-medium text-muted-foreground">
                Showing <span className="text-foreground">{state.list.length}</span> of <span className="text-foreground">{state.total}</span> records
              </div>
              <div className="flex items-center gap-4">
                <Button
                  variant="outline"
                  size="sm"
                  className="h-9 border-border text-xs font-medium hover:bg-accent hover:text-accent-foreground disabled:opacity-50"
                  disabled={state.page <= 1 || state.isLoading}
                  onClick={() => handlers.setPage(state.page - 1)}
                >
                  <ArrowLeft className="mr-2 h-3.5 w-3.5" />
                  Previous
                </Button>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-foreground">Page {state.page}</span>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="h-9 border-border text-xs font-medium hover:bg-accent hover:text-accent-foreground disabled:opacity-50"
                  disabled={state.page * state.pageSize >= state.total || state.isLoading}
                  onClick={() => handlers.setPage(state.page + 1)}
                >
                  Next
                  <ArrowRight className="ml-2 h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* 4. Side Drawer for Add/Edit Form */}
      <Sheet open={state.isDrawerOpen} onOpenChange={handlers.setIsDrawerOpen}>
        <SheetContent className="flex w-full flex-col border-l border-border bg-card p-0 sm:max-w-xl">
          <SheetHeader className="border-b border-border p-8 text-left">
            <SheetTitle className="font-display text-2xl font-semibold text-foreground">
              {state.editingId ? 'Edit FAQ' : 'Create New FAQ'}
            </SheetTitle>
            <SheetDescription className="font-body text-sm text-muted-foreground">
              Provide the details below to publish this FAQ to the help center.
            </SheetDescription>
          </SheetHeader>
          
          <div className="flex-1 overflow-auto p-8">
            <div className="grid gap-8">
              <div className="grid gap-3">
                <Label className="font-header text-sm font-semibold tracking-wide text-foreground">Question</Label>
                <Input
                  value={state.formData.faq_question}
                  onChange={(e) => handlers.handleFormChange('faq_question', e.target.value)}
                  placeholder="e.g., How do I cancel my booking?"
                  className="h-11 border-border bg-input px-4 placeholder:text-muted-foreground focus:ring-1 focus:ring-primary"
                />
              </div>

              <div className="grid gap-3">
                <Label className="font-header text-sm font-semibold tracking-wide text-foreground">Category</Label>
                <Select
                  value={state.formData.faq_category}
                  onValueChange={(val: FaqCategory) => handlers.handleFormChange('faq_category', val)}
                >
                  <SelectTrigger className="h-11 border-border bg-input px-4 text-foreground focus:ring-1 focus:ring-primary">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent className="border-border bg-popover font-body">
                    {Object.entries(state.CATEGORY_LABELS).map(([key, label]) => (
                      <SelectItem key={key} value={key} className="focus:bg-primary focus:text-primary-foreground">
                        {label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-3">
                <Label className="font-header text-sm font-semibold tracking-wide text-foreground">Answer</Label>
                <Textarea
                  value={state.formData.faq_answer}
                  onChange={(e) => handlers.handleFormChange('faq_answer', e.target.value)}
                  placeholder="Detail the response here..."
                  className="min-h-[160px] resize-none border-border bg-input p-4 leading-relaxed placeholder:text-muted-foreground focus:ring-1 focus:ring-primary"
                />
              </div>

              <div className="grid grid-cols-2 gap-8">
                <div className="grid gap-3">
                  <Label className="font-header text-sm font-semibold tracking-wide text-foreground">Display Order</Label>
                  <Input
                    type="number"
                    value={state.formData.faq_displayOrder}
                    onChange={(e) => handlers.handleFormChange('faq_displayOrder', Number(e.target.value))}
                    className="h-11 border-border bg-input px-4 focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div className="grid gap-3">
                  <Label className="font-header text-sm font-semibold tracking-wide text-foreground">Status</Label>
                  <div className="flex h-11 items-center justify-between rounded-md border border-border bg-accent/20 px-4">
                    <span className={`text-sm font-medium ${state.formData.faq_status === 'ACTIVE' ? 'text-primary' : 'text-muted-foreground'}`}>
                      {state.formData.faq_status === 'ACTIVE' ? 'Active' : 'Inactive'}
                    </span>
                    <Switch
                      checked={state.formData.faq_status === 'ACTIVE'}
                      onCheckedChange={(checked) => handlers.handleFormChange('faq_status', checked ? 'ACTIVE' : 'INACTIVE')}
                      className="data-[state=checked]:bg-primary"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <SheetFooter className="border-t border-border bg-accent/10 p-8">
            <div className="flex w-full flex-col gap-3 sm:flex-row sm:justify-end">
              <Button 
                variant="outline" 
                className="h-11 flex-1 border-border font-header font-medium transition-colors hover:bg-accent hover:text-accent-foreground sm:flex-none sm:px-8"
                onClick={() => handlers.setIsDrawerOpen(false)} 
                disabled={state.isSubmitting}
              >
                Cancel
              </Button>
              <Button 
                className="h-11 flex-1 bg-primary font-header font-semibold text-primary-foreground transition-all hover:bg-primary/90 hover:text-primary-foreground sm:flex-none sm:px-10"
                onClick={handlers.handleSaveFaq} 
                disabled={state.isSubmitting}
              >
                {state.isSubmitting ? (
                  <div className="flex items-center gap-2">
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                    <span>Saving...</span>
                  </div>
                ) : 'Save FAQ'}
              </Button>
            </div>
          </SheetFooter>
        </SheetContent>
      </Sheet>

      {/* 5. Delete Confirmation Dialog */}
      <AlertDialog 
        open={!!state.deleteConfirmId} 
        onOpenChange={(open) => !open && !state.isDeleting && handlers.setDeleteConfirmId(null)}
      >
        <AlertDialogContent className="border-border bg-card p-8">
          <AlertDialogHeader>
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-destructive/10 text-destructive">
              <AlertCircle className="h-6 w-6" />
            </div>
            <AlertDialogTitle className="font-display text-xl font-semibold text-foreground">
              Are you absolutely sure?
            </AlertDialogTitle>
            <AlertDialogDescription className="font-body text-sm leading-relaxed text-muted-foreground">
              This action cannot be undone. This will permanently delete the FAQ record from the system and remove it from the user-facing support page.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="mt-8 gap-3">
            <AlertDialogCancel 
              className="h-10 border-border bg-transparent font-header font-medium hover:bg-accent hover:text-accent-foreground"
              disabled={state.isDeleting}
            >
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction 
              onClick={handlers.confirmDelete} 
              className="h-10 bg-destructive font-header font-semibold text-destructive-foreground hover:bg-destructive/90 hover:text-destructive-foreground"
              disabled={state.isDeleting}
            >
              {state.isDeleting ? 'Deleting...' : 'Delete Permanently'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
