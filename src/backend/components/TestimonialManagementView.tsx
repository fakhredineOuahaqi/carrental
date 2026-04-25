'use client';

import React from 'react';
import { Star, Pencil, Trash, User, Search, Plus, ChevronLeft, ChevronRight, X, Loader2 } from 'lucide-react';
import type { TestimonialManagementState, TestimonialManagementHandlers } from '@/backend/hooks/useTestimonialManagement';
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
export const TestimonialManagementView = ({
  state,
  handlers
}: Props) => {
  /* Extracted array: _items */
  const _items = [1, 2, 3, 4, 5];
  /* Extracted array: _items2 */
  const _items2 = [1, 2, 3, 4, 5];
  return <div className="min-h-screen bg-background text-foreground font-body" data-api-unique-id="testimonialmanagementview-r5d1e6765b5a95203-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
      {/* 1. Page Header Section */}
      <section data-controller-name="Testimonial Management Header" className="w-full border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10" data-api-unique-id="testimonialmanagementview-r2f47bc1c27347442-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
        <div className="container mx-auto px-8 py-6" data-api-unique-id="testimonialmanagementview-rb0ea58780f86d361-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4" data-api-unique-id="testimonialmanagementview-r8b5485ea7363bf03-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
            <div data-api-unique-id="testimonialmanagementview-rd54e8c7b73fbe04a-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
              <h1 className="text-3xl font-display font-semibold tracking-tight text-foreground" data-api-unique-id="testimonialmanagementview-ra970752a87d85038-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
                Testimonial Management
              </h1>
              <p className="text-muted-foreground text-sm mt-1 font-header" data-api-unique-id="testimonialmanagementview-rdc828cc6bfcf66d9-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
                Curate customer experiences and control global frontend review visibility.
              </p>
            </div>
            <Button onClick={() => handlers.setIsAdding(true)} className="bg-primary text-primary-foreground hover:bg-primary/90 transition-all font-semibold" data-api-unique-id="testimonialmanagementview-r47f2647b88887b3d-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
              <Plus className="w-4 h-4 mr-2" data-api-unique-id="testimonialmanagementview-r24b499b28626124a-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView" />
              Add New Testimonial
            </Button>
          </div>
        </div>
      </section>

      {/* 2. Main Content Workspace */}
      <section data-controller-name="Testimonial List Workspace" className="w-full" data-api-unique-id="testimonialmanagementview-rf13a018171cfc359-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
        <div className="container mx-auto px-8 py-8" data-api-unique-id="testimonialmanagementview-rdd0275d48eb1d34c-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
          <div className="flex flex-col gap-6" data-api-unique-id="testimonialmanagementview-rd183a9fcbc22e204-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
            
            {/* Filter & Control Bar */}
            <Card className="border-border bg-card shadow-xs overflow-hidden" data-api-unique-id="testimonialmanagementview-r8d75abc946c9bdbb-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
              <CardContent className="p-4" data-api-unique-id="testimonialmanagementview-r9793b2b362bdbc85-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
                <div className="flex flex-wrap items-center gap-4" data-api-unique-id="testimonialmanagementview-r2cf741fe5472b9b5-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
                  <div className="flex-1 min-w-[280px] max-w-md relative" data-api-unique-id="testimonialmanagementview-r8f9c82297a4d079f-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" data-api-unique-id="testimonialmanagementview-rece15573dd31b1c7-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView" />
                    <Input placeholder="Search by Customer Name..." className="pl-10 h-10 bg-secondary border-border focus:ring-primary" value={state.searchInput} onChange={e => handlers.handleSearchChange(e.target.value)} onCompositionStart={() => handlers.handleSearchCompositionStart()} onCompositionEnd={() => handlers.handleSearchCompositionEnd()} data-api-unique-id="testimonialmanagementview-r6ac6eb7a7442608c-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView" />
                  </div>
                  
                  <div className="w-[180px]" data-api-unique-id="testimonialmanagementview-rfe5a7ab0480a0d7a-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
                    <Select value={state.params.status || 'ALL'} onValueChange={handlers.handleStatusFilterChange} data-api-unique-id="testimonialmanagementview-r2afadeb52182fc2a-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
                      <SelectTrigger className="h-10 bg-secondary border-border" data-api-unique-id="testimonialmanagementview-r3c97359e40dd200d-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
                        <SelectValue placeholder="Status" data-api-unique-id="testimonialmanagementview-rfa9e09796039acc1-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView" />
                      </SelectTrigger>
                      <SelectContent className="rounded-none border-border" data-api-unique-id="testimonialmanagementview-r7a029944ccd40256-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
                        <SelectItem value="ALL" className="rounded-none" data-api-unique-id="testimonialmanagementview-rec7cddce9f3ad7b5-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">All Status</SelectItem>
                        <SelectItem value="ACTIVE" className="rounded-none" data-api-unique-id="testimonialmanagementview-rdec2ed996f3afc83-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">{STATUS_LABELS['ACTIVE']}</SelectItem>
                        <SelectItem value="INACTIVE" className="rounded-none" data-api-unique-id="testimonialmanagementview-r7305db85e201b0f7-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">{STATUS_LABELS['INACTIVE']}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="w-[200px]" data-api-unique-id="testimonialmanagementview-rf7b0dd831566b762-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
                    <Select value={state.sortBy} onValueChange={handlers.handleSortChange} data-api-unique-id="testimonialmanagementview-r1234b658f3b560db-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
                      <SelectTrigger className="h-10 bg-secondary border-border" data-api-unique-id="testimonialmanagementview-r7badd5654147856a-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
                        <SelectValue placeholder="Sort By" data-api-unique-id="testimonialmanagementview-r7f6dc50c64f432cc-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView" />
                      </SelectTrigger>
                      <SelectContent className="rounded-none border-border" data-api-unique-id="testimonialmanagementview-re0459509c0b48e82-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
                        {Object.entries(SORT_LABELS).map(([key, label], index) => <SelectItem key={key} value={key} className="rounded-none" data-api-unique-id="testimonialmanagementview-r2d372134c7108838-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView" data-api-in-loop="1">{label}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Data Table */}
            <Card className="border-border bg-card shadow-sm overflow-hidden" data-api-unique-id="testimonialmanagementview-recbce0f0d4363e9b-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
              <div className="overflow-x-auto" data-api-unique-id="testimonialmanagementview-r243e4c230cdb39a8-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
                <Table data-api-unique-id="testimonialmanagementview-r31ec245bc4f1092a-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
                  <TableHeader className="bg-muted/30" data-api-unique-id="testimonialmanagementview-rbdccf16207f9d638-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
                    <TableRow className="hover:bg-transparent border-border" data-api-unique-id="testimonialmanagementview-r69ace553aaf79fce-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
                      <TableHead className="w-[300px] text-muted-foreground font-semibold" data-api-unique-id="testimonialmanagementview-r613e40857292f735-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">Customer</TableHead>
                      <TableHead className="text-muted-foreground font-semibold" data-api-unique-id="testimonialmanagementview-rfe59af99aaea714d-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">Traveler Type</TableHead>
                      <TableHead className="text-muted-foreground font-semibold" data-api-unique-id="testimonialmanagementview-r482d287e95a4db82-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">Rating</TableHead>
                      <TableHead className="text-muted-foreground font-semibold" data-api-unique-id="testimonialmanagementview-reead8f19c0bd09e0-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">Status</TableHead>
                      <TableHead className="text-right text-muted-foreground font-semibold" data-api-unique-id="testimonialmanagementview-r51dff893d6cbe048-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody data-api-unique-id="testimonialmanagementview-r329e5e049eecefb8-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
                    {state.isLoadingList ? <TableRow data-api-unique-id="testimonialmanagementview-re44b8c226fa6d47c-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
                        <TableCell colSpan={5} className="h-64 text-center" data-api-unique-id="testimonialmanagementview-rf4831d3debc05c4c-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
                          <div className="flex flex-col items-center justify-center gap-2" data-api-unique-id="testimonialmanagementview-r598ce60089095a26-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
                            <Loader2 className="w-8 h-8 animate-spin text-primary" data-api-unique-id="testimonialmanagementview-r9ac053f1e2e809de-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView" />
                            <span className="text-muted-foreground" data-api-unique-id="testimonialmanagementview-r73bf88af75065082-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">Loading testimonials...</span>
                          </div>
                        </TableCell>
                      </TableRow> : state.list.length === 0 ? <TableRow data-api-unique-id="testimonialmanagementview-r7266012283020329-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
                        <TableCell colSpan={5} className="h-64 text-center" data-api-unique-id="testimonialmanagementview-r0bb64ed05a3deb75-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
                          <div className="flex flex-col items-center justify-center gap-4" data-api-unique-id="testimonialmanagementview-r2a54721582f0ffa0-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
                            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center" data-api-unique-id="testimonialmanagementview-r23b58850fd6c0e54-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
                              <Search className="w-8 h-8 text-muted-foreground" data-api-unique-id="testimonialmanagementview-rcb3679175f5c2b9c-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView" />
                            </div>
                            <p className="text-lg font-medium" data-api-unique-id="testimonialmanagementview-r7487a1f3c0175b02-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">No testimonials found</p>
                            <p className="text-sm text-muted-foreground" data-api-unique-id="testimonialmanagementview-r03e337b1116001fe-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">Try adjusting your search or filters.</p>
                          </div>
                        </TableCell>
                      </TableRow> : state.list.map((item, index) => <TableRow key={item.id} className="border-border hover:bg-accent/30 transition-colors" data-api-unique-id="testimonialmanagementview-r3f1d30c219002dff-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView" data-api-in-loop="1">
                          <TableCell data-api-unique-id="testimonialmanagementview-r68f5e054b1b3470d-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView" data-api-in-loop="1">
                            <div className="flex items-center gap-3" data-api-unique-id="testimonialmanagementview-r839aea8463e13951-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView" data-api-in-loop="1">
                              <div className="w-10 h-10 rounded-full overflow-hidden border border-border bg-muted flex-shrink-0" data-api-unique-id="testimonialmanagementview-re4afb0f6ab778eae-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView" data-api-in-loop="1">
                                {item.photoUrl ? <EditableImg propKey={`list_avatar_${item.id}`} keywords={item.photoUrl} className="w-full h-full object-cover" data-api-unique-id="testimonialmanagementview-rd36f59179ea1ac9c-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView" data-api-in-loop="1" /> : <div className="w-full h-full flex items-center justify-center bg-secondary" data-api-unique-id="testimonialmanagementview-r76f368ca0273c14a-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView" data-api-in-loop="1">
                                    <User className="w-5 h-5 text-muted-foreground" data-api-unique-id="testimonialmanagementview-r2aa6f0346c9612c1-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView" data-api-in-loop="1" />
                                  </div>}
                              </div>
                              <span className="font-medium text-foreground line-clamp-1" data-api-unique-id="testimonialmanagementview-r60d196731c9ef6d0-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView" data-api-in-loop="1">{item.customerName}</span>
                            </div>
                          </TableCell>
                          <TableCell data-api-unique-id="testimonialmanagementview-r6f46a3bb887dc9fa-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView" data-api-in-loop="1">
                            <span className="text-sm text-muted-foreground" data-api-unique-id="testimonialmanagementview-rc91e812b9c2d1a9d-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView" data-api-in-loop="1">{item.travelerType || '—'}</span>
                          </TableCell>
                          <TableCell data-api-unique-id="testimonialmanagementview-r40817b62b5e95512-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView" data-api-in-loop="1">
                            <div className="flex items-center gap-0.5" data-api-unique-id="testimonialmanagementview-r3f09bc9827b03008-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView" data-api-in-loop="1">
                              {_items.map((star, index1) => <Star key={star} className={`w-4 h-4 ${item.rating >= star ? 'fill-primary text-primary' : 'text-muted'}`} data-api-unique-id="testimonialmanagementview-r9816978ba372a5a2-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView" data-api-in-loop="1" />)}
                            </div>
                          </TableCell>
                          <TableCell data-api-unique-id="testimonialmanagementview-r4eaddd0e9d2b45ae-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView" data-api-in-loop="1">
                            <Badge variant="outline" className={`rounded-sm px-2 py-0.5 text-[10px] uppercase tracking-wider font-bold ${item.status === 'ACTIVE' ? 'bg-primary/10 text-primary border-primary/20' : 'bg-muted text-muted-foreground border-border'}`} data-api-unique-id="testimonialmanagementview-r2498f6945c0fac68-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView" data-api-in-loop="1">
                              {STATUS_LABELS[item.status]}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right" data-api-unique-id="testimonialmanagementview-rae10c0f5b2339f5a-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView" data-api-in-loop="1">
                            <Button variant="ghost" size="icon" className="hover:bg-accent hover:text-accent-foreground rounded-md transition-all" onClick={() => handlers.navigateToEdit(item.id)} data-api-unique-id="testimonialmanagementview-r1e02eaddfff22415-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView" data-api-in-loop="1">
                              <Pencil className="w-4 h-4" data-api-unique-id="testimonialmanagementview-r1094415245603c66-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView" data-api-in-loop="1" />
                            </Button>
                          </TableCell>
                        </TableRow>)}
                  </TableBody>
                </Table>
              </div>

              {/* Pagination Component */}
              <div className="p-4 border-t border-border flex items-center justify-between bg-card/50" data-api-unique-id="testimonialmanagementview-r42ee2c09da35fb92-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
                <p className="text-xs text-muted-foreground" data-api-unique-id="testimonialmanagementview-r2f849963bb158e8d-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
                  Showing Page {state.page} of {state.totalPages || 1}
                </p>
                <div className="flex items-center gap-2" data-api-unique-id="testimonialmanagementview-rb1847f0f498df3b3-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
                  <Button variant="outline" size="sm" className="h-8 w-8 p-0 border-border" disabled={state.page === 1 || state.isLoadingList} onClick={() => handlers.setPage(p => Math.max(1, p - 1))} data-api-unique-id="testimonialmanagementview-r57f725d60755add2-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
                    <ChevronLeft className="w-4 h-4" data-api-unique-id="testimonialmanagementview-rf3474e88b8bc239f-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView" />
                  </Button>
                  <div className="flex items-center gap-1" data-api-unique-id="testimonialmanagementview-rd1d1456d2290162e-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
                    <span className="text-sm font-medium px-3" data-api-unique-id="testimonialmanagementview-r4038d89fc50e7ff2-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">{state.page}</span>
                  </div>
                  <Button variant="outline" size="sm" className="h-8 w-8 p-0 border-border" disabled={state.page >= state.totalPages || state.isLoadingList} onClick={() => handlers.setPage(p => Math.min(state.totalPages, p + 1))} data-api-unique-id="testimonialmanagementview-r877556c8255025b9-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
                    <ChevronRight className="w-4 h-4" data-api-unique-id="testimonialmanagementview-ra4471e288dccaf54-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView" />
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* 3. Right Pane - Inspector & Form Panel */}
      <Sheet open={state.isFormOpen} onOpenChange={open => !open && handlers.handleCloseForm()} data-api-unique-id="testimonialmanagementview-rf06009696ed5644d-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
        <SheetContent side="right" className="w-full sm:max-w-md bg-card border-l border-border p-0 flex flex-col h-full overflow-hidden" data-api-unique-id="testimonialmanagementview-r4cf84b7889fdbf7d-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
          <SheetHeader className="px-6 py-6 border-b border-border" data-api-unique-id="testimonialmanagementview-r408fd4909f1a9e04-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
            <SheetTitle className="text-xl font-display font-semibold flex items-center gap-2" data-api-unique-id="testimonialmanagementview-r46ef9fa34c3796c9-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
              {state.isEditing ? <Pencil className="w-5 h-5 text-primary" data-api-unique-id="testimonialmanagementview-r744dabf727816614-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView" /> : <Plus className="w-5 h-5 text-primary" data-api-unique-id="testimonialmanagementview-r6ef6d35247856ae4-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView" />}
              {state.isEditing ? 'Edit Testimonial' : 'New Testimonial'}
            </SheetTitle>
          </SheetHeader>
          
          <div className="flex-1 overflow-y-auto px-6 py-8 space-y-8" data-api-unique-id="testimonialmanagementview-rfd1652669b9d40da-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
            {state.isLoadingForm ? <div className="h-full flex flex-col items-center justify-center gap-3" data-api-unique-id="testimonialmanagementview-rb31fc0785c9b3d8a-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
                <Loader2 className="w-8 h-8 animate-spin text-primary" data-api-unique-id="testimonialmanagementview-rfeb16c1142ab9c5b-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView" />
                <span className="text-muted-foreground" data-api-unique-id="testimonialmanagementview-r8d9e7b793eb79f4f-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">Loading details...</span>
              </div> : <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-300" data-api-unique-id="testimonialmanagementview-re36b48a412d2c858-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
                {/* Media Section */}
                <div className="space-y-4" data-api-unique-id="testimonialmanagementview-r97eb14a2a9f3b607-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
                  <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id="testimonialmanagementview-ra3d84b9301b13691-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">Customer Photo</Label>
                  <div className="flex items-center gap-6" data-api-unique-id="testimonialmanagementview-r9063d483d4bb7c3b-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
                    <div className="relative group w-24 h-24 rounded-full overflow-hidden bg-secondary border-2 border-dashed border-border flex items-center justify-center" data-api-unique-id="testimonialmanagementview-r3680ee68682584cd-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
                      {state.formFields.photoUrl ? <>
                          <EditableImg propKey="form_avatar_preview" keywords={state.formFields.photoUrl} description={`Avatar for ${state.formFields.customerName}`} className="w-full h-full object-cover" data-api-unique-id="testimonialmanagementview-r87dcee4fb207a00c-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView" />
                          <button onClick={() => handlers.handleFormFieldChange('photoUrl', null)} className="absolute inset-0 bg-destructive/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-destructive-foreground" data-api-unique-id="testimonialmanagementview-r3dd5c38df801764f-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
                            <X className="w-6 h-6" data-api-unique-id="testimonialmanagementview-rcf401df6dff348bd-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView" />
                          </button>
                        </> : <User className="w-10 h-10 text-muted-foreground" data-api-unique-id="testimonialmanagementview-re50be4566c54aa29-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView" />}
                    </div>
                    <div className="flex-1" data-api-unique-id="testimonialmanagementview-rcc9c253d4f459991-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
                      <Input type="file" accept="image/*" className="cursor-pointer file:bg-primary file:text-primary-foreground file:font-semibold file:border-0 h-10 border-border bg-secondary" onChange={handlers.handleImageUpload} disabled={state.isSubmitting} data-api-unique-id="testimonialmanagementview-r39ef029c15891226-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView" />
                      <p className="text-[10px] text-muted-foreground mt-2 uppercase tracking-tight" data-api-unique-id="testimonialmanagementview-r54e8d899b4f459c9-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">JPG, PNG or GIF. Max 2MB.</p>
                    </div>
                  </div>
                </div>

                <Separator className="bg-border" data-api-unique-id="testimonialmanagementview-ra33cd1c7d2702d7e-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView" />

                {/* Customer Details Group */}
                <div className="grid gap-6" data-api-unique-id="testimonialmanagementview-r7b2b92f60ae8e110-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
                  <div className="space-y-2" data-api-unique-id="testimonialmanagementview-r5dccf431d54907bb-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
                    <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id="testimonialmanagementview-r07f7f2d7a20440a1-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">Customer Name</Label>
                    <Input className="h-11 bg-input border-border focus:ring-primary" value={state.formFields.customerName} onChange={e => handlers.handleTextInputChange('customerName', e.target.value)} disabled={state.isSubmitting} placeholder="e.g. Alexander Pierce" data-api-unique-id="testimonialmanagementview-r8b6038ec39c24a2c-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView" />
                  </div>
                  <div className="space-y-2" data-api-unique-id="testimonialmanagementview-r4b46d843810b1de8-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
                    <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id="testimonialmanagementview-r3ae2deb4f2057f5a-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">Traveler Type</Label>
                    <Input className="h-11 bg-input border-border focus:ring-primary" value={state.formFields.travelerType} onChange={e => handlers.handleTextInputChange('travelerType', e.target.value)} disabled={state.isSubmitting} placeholder="e.g. Business Class, Solo Explorer" data-api-unique-id="testimonialmanagementview-rc4f6d3cfda5551f8-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView" />
                  </div>
                </div>

                {/* Feedback & Rating Group */}
                <div className="space-y-4 p-4 bg-secondary/50 rounded-lg border border-border" data-api-unique-id="testimonialmanagementview-r1733fe36bce5ff85-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
                  <div className="space-y-3" data-api-unique-id="testimonialmanagementview-r74174ed855c60aba-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
                    <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id="testimonialmanagementview-r018b5bd762a97513-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">Satisfaction Rating</Label>
                    <div className="flex items-center gap-2" data-api-unique-id="testimonialmanagementview-rf79270afea6e5d5f-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
                      {_items2.map((star, index) => <button key={star} type="button" onClick={() => handlers.handleFormFieldChange('rating', star)} disabled={state.isSubmitting} className="focus:outline-none hover:scale-110 transition-transform disabled:opacity-50" data-api-unique-id="testimonialmanagementview-rb6372c83005af1bb-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView" data-api-in-loop="1">
                          <Star className={`w-8 h-8 ${state.formFields.rating >= star ? 'fill-primary text-primary' : 'text-muted'}`} data-api-unique-id="testimonialmanagementview-r5e95ca7696234f4e-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView" data-api-in-loop="1" />
                        </button>)}
                    </div>
                  </div>
                  <div className="space-y-2" data-api-unique-id="testimonialmanagementview-rdc150b99af1bae05-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
                    <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id="testimonialmanagementview-r68768cb78b0f1266-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">Review Quote</Label>
                    <Textarea className="min-h-[120px] bg-input border-border focus:ring-primary resize-none leading-relaxed" value={state.formFields.quote} onChange={e => handlers.handleTextInputChange('quote', e.target.value)} disabled={state.isSubmitting} placeholder="The service was beyond expectation. Highly recommend for luxury travel..." data-api-unique-id="testimonialmanagementview-r8279ae163467ffe9-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView" />
                  </div>
                </div>

                {/* Control & Visibility Group */}
                <div className="space-y-6" data-api-unique-id="testimonialmanagementview-rd919d61e0172251a-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
                  <div className="space-y-2" data-api-unique-id="testimonialmanagementview-rca247d4d5793b1cb-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
                    <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground" data-api-unique-id="testimonialmanagementview-r6e4e3567cc04b7a1-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">Display Priority</Label>
                    <Input type="number" className="h-11 bg-input border-border focus:ring-primary" value={state.formFields.displayOrder.toString()} onChange={e => handlers.handleFormFieldChange('displayOrder', parseInt(e.target.value) || 0)} disabled={state.isSubmitting} data-api-unique-id="testimonialmanagementview-r0ee8345386d637ad-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView" />
                    <p className="text-[10px] text-muted-foreground italic" data-api-unique-id="testimonialmanagementview-rda274ccbad34bb96-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">Lower numbers appear first on the frontend.</p>
                  </div>
                  
                  <div className="flex items-center justify-between p-4 bg-primary/5 rounded-lg border border-primary/10" data-api-unique-id="testimonialmanagementview-r53950c28fdf2c513-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
                    <div className="space-y-0.5" data-api-unique-id="testimonialmanagementview-r135cb9c415f5c711-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
                      <Label className="text-sm font-semibold" data-api-unique-id="testimonialmanagementview-r5b72c0b235a355cf-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">Live Visibility</Label>
                      <p className="text-xs text-muted-foreground" data-api-unique-id="testimonialmanagementview-r4bef4fe70c17fdc0-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">Make this testimonial public immediately.</p>
                    </div>
                    <div className="flex items-center gap-3" data-api-unique-id="testimonialmanagementview-r8087c02ad3bbed6b-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
                       <span className={`text-[10px] font-bold uppercase ${state.formFields.status === 'ACTIVE' ? 'text-primary' : 'text-muted-foreground'}`} data-api-unique-id="testimonialmanagementview-r455ab42fd83d9750-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
                        {state.formFields.status === 'ACTIVE' ? 'Active' : 'Inactive'}
                      </span>
                      <Switch checked={state.formFields.status === 'ACTIVE'} onCheckedChange={checked => handlers.handleFormFieldChange('status', checked ? 'ACTIVE' : 'INACTIVE')} disabled={state.isSubmitting} data-api-unique-id="testimonialmanagementview-r22d55deff47e360e-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView" />
                    </div>
                  </div>
                </div>
              </div>}
          </div>

          <SheetFooter className="p-6 border-t border-border bg-muted/20 sm:justify-between flex-row items-center gap-4" data-api-unique-id="testimonialmanagementview-r9a043f9ee1df4efd-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
            {state.isEditing && <Button variant="ghost" className="text-destructive hover:bg-destructive/10 hover:text-destructive transition-colors font-semibold" onClick={handlers.handleDelete} disabled={state.isSubmitting || state.isLoadingForm} data-api-unique-id="testimonialmanagementview-r376536bf410234b6-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
                <Trash className="w-4 h-4 mr-2" data-api-unique-id="testimonialmanagementview-rc4f0c8894a9c6b44-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView" />
                Delete
              </Button>}
            <div className="flex items-center gap-3 ml-auto" data-api-unique-id="testimonialmanagementview-r8c510f59c0db6fde-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
              <Button variant="outline" className="border-border hover:bg-accent h-11 px-6" onClick={handlers.handleCloseForm} disabled={state.isSubmitting} data-api-unique-id="testimonialmanagementview-r0234c00a463d65fd-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
                Cancel
              </Button>
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 h-11 px-8 font-semibold shadow-sm" onClick={handlers.handleSave} disabled={state.isSubmitting || state.isLoadingForm} data-api-unique-id="testimonialmanagementview-r808f818d0958dfcb-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView">
                {state.isSubmitting ? <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" data-api-unique-id="testimonialmanagementview-r3ef70b6b7685af9c-s3368349698" data-api-unique-page-name="src/backend/components/TestimonialManagementView" />
                    Saving...
                  </> : 'Save Testimonial'}
              </Button>
            </div>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </div>;
};