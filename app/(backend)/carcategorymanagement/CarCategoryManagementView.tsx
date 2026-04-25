'use client'

import React from 'react';
import { 
  Plus, 
  Search, 
  Edit2, 
  Trash2, 
  X, 
  ChevronLeft, 
  ChevronRight, 
  AlertCircle,
  Layers
} from 'lucide-react';
import type { 
  CarCategoryManagementState, 
  CarCategoryManagementHandlers 
} from '@/backend/hooks/useCarCategoryManagement';
import { 
  Button, 
  Input, 
  Textarea, 
  Select, 
  SelectTrigger, 
  SelectValue, 
  SelectContent, 
  SelectItem,
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
  Card,
  Badge,
  Alert,
  AlertTitle,
  AlertDescription,
  Separator
} from '@/backend/components/ui';
import type { CarCategorySortField } from '@/backend/actions/CarCategoryManagement';
import EditableImg from '@/@base/EditableImg';

interface Props {
  state: CarCategoryManagementState;
  handlers: CarCategoryManagementHandlers;
}

export const CarCategoryManagementView = ({ state, handlers }: Props) => {
  const { formState } = state;
  const isEditorOpen = !!(state.carcategoryId && formState);

  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      {/* Global Page Header */}
      <section data-controller-name="Global Header" className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-30">
        <div className="container mx-auto px-8 py-4 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-4">
            <div className="bg-primary/10 p-2.5 rounded-lg">
              <Layers className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-header font-bold tracking-tight text-foreground">
                Car Categories
              </h1>
              <p className="text-sm text-muted-foreground flex items-center gap-2">
                Manage your fleet classification
                <span className="inline-flex items-center justify-center bg-secondary px-2 py-0.5 rounded text-xs font-medium text-secondary-foreground">
                  {state.total} Total
                </span>
              </p>
            </div>
          </div>
          <Button 
            onClick={handlers.handleAddNewClick}
            className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-xs font-medium px-6 h-10"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add New Category
          </Button>
        </div>
      </section>

      <main className="container mx-auto px-8 py-8">
        <div className={`grid gap-8 transition-all duration-300 ${isEditorOpen ? 'lg:grid-cols-12' : 'grid-cols-1'}`}>
          
          {/* Zone A: Category Roster */}
          <section 
            data-controller-name="Category Roster" 
            className={`${isEditorOpen ? 'lg:col-span-7 xl:col-span-8' : 'col-span-1'} space-y-6`}
          >
            <Card className="bg-card border-border shadow-sm overflow-hidden">
              {/* Utility Toolbar */}
              <div className="p-4 border-b border-border bg-secondary/30 flex flex-wrap items-center gap-3">
                <div className="relative flex-1 min-w-[240px]">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    className="pl-10 h-10 bg-input border-border focus:ring-primary focus:border-primary"
                    placeholder="Search by category name..."
                    value={state.searchKeyword}
                    onChange={handlers.handleSearchChange}
                    onCompositionStart={handlers.handleSearchCompositionStart}
                    onCompositionEnd={handlers.handleSearchCompositionEnd}
                  />
                </div>
                <div className="w-[180px] flex-shrink-0">
                  <Select 
                    value={state.sortBy} 
                    onValueChange={(val: CarCategorySortField) => handlers.handleSortChange(val)}
                  >
                    <SelectTrigger className="h-10 bg-input border-border focus:ring-primary">
                      <SelectValue placeholder="Sort By" />
                    </SelectTrigger>
                    <SelectContent className="bg-popover border-border rounded-md">
                      {(Object.keys(state.sortLabels) as CarCategorySortField[]).map((key) => (
                        <SelectItem key={key} value={key} className="focus:bg-primary focus:text-primary-foreground rounded-sm">
                          {state.sortLabels[key]}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Data Grid / Table View */}
              <div className="overflow-x-auto">
                {state.loading && state.list.length === 0 ? (
                  <div className="py-20 flex flex-col items-center justify-center text-muted-foreground gap-3">
                    <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                    <p className="font-medium">Loading fleet structure...</p>
                  </div>
                ) : state.list.length === 0 ? (
                  <div className="py-20 flex flex-col items-center justify-center text-muted-foreground gap-2">
                    <Layers className="w-12 h-12 opacity-20" />
                    <p className="font-medium text-lg text-foreground/60">No car categories found.</p>
                    <p className="text-sm">Try adjusting your search or add a new category.</p>
                  </div>
                ) : (
                  <Table>
                    <TableHeader className="bg-secondary/50">
                      <TableRow className="hover:bg-transparent border-border">
                        <TableHead className="w-[120px] font-header text-muted-foreground">Preview</TableHead>
                        <TableHead className="font-header text-muted-foreground">Identity</TableHead>
                        <TableHead className="hidden md:table-cell font-header text-muted-foreground">Description</TableHead>
                        <TableHead className="text-center font-header text-muted-foreground">Cars</TableHead>
                        <TableHead className="text-center font-header text-muted-foreground">Order</TableHead>
                        <TableHead className="text-right font-header text-muted-foreground pr-6">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {state.list.map((item) => (
                        <TableRow 
                          key={item.carcategory_id}
                          className={`border-border group transition-colors ${state.carcategoryId === item.carcategory_id ? 'bg-primary/5' : 'hover:bg-accent/50'}`}
                        >
                          <TableCell className="py-4">
                            <div className="w-20 h-12 rounded overflow-hidden border border-border bg-muted shrink-0">
                              <EditableImg 
                                propKey={`img-${item.carcategory_id}`}
                                keywords={item.carcategory_imageUrl || 'luxury car category'}
                                className="w-full h-full object-cover"
                              />
                            </div>
                          </TableCell>
                          <TableCell className="max-w-[200px]">
                            <div className="flex flex-col">
                              <span className="font-semibold text-foreground truncate">{item.carcategory_name}</span>
                              <code className="text-[10px] text-primary bg-primary/10 px-1.5 py-0.5 rounded w-fit mt-1 uppercase tracking-wider">
                                {item.carcategory_slug}
                              </code>
                            </div>
                          </TableCell>
                          <TableCell className="hidden md:table-cell max-w-[300px]">
                            <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                              {item.carcategory_description || 'No description provided.'}
                            </p>
                          </TableCell>
                          <TableCell className="text-center">
                            <Badge variant="secondary" className="font-display tabular-nums">
                              {item.car_count}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-center font-display text-muted-foreground">
                            {item.carcategory_displayOrder}
                          </TableCell>
                          <TableCell className="text-right pr-6">
                            <div className="flex justify-end gap-2">
                              <Button 
                                variant="ghost" 
                                size="icon"
                                className="h-8 w-8 hover:bg-primary hover:text-primary-foreground transition-all"
                                onClick={() => handlers.handleEditClick(item.carcategory_id)}
                              >
                                <Edit2 className="w-3.5 h-3.5" />
                              </Button>
                              <Button 
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 text-destructive hover:bg-destructive hover:text-destructive-foreground transition-all"
                                disabled={state.deletingId === item.carcategory_id}
                                onClick={() => handlers.handleDelete(item.carcategory_id, item.car_count)}
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </div>

              {/* Pagination Controls */}
              {state.total > 0 && (
                <div className="p-4 border-t border-border flex items-center justify-between bg-secondary/10">
                  <div className="text-xs text-muted-foreground">
                    Showing page <span className="text-foreground font-medium">{state.page}</span> of {Math.ceil(state.total / state.pageSize)}
                  </div>
                  <div className="flex items-center gap-2">
                    <Button 
                      variant="outline"
                      size="sm"
                      className="h-8 w-8 p-0"
                      disabled={state.page <= 1 || state.loading} 
                      onClick={handlers.handlePrevPage}
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </Button>
                    <Button 
                      variant="outline"
                      size="sm"
                      className="h-8 w-8 p-0"
                      disabled={state.page * state.pageSize >= state.total || state.loading} 
                      onClick={handlers.handleNextPage}
                    >
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              )}
            </Card>
          </section>

          {/* Zone B: Category Editor Panel */}
          {isEditorOpen && formState && (
            <aside 
              data-controller-name="Category Editor"
              className="lg:col-span-5 xl:col-span-4 sticky top-24 h-fit"
            >
              <Card className="border-primary/20 bg-card shadow-lg overflow-hidden flex flex-col max-h-[calc(100vh-120px)]">
                <div className="p-5 border-b border-border flex items-center justify-between bg-secondary/30">
                  <h3 className="font-header font-bold text-lg text-foreground truncate pr-4">
                    {state.carcategoryId === 'new' 
                      ? 'Create New Category' 
                      : `Edit: ${formState.carcategory_name || 'Unnamed'}`}
                  </h3>
                  <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-accent" onClick={handlers.handleCancelEdit}>
                    <X className="w-4 h-4" />
                  </Button>
                </div>

                <div className="p-6 overflow-y-auto space-y-8 flex-1">
                  {/* Validation Node */}
                  {state.currentEditingItem && state.currentEditingItem.car_count > 0 && (
                    <Alert variant="destructive" className="bg-destructive/10 border-destructive/20 py-3">
                      <AlertCircle className="w-4 h-4" />
                      <AlertTitle className="text-sm font-semibold ml-2">Deletion Restricted</AlertTitle>
                      <AlertDescription className="text-xs mt-1 ml-2 opacity-90 leading-relaxed">
                        Cannot delete: {state.currentEditingItem.car_count} active cars are currently assigned to this category.
                      </AlertDescription>
                    </Alert>
                  )}

                  {/* Visual Management Section */}
                  <div className="space-y-4">
                    <div className="relative group">
                      <div className="aspect-[21/9] rounded-lg border-2 border-dashed border-border overflow-hidden bg-muted flex items-center justify-center transition-all group-hover:border-primary/50">
                        {formState.carcategory_imageUrl ? (
                          <EditableImg 
                            propKey="form-preview"
                            keywords={formState.carcategory_imageUrl}
                            needLargeImage
                            description={formState.carcategory_name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="text-center p-4">
                            <Layers className="w-8 h-8 mx-auto text-muted-foreground/30 mb-2" />
                            <p className="text-xs text-muted-foreground uppercase tracking-widest font-semibold">Image Preview</p>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Feature Image URL</label>
                      <Input
                        className="h-10 bg-input border-border focus:ring-primary focus:border-primary"
                        placeholder="https://images.unsplash.com/..."
                        value={formState.carcategory_imageUrl || ''}
                        onChange={(e) => handlers.handleFormChange('carcategory_imageUrl', e.target.value)}
                      />
                    </div>
                  </div>

                  <Separator className="bg-border" />

                  {/* Primary Details Section */}
                  <div className="grid grid-cols-1 gap-5">
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Category Name</label>
                      <Input
                        className="h-10 bg-input border-border focus:ring-primary"
                        placeholder="e.g. Luxury SUV"
                        value={formState.carcategory_name}
                        onChange={(e) => handlers.handleFormChange('carcategory_name', e.target.value)}
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">URL Slug</label>
                      <Input
                        className="h-10 bg-input border-border focus:ring-primary font-mono text-sm text-primary"
                        placeholder="e.g. luxury-suv"
                        value={formState.carcategory_slug}
                        onChange={(e) => handlers.handleFormChange('carcategory_slug', e.target.value)}
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Display Order Index</label>
                      <Input
                        type="number"
                        className="h-10 bg-input border-border focus:ring-primary font-display"
                        placeholder="0"
                        value={formState.carcategory_displayOrder}
                        onChange={(e) => handlers.handleFormChange('carcategory_displayOrder', parseInt(e.target.value, 10) || 0)}
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Detailed Description</label>
                      <Textarea
                        className="min-h-[100px] bg-input border-border focus:ring-primary leading-relaxed"
                        placeholder="Define the character and specifications of this category..."
                        value={formState.carcategory_description || ''}
                        onChange={(e) => handlers.handleFormChange('carcategory_description', e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                <div className="p-5 border-t border-border bg-secondary/30 flex items-center justify-end gap-3 shrink-0">
                  <Button 
                    variant="ghost" 
                    className="h-10 px-6 font-medium"
                    onClick={handlers.handleCancelEdit} 
                    disabled={state.isSaving}
                  >
                    Discard
                  </Button>
                  <Button 
                    className="h-10 px-8 bg-primary text-primary-foreground hover:bg-primary/90 font-bold shadow-md min-w-[120px]"
                    onClick={handlers.handleSave} 
                    disabled={state.isSaving}
                  >
                    {state.isSaving ? (
                      <span className="flex items-center gap-2">
                        <div className="w-3.5 h-3.5 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                        Saving...
                      </span>
                    ) : (
                      'Save Changes'
                    )}
                  </Button>
                </div>
              </Card>
            </aside>
          )}
        </div>
      </main>
    </div>
  );
};
