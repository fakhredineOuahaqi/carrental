'use client';

import React from 'react';
import { Plus, Search, Edit2, Trash2, X, ChevronLeft, ChevronRight, AlertCircle, Layers } from 'lucide-react';
import type { CarCategoryManagementState, CarCategoryManagementHandlers } from '@/backend/hooks/useCarCategoryManagement';
import { Button, Input, Textarea, Select, SelectTrigger, SelectValue, SelectContent, SelectItem, Table, TableHeader, TableRow, TableHead, TableBody, TableCell, Card, Badge, Alert, AlertTitle, AlertDescription, Separator } from '@/backend/components/ui';
import type { CarCategorySortField } from '@/backend/actions/CarCategoryManagement';
import EditableImg from '@/@base/EditableImg';
interface Props {
  state: CarCategoryManagementState;
  handlers: CarCategoryManagementHandlers;
}
export const CarCategoryManagementView = ({
  state,
  handlers
}: Props) => {
  const {
    formState
  } = state;
  const isEditorOpen = !!(state.carcategoryId && formState);
  return <div className="min-h-screen bg-background text-foreground font-body" data-api-unique-id="carcategorymanagementview-r2273e5adb567b2e0-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">
      {/* Global Page Header */}
      <section data-controller-name="Global Header" className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-30" data-api-unique-id="carcategorymanagementview-r7770b6040d0db9ba-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">
        <div className="container mx-auto px-8 py-4 flex flex-col sm:flex-row justify-between items-center gap-4" data-api-unique-id="carcategorymanagementview-r1c0f831f9d27e6ee-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">
          <div className="flex items-center gap-4" data-api-unique-id="carcategorymanagementview-r30bb2e1b40134c4e-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">
            <div className="bg-primary/10 p-2.5 rounded-lg" data-api-unique-id="carcategorymanagementview-r75ce67d7c4252c33-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">
              <Layers className="w-6 h-6 text-primary" data-api-unique-id="carcategorymanagementview-rf3bbe2d2ae1dd22f-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView" />
            </div>
            <div data-api-unique-id="carcategorymanagementview-rc00e6d67a3d6fadd-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">
              <h1 className="text-2xl font-header font-bold tracking-tight text-foreground" data-api-unique-id="carcategorymanagementview-r57e3afd51f8035e2-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">
                Car Categories
              </h1>
              <p className="text-sm text-muted-foreground flex items-center gap-2" data-api-unique-id="carcategorymanagementview-raff6514c49d526a8-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">
                Manage your fleet classification
                <span className="inline-flex items-center justify-center bg-secondary px-2 py-0.5 rounded text-xs font-medium text-secondary-foreground" data-api-unique-id="carcategorymanagementview-rb7b756cf4466a0d1-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">
                  {state.total} Total
                </span>
              </p>
            </div>
          </div>
          <Button onClick={handlers.handleAddNewClick} className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-xs font-medium px-6 h-10" data-api-unique-id="carcategorymanagementview-rd2a11e19873bab1e-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">
            <Plus className="w-4 h-4 mr-2" data-api-unique-id="carcategorymanagementview-r7fccecc575d9a6d0-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView" />
            Add New Category
          </Button>
        </div>
      </section>

      <main className="container mx-auto px-8 py-8" data-api-unique-id="carcategorymanagementview-r1fed68489bd549f3-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">
        <div className={`grid gap-8 transition-all duration-300 ${isEditorOpen ? 'lg:grid-cols-12' : 'grid-cols-1'}`} data-api-unique-id="carcategorymanagementview-rf307f6023b2697ab-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">
          
          {/* Zone A: Category Roster */}
          <section data-controller-name="Category Roster" className={`${isEditorOpen ? 'lg:col-span-7 xl:col-span-8' : 'col-span-1'} space-y-6`} data-api-unique-id="carcategorymanagementview-r6f4b986e418c4cb9-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">
            <Card className="bg-card border-border shadow-sm overflow-hidden" data-api-unique-id="carcategorymanagementview-r7caca5a29e3e938c-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">
              {/* Utility Toolbar */}
              <div className="p-4 border-b border-border bg-secondary/30 flex flex-wrap items-center gap-3" data-api-unique-id="carcategorymanagementview-rb013c2cde26db0a2-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">
                <div className="relative flex-1 min-w-[240px]" data-api-unique-id="carcategorymanagementview-r78c53ba3fa0854dc-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" data-api-unique-id="carcategorymanagementview-r81e8961f632ed119-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView" />
                  <Input className="pl-10 h-10 bg-input border-border focus:ring-primary focus:border-primary" placeholder="Search by category name..." value={state.searchKeyword} onChange={handlers.handleSearchChange} onCompositionStart={handlers.handleSearchCompositionStart} onCompositionEnd={handlers.handleSearchCompositionEnd} data-api-unique-id="carcategorymanagementview-re4d3b1c9126ba572-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView" />
                </div>
                <div className="w-[180px] flex-shrink-0" data-api-unique-id="carcategorymanagementview-rbce5e36eef800b86-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">
                  <Select value={state.sortBy} onValueChange={(val: CarCategorySortField) => handlers.handleSortChange(val)} data-api-unique-id="carcategorymanagementview-r3f80e0c9d10f5d34-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">
                    <SelectTrigger className="h-10 bg-input border-border focus:ring-primary" data-api-unique-id="carcategorymanagementview-rc296918c57b533ab-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">
                      <SelectValue placeholder="Sort By" data-api-unique-id="carcategorymanagementview-rdfc13ab768053b8e-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView" />
                    </SelectTrigger>
                    <SelectContent className="bg-popover border-border rounded-md" data-api-unique-id="carcategorymanagementview-r82bb16b7fca4ef4f-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">
                      {(Object.keys(state.sortLabels) as CarCategorySortField[]).map((key, index) => <SelectItem key={key} value={key} className="focus:bg-primary focus:text-primary-foreground rounded-sm" data-api-unique-id="carcategorymanagementview-rcd9d4fb041d79176-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView" data-api-in-loop="1">
                          {state.sortLabels[key]}
                        </SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Data Grid / Table View */}
              <div className="overflow-x-auto" data-api-unique-id="carcategorymanagementview-r9f833b870214cf9c-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">
                {state.loading && state.list.length === 0 ? <div className="py-20 flex flex-col items-center justify-center text-muted-foreground gap-3" data-api-unique-id="carcategorymanagementview-rccbe129dc3b56638-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">
                    <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" data-api-unique-id="carcategorymanagementview-r12ab8b761f4af2c7-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView" />
                    <p className="font-medium" data-api-unique-id="carcategorymanagementview-r6cb787fd5cae130c-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">Loading fleet structure...</p>
                  </div> : state.list.length === 0 ? <div className="py-20 flex flex-col items-center justify-center text-muted-foreground gap-2" data-api-unique-id="carcategorymanagementview-r6e73e631631e6e31-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">
                    <Layers className="w-12 h-12 opacity-20" data-api-unique-id="carcategorymanagementview-rb917b706b246d430-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView" />
                    <p className="font-medium text-lg text-foreground/60" data-api-unique-id="carcategorymanagementview-r299c11bf1d6e17f7-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">No car categories found.</p>
                    <p className="text-sm" data-api-unique-id="carcategorymanagementview-r24872beee21e7671-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">Try adjusting your search or add a new category.</p>
                  </div> : <Table data-api-unique-id="carcategorymanagementview-r21bbb93762041d21-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">
                    <TableHeader className="bg-secondary/50" data-api-unique-id="carcategorymanagementview-rdd46ddb7be3dee66-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">
                      <TableRow className="hover:bg-transparent border-border" data-api-unique-id="carcategorymanagementview-rfc422d4cb7b23b2b-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">
                        <TableHead className="w-[120px] font-header text-muted-foreground" data-api-unique-id="carcategorymanagementview-r4eb9beaaedc6c8eb-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">Preview</TableHead>
                        <TableHead className="font-header text-muted-foreground" data-api-unique-id="carcategorymanagementview-refcf9925932831cd-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">Identity</TableHead>
                        <TableHead className="hidden md:table-cell font-header text-muted-foreground" data-api-unique-id="carcategorymanagementview-rc57f8ba3a7857af0-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">Description</TableHead>
                        <TableHead className="text-center font-header text-muted-foreground" data-api-unique-id="carcategorymanagementview-rf94f0033e51aabee-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">Cars</TableHead>
                        <TableHead className="text-center font-header text-muted-foreground" data-api-unique-id="carcategorymanagementview-rda76e867cc19a20e-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">Order</TableHead>
                        <TableHead className="text-right font-header text-muted-foreground pr-6" data-api-unique-id="carcategorymanagementview-r6430483fa017de0e-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody data-api-unique-id="carcategorymanagementview-r613c4bddac91f28f-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">
                      {state.list.map((item, index) => <TableRow key={item.carcategory_id} className={`border-border group transition-colors ${state.carcategoryId === item.carcategory_id ? 'bg-primary/5' : 'hover:bg-accent/50'}`} data-api-unique-id="carcategorymanagementview-rb3af090199cf4180-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView" data-api-in-loop="1">
                          <TableCell className="py-4" data-api-unique-id="carcategorymanagementview-ref19d133a568b2da-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView" data-api-in-loop="1">
                            <div className="w-20 h-12 rounded overflow-hidden border border-border bg-muted shrink-0" data-api-unique-id="carcategorymanagementview-rc127320ca5add4c8-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView" data-api-in-loop="1">
                              <EditableImg propKey={`img-${item.carcategory_id}`} keywords={item.carcategory_imageUrl || 'luxury car category'} className="w-full h-full object-cover" data-api-unique-id="carcategorymanagementview-rbb9ac8745f874c90-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView" data-api-in-loop="1" />
                            </div>
                          </TableCell>
                          <TableCell className="max-w-[200px]" data-api-unique-id="carcategorymanagementview-rb5ae6bb7ea3226b1-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView" data-api-in-loop="1">
                            <div className="flex flex-col" data-api-unique-id="carcategorymanagementview-rbc1f4a3c8f73f06a-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView" data-api-in-loop="1">
                              <span className="font-semibold text-foreground truncate" data-api-unique-id="carcategorymanagementview-ree3605c3f7b44383-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView" data-api-in-loop="1">{item.carcategory_name}</span>
                              <code className="text-[10px] text-primary bg-primary/10 px-1.5 py-0.5 rounded w-fit mt-1 uppercase tracking-wider" data-api-unique-id="carcategorymanagementview-re690a0b35118e040-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView" data-api-in-loop="1">
                                {item.carcategory_slug}
                              </code>
                            </div>
                          </TableCell>
                          <TableCell className="hidden md:table-cell max-w-[300px]" data-api-unique-id="carcategorymanagementview-r3a7db286ff1ed320-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView" data-api-in-loop="1">
                            <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed" data-api-unique-id="carcategorymanagementview-r608c891ca7e4c387-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView" data-api-in-loop="1">
                              {item.carcategory_description || 'No description provided.'}
                            </p>
                          </TableCell>
                          <TableCell className="text-center" data-api-unique-id="carcategorymanagementview-r032dd1a7be95ca94-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView" data-api-in-loop="1">
                            <Badge variant="secondary" className="font-display tabular-nums" data-api-unique-id="carcategorymanagementview-re83cd9ff8577085c-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView" data-api-in-loop="1">
                              {item.car_count}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-center font-display text-muted-foreground" data-api-unique-id="carcategorymanagementview-r06f2a920a45893a4-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView" data-api-in-loop="1">
                            {item.carcategory_displayOrder}
                          </TableCell>
                          <TableCell className="text-right pr-6" data-api-unique-id="carcategorymanagementview-rb106a03e0a74f6bb-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView" data-api-in-loop="1">
                            <div className="flex justify-end gap-2" data-api-unique-id="carcategorymanagementview-r141bb377a7323e69-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView" data-api-in-loop="1">
                              <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-primary hover:text-primary-foreground transition-all" onClick={() => handlers.handleEditClick(item.carcategory_id)} data-api-unique-id="carcategorymanagementview-rb2e7bbf105294f0d-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView" data-api-in-loop="1">
                                <Edit2 className="w-3.5 h-3.5" data-api-unique-id="carcategorymanagementview-rca752be321ce7360-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView" data-api-in-loop="1" />
                              </Button>
                              <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:bg-destructive hover:text-destructive-foreground transition-all" disabled={state.deletingId === item.carcategory_id} onClick={() => handlers.handleDelete(item.carcategory_id, item.car_count)} data-api-unique-id="carcategorymanagementview-r826c293694b26857-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView" data-api-in-loop="1">
                                <Trash2 className="w-3.5 h-3.5" data-api-unique-id="carcategorymanagementview-rb7b92df0d0c2e5f3-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView" data-api-in-loop="1" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>)}
                    </TableBody>
                  </Table>}
              </div>

              {/* Pagination Controls */}
              {state.total > 0 && <div className="p-4 border-t border-border flex items-center justify-between bg-secondary/10" data-api-unique-id="carcategorymanagementview-rc6178cc66750c47d-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">
                  <div className="text-xs text-muted-foreground" data-api-unique-id="carcategorymanagementview-r28dc4cddaeeab7dd-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">
                    Showing page <span className="text-foreground font-medium" data-api-unique-id="carcategorymanagementview-rce0651506caa2554-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">{state.page}</span> of {Math.ceil(state.total / state.pageSize)}
                  </div>
                  <div className="flex items-center gap-2" data-api-unique-id="carcategorymanagementview-r134a6066942c44de-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">
                    <Button variant="outline" size="sm" className="h-8 w-8 p-0" disabled={state.page <= 1 || state.loading} onClick={handlers.handlePrevPage} data-api-unique-id="carcategorymanagementview-r54269cbb9c7902df-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">
                      <ChevronLeft className="w-4 h-4" data-api-unique-id="carcategorymanagementview-r14e2a18fe9eec9bf-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView" />
                    </Button>
                    <Button variant="outline" size="sm" className="h-8 w-8 p-0" disabled={state.page * state.pageSize >= state.total || state.loading} onClick={handlers.handleNextPage} data-api-unique-id="carcategorymanagementview-rd8e161509d6b8a20-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">
                      <ChevronRight className="w-4 h-4" data-api-unique-id="carcategorymanagementview-r31f7649f23f45444-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView" />
                    </Button>
                  </div>
                </div>}
            </Card>
          </section>

          {/* Zone B: Category Editor Panel */}
          {isEditorOpen && formState && <aside data-controller-name="Category Editor" className="lg:col-span-5 xl:col-span-4 sticky top-24 h-fit" data-api-unique-id="carcategorymanagementview-r88fef492b438e0d0-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">
              <Card className="border-primary/20 bg-card shadow-lg overflow-hidden flex flex-col max-h-[calc(100vh-120px)]" data-api-unique-id="carcategorymanagementview-re37ecc371bfb9d90-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">
                <div className="p-5 border-b border-border flex items-center justify-between bg-secondary/30" data-api-unique-id="carcategorymanagementview-re8e2294f27927f93-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">
                  <h3 className="font-header font-bold text-lg text-foreground truncate pr-4" data-api-unique-id="carcategorymanagementview-rbbd0d812fa85b87a-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">
                    {state.carcategoryId === 'new' ? 'Create New Category' : `Edit: ${formState.carcategory_name || 'Unnamed'}`}
                  </h3>
                  <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-accent" onClick={handlers.handleCancelEdit} data-api-unique-id="carcategorymanagementview-r26b09d2cd30a5d8d-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">
                    <X className="w-4 h-4" data-api-unique-id="carcategorymanagementview-r61340fae41851435-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView" />
                  </Button>
                </div>

                <div className="p-6 overflow-y-auto space-y-8 flex-1" data-api-unique-id="carcategorymanagementview-r8c3678c193d1b3b3-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">
                  {/* Validation Node */}
                  {state.currentEditingItem && state.currentEditingItem.car_count > 0 && <Alert variant="destructive" className="bg-destructive/10 border-destructive/20 py-3" data-api-unique-id="carcategorymanagementview-r49aae05ff5ec5602-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">
                      <AlertCircle className="w-4 h-4" data-api-unique-id="carcategorymanagementview-r07f472659cf11c18-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView" />
                      <AlertTitle className="text-sm font-semibold ml-2" data-api-unique-id="carcategorymanagementview-r5886c45732bd61d6-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">Deletion Restricted</AlertTitle>
                      <AlertDescription className="text-xs mt-1 ml-2 opacity-90 leading-relaxed" data-api-unique-id="carcategorymanagementview-r8c7cd5ec93c3792d-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">
                        Cannot delete: {state.currentEditingItem.car_count} active cars are currently assigned to this category.
                      </AlertDescription>
                    </Alert>}

                  {/* Visual Management Section */}
                  <div className="space-y-4" data-api-unique-id="carcategorymanagementview-r6016ed161e8a3a43-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">
                    <div className="relative group" data-api-unique-id="carcategorymanagementview-r42059854c51f43c8-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">
                      <div className="aspect-[21/9] rounded-lg border-2 border-dashed border-border overflow-hidden bg-muted flex items-center justify-center transition-all group-hover:border-primary/50" data-api-unique-id="carcategorymanagementview-r76254df4c06a82fa-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">
                        {formState.carcategory_imageUrl ? <EditableImg propKey="form-preview" keywords={formState.carcategory_imageUrl} needLargeImage description={formState.carcategory_name} className="w-full h-full object-cover" data-api-unique-id="carcategorymanagementview-rd39e67d8f92f7a78-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView" /> : <div className="text-center p-4" data-api-unique-id="carcategorymanagementview-r7f9ff61ab3c8ebc4-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">
                            <Layers className="w-8 h-8 mx-auto text-muted-foreground/30 mb-2" data-api-unique-id="carcategorymanagementview-r037efe8c719622f3-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView" />
                            <p className="text-xs text-muted-foreground uppercase tracking-widest font-semibold" data-api-unique-id="carcategorymanagementview-reb62b5e9f550a1c1-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">Image Preview</p>
                          </div>}
                      </div>
                    </div>
                    <div className="space-y-1.5" data-api-unique-id="carcategorymanagementview-r65a0d85c1e857f89-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">
                      <label className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground" data-api-unique-id="carcategorymanagementview-r65fd8745e44328af-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">Feature Image URL</label>
                      <Input className="h-10 bg-input border-border focus:ring-primary focus:border-primary" placeholder="https://images.unsplash.com/..." value={formState.carcategory_imageUrl || ''} onChange={e => handlers.handleFormChange('carcategory_imageUrl', e.target.value)} data-api-unique-id="carcategorymanagementview-r349a6c217773010b-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView" />
                    </div>
                  </div>

                  <Separator className="bg-border" data-api-unique-id="carcategorymanagementview-r7805b507b9c9a76d-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView" />

                  {/* Primary Details Section */}
                  <div className="grid grid-cols-1 gap-5" data-api-unique-id="carcategorymanagementview-r55484b162060fcfb-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">
                    <div className="space-y-1.5" data-api-unique-id="carcategorymanagementview-rdf573e5d863b2222-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">
                      <label className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground" data-api-unique-id="carcategorymanagementview-r07792d7993e4c0d5-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">Category Name</label>
                      <Input className="h-10 bg-input border-border focus:ring-primary" placeholder="e.g. Luxury SUV" value={formState.carcategory_name} onChange={e => handlers.handleFormChange('carcategory_name', e.target.value)} data-api-unique-id="carcategorymanagementview-r49a6b11fc33b811b-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView" />
                    </div>

                    <div className="space-y-1.5" data-api-unique-id="carcategorymanagementview-r13e958fa44557e79-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">
                      <label className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground" data-api-unique-id="carcategorymanagementview-re15c5ff8b6d577c6-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">URL Slug</label>
                      <Input className="h-10 bg-input border-border focus:ring-primary font-mono text-sm text-primary" placeholder="e.g. luxury-suv" value={formState.carcategory_slug} onChange={e => handlers.handleFormChange('carcategory_slug', e.target.value)} data-api-unique-id="carcategorymanagementview-rc5a69078571dc7f9-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView" />
                    </div>

                    <div className="space-y-1.5" data-api-unique-id="carcategorymanagementview-rd4973100e62aadfe-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">
                      <label className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground" data-api-unique-id="carcategorymanagementview-r39f5e0f05bb8fdce-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">Display Order Index</label>
                      <Input type="number" className="h-10 bg-input border-border focus:ring-primary font-display" placeholder="0" value={formState.carcategory_displayOrder} onChange={e => handlers.handleFormChange('carcategory_displayOrder', parseInt(e.target.value, 10) || 0)} data-api-unique-id="carcategorymanagementview-rbab813c821cefdca-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView" />
                    </div>

                    <div className="space-y-1.5" data-api-unique-id="carcategorymanagementview-r26e11f57d1121395-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">
                      <label className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground" data-api-unique-id="carcategorymanagementview-r6b4fe6df869bc66f-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">Detailed Description</label>
                      <Textarea className="min-h-[100px] bg-input border-border focus:ring-primary leading-relaxed" placeholder="Define the character and specifications of this category..." value={formState.carcategory_description || ''} onChange={e => handlers.handleFormChange('carcategory_description', e.target.value)} data-api-unique-id="carcategorymanagementview-r00d59b01bb4710e8-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView" />
                    </div>
                  </div>
                </div>

                <div className="p-5 border-t border-border bg-secondary/30 flex items-center justify-end gap-3 shrink-0" data-api-unique-id="carcategorymanagementview-rd1c6c478d0222d5b-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">
                  <Button variant="ghost" className="h-10 px-6 font-medium" onClick={handlers.handleCancelEdit} disabled={state.isSaving} data-api-unique-id="carcategorymanagementview-rd9d89f1179d7a2f4-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">
                    Discard
                  </Button>
                  <Button className="h-10 px-8 bg-primary text-primary-foreground hover:bg-primary/90 font-bold shadow-md min-w-[120px]" onClick={handlers.handleSave} disabled={state.isSaving} data-api-unique-id="carcategorymanagementview-rde7fe8cc26bd4a7b-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">
                    {state.isSaving ? <span className="flex items-center gap-2" data-api-unique-id="carcategorymanagementview-r535a9daf3782c384-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView">
                        <div className="w-3.5 h-3.5 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" data-api-unique-id="carcategorymanagementview-r074e6930a105a42d-s704491590" data-api-unique-page-name="src/backend/components/CarCategoryManagementView" />
                        Saving...
                      </span> : 'Save Changes'}
                  </Button>
                </div>
              </Card>
            </aside>}
        </div>
      </main>
    </div>;
};