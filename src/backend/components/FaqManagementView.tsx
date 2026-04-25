'use client';

import React from 'react';
import { ChevronUp, ChevronDown, Search, Plus, Edit3, Trash2, FilterX, ArrowLeft, ArrowRight, HelpCircle, AlertCircle } from "lucide-react";
import type { FaqCategory } from '@/backend/actions/FaqManagement';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetFooter, SheetDescription } from "@/components/ui/sheet";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import type { FaqManagementState, FaqManagementHandlers } from '@/backend/hooks/useFaqManagement';
interface Props {
  state: FaqManagementState;
  handlers: FaqManagementHandlers;
}
export const FaqManagementView = ({
  state,
  handlers
}: Props) => {
  return <div className="min-h-screen bg-background font-body text-foreground" data-api-unique-id="faqmanagementview-rdcaaabc8378389c6-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
      {/* 1. Page Header Section */}
      <section className="w-full border-b border-border bg-background" data-controller-name="Page Header" data-api-unique-id="faqmanagementview-r697b2ce78d5c95c5-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
        <div className="container mx-auto px-8 py-8" data-api-unique-id="faqmanagementview-r90ccdec21310150c-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between" data-api-unique-id="faqmanagementview-r13f0c6c16ad0e86a-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
            <div data-api-unique-id="faqmanagementview-r4c5e3f3ea7485769-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
              <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl" data-api-unique-id="faqmanagementview-rf011fa1a7db7e028-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
                FAQ Management
              </h1>
              <p className="mt-2 font-body text-sm text-muted-foreground" data-api-unique-id="faqmanagementview-rc94cceef3c2acfec-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
                Configure and organize frequently asked questions for user support.
              </p>
            </div>
            <Button size="lg" onClick={handlers.openCreateDrawer} className="h-11 bg-primary px-6 font-header font-semibold text-primary-foreground transition-all hover:bg-primary/90 hover:text-primary-foreground" data-api-unique-id="faqmanagementview-r1d9d580bb44d15a3-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
              <Plus className="mr-2 h-4 w-4" data-api-unique-id="faqmanagementview-rbc2e2aa8d2693fdb-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView" />
              Add New FAQ
            </Button>
          </div>
        </div>
      </section>

      {/* 2. Filter & Control Toolbar Surface */}
      <section className="w-full bg-accent/30" data-controller-name="Filter & Control Toolbar" data-api-unique-id="faqmanagementview-r333efd2e7cc4fd26-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
        <div className="container mx-auto px-8 py-6" data-api-unique-id="faqmanagementview-r534f2585dea1539e-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
          <div className="flex flex-wrap items-center gap-4" data-api-unique-id="faqmanagementview-r8bbc7467b6a574e2-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
            <div className="flex min-w-[300px] flex-1 items-center gap-2" data-api-unique-id="faqmanagementview-r93bb6c83915121f2-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
              <Input placeholder="Search questions or answers..." value={state.keywordFilter} onChange={e => handlers.setKeywordFilter(e.target.value)} className="h-10 border-border bg-input px-4 ring-offset-background placeholder:text-muted-foreground focus-visible:ring-1 focus-visible:ring-primary" data-api-unique-id="faqmanagementview-r2db155cd3afdfb32-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView" />
              <Button onClick={handlers.handleSearch} className="h-10 bg-secondary px-5 text-secondary-foreground hover:bg-secondary/80 hover:text-secondary-foreground" data-api-unique-id="faqmanagementview-r426b7dbaf3155e85-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
                Search
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-3" data-api-unique-id="faqmanagementview-rb36da752622ec4c4-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
              <div className="w-[180px]" data-api-unique-id="faqmanagementview-ra61f331e6dd2d2f7-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
                <Select value={state.routeParams.category || 'ALL'} onValueChange={handlers.handleCategoryFilter} data-api-unique-id="faqmanagementview-rd4bbd1b4563db0be-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
                  <SelectTrigger className="h-10 border-border bg-input px-4 text-foreground ring-offset-background focus:ring-1 focus:ring-primary" data-api-unique-id="faqmanagementview-r7b23f8de57d4122c-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
                    <SelectValue placeholder="All Categories" data-api-unique-id="faqmanagementview-r42532b22336165ee-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView" />
                  </SelectTrigger>
                  <SelectContent className="border-border bg-popover font-body shadow-sm" data-api-unique-id="faqmanagementview-ra641cb14c4e5d01f-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
                    <SelectItem value="ALL" className="focus:bg-primary focus:text-primary-foreground" data-api-unique-id="faqmanagementview-rf3ce7f8738f12fa2-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">All Categories</SelectItem>
                    {Object.entries(state.CATEGORY_LABELS).map(([key, label], index) => <SelectItem key={key} value={key} className="focus:bg-primary focus:text-primary-foreground" data-api-unique-id="faqmanagementview-rb87f2eebd7180967-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView" data-api-in-loop="1">
                        {label}
                      </SelectItem>)}
                  </SelectContent>
                </Select>
              </div>

              <div className="w-[160px]" data-api-unique-id="faqmanagementview-r0325f4bc1dd92795-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
                <Select value={state.routeParams.status || 'ALL'} onValueChange={handlers.handleStatusFilter} data-api-unique-id="faqmanagementview-r264854fca1c386f7-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
                  <SelectTrigger className="h-10 border-border bg-input px-4 text-foreground ring-offset-background focus:ring-1 focus:ring-primary" data-api-unique-id="faqmanagementview-rc9566d690d12684a-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
                    <SelectValue placeholder="All Status" data-api-unique-id="faqmanagementview-rf3cd87b18f68070d-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView" />
                  </SelectTrigger>
                  <SelectContent className="border-border bg-popover font-body shadow-sm" data-api-unique-id="faqmanagementview-r0e2fc5e2cb8e970c-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
                    <SelectItem value="ALL" className="focus:bg-primary focus:text-primary-foreground" data-api-unique-id="faqmanagementview-re17533effb0fc5da-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">All Status</SelectItem>
                    {Object.entries(state.STATUS_LABELS).map(([key, label], index) => <SelectItem key={key} value={key} className="focus:bg-primary focus:text-primary-foreground" data-api-unique-id="faqmanagementview-r22fbc36c37669977-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView" data-api-in-loop="1">
                        {label}
                      </SelectItem>)}
                  </SelectContent>
                </Select>
              </div>

              <Button variant="outline" onClick={handlers.handleClearFilters} className="h-10 border-border bg-transparent text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground" data-api-unique-id="faqmanagementview-r6f2ec18f9541f921-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
                <FilterX className="mr-2 h-4 w-4" data-api-unique-id="faqmanagementview-r7e774b7c929ad164-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView" />
                Clear
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Main Data View Surface */}
      <section className="w-full bg-background" data-controller-name="Main Data Table" data-api-unique-id="faqmanagementview-r6cb04635fdf0ae8d-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
        <div className="container mx-auto px-8 py-8" data-api-unique-id="faqmanagementview-r10e37bbcffebb51f-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
          <Card className="overflow-hidden border-border bg-card shadow-md" data-api-unique-id="faqmanagementview-r29a5ea7cd38ada17-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
            <div className="w-full overflow-x-auto" data-api-unique-id="faqmanagementview-r8f43938ef6279e69-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
              <Table data-api-unique-id="faqmanagementview-r19ac918b7faba6b3-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
                <TableHeader className="bg-accent/50" data-api-unique-id="faqmanagementview-r7406a33939eb1e91-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
                  <TableRow className="border-b border-border hover:bg-transparent" data-api-unique-id="faqmanagementview-rf1992be4bacf8f1b-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
                    <TableHead className="w-[120px] px-6 py-4 font-header text-xs font-semibold uppercase tracking-wider text-muted-foreground" data-api-unique-id="faqmanagementview-r12ad8ad1e1a86fbc-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">Order</TableHead>
                    <TableHead className="px-6 py-4 font-header text-xs font-semibold uppercase tracking-wider text-muted-foreground" data-api-unique-id="faqmanagementview-r1701ca1c54a0abf7-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">Question</TableHead>
                    <TableHead className="w-[150px] px-6 py-4 font-header text-xs font-semibold uppercase tracking-wider text-muted-foreground" data-api-unique-id="faqmanagementview-r48e68d33ab0c3b4a-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">Category</TableHead>
                    <TableHead className="w-[120px] px-6 py-4 font-header text-xs font-semibold uppercase tracking-wider text-muted-foreground" data-api-unique-id="faqmanagementview-rd62df1fb7c71ff96-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">Status</TableHead>
                    <TableHead className="w-[150px] px-6 py-4 text-right font-header text-xs font-semibold uppercase tracking-wider text-muted-foreground" data-api-unique-id="faqmanagementview-rd7104848e0b13b87-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody data-api-unique-id="faqmanagementview-r7d4823ea02d7ead1-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
                  {state.isLoading ? <TableRow data-api-unique-id="faqmanagementview-r455ca435a1ac7c29-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
                      <TableCell colSpan={5} className="h-32 text-center text-muted-foreground" data-api-unique-id="faqmanagementview-r0f97b03885a1d0c8-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
                        <div className="flex flex-col items-center justify-center gap-2" data-api-unique-id="faqmanagementview-r5b629cf546c73e2d-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
                          <div className="h-5 w-5 animate-spin rounded-full border-2 border-primary border-t-transparent" data-api-unique-id="faqmanagementview-r3152e16ffdf260a0-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView" />
                          <span data-api-unique-id="faqmanagementview-ra2d65af9a4190b6f-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">Loading FAQs...</span>
                        </div>
                      </TableCell>
                    </TableRow> : state.list.length === 0 ? <TableRow data-api-unique-id="faqmanagementview-radcfa88827d0b8cc-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
                      <TableCell colSpan={5} className="h-32 text-center text-muted-foreground" data-api-unique-id="faqmanagementview-rc2bd02b5ce7efb8c-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
                        <div className="flex flex-col items-center justify-center gap-2" data-api-unique-id="faqmanagementview-r6e94bb2c83683a81-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
                          <HelpCircle className="h-8 w-8 text-muted/50" data-api-unique-id="faqmanagementview-rad3829290111e59e-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView" />
                          <span data-api-unique-id="faqmanagementview-r3c03363f0b33d10a-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">No FAQs found matching your criteria.</span>
                        </div>
                      </TableCell>
                    </TableRow> : state.list.map((item, index) => <TableRow key={item.faq_id} className="border-b border-border transition-colors hover:bg-accent/20" data-api-unique-id="faqmanagementview-r556cbd12d466cdcf-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView" data-api-in-loop="1">
                        <TableCell className="px-6 py-4" data-api-unique-id="faqmanagementview-r86f3c423f2503453-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView" data-api-in-loop="1">
                          <div className="flex items-center gap-3" data-api-unique-id="faqmanagementview-r51ea79ab2416e423-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView" data-api-in-loop="1">
                            <span className="font-header text-sm font-medium text-primary" data-api-unique-id="faqmanagementview-rea5343bf3039c53d-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView" data-api-in-loop="1">#{item.faq_displayOrder}</span>
                            <div className="flex flex-col gap-0.5" data-api-unique-id="faqmanagementview-rbd9d128462442859-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView" data-api-in-loop="1">
                              <Button variant="ghost" size="icon" className="h-6 w-6 text-muted-foreground hover:bg-primary hover:text-primary-foreground disabled:opacity-30" disabled={index === 0} onClick={() => handlers.handleMoveOrder(index, 'UP')} data-api-unique-id="faqmanagementview-rea83b1fc3590e491-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView" data-api-in-loop="1">
                                <ChevronUp className="h-4 w-4" data-api-unique-id="faqmanagementview-r4dd11c3af71c52fc-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView" data-api-in-loop="1" />
                              </Button>
                              <Button variant="ghost" size="icon" className="h-6 w-6 text-muted-foreground hover:bg-primary hover:text-primary-foreground disabled:opacity-30" disabled={index === state.list.length - 1} onClick={() => handlers.handleMoveOrder(index, 'DOWN')} data-api-unique-id="faqmanagementview-r6be339a031a885e1-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView" data-api-in-loop="1">
                                <ChevronDown className="h-4 w-4" data-api-unique-id="faqmanagementview-r45b8132c70b0bc73-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView" data-api-in-loop="1" />
                              </Button>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="max-w-md px-6 py-4" data-api-unique-id="faqmanagementview-r679b43708f3fd27e-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView" data-api-in-loop="1">
                          <span className="line-clamp-2 block text-sm font-medium leading-relaxed text-foreground" data-api-unique-id="faqmanagementview-r0282a33775c9d0be-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView" data-api-in-loop="1">
                            {item.faq_question}
                          </span>
                        </TableCell>
                        <TableCell className="px-6 py-4" data-api-unique-id="faqmanagementview-radae6dc4f59cb155-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView" data-api-in-loop="1">
                          <Badge variant="outline" className="border-primary/20 bg-primary/5 px-2 py-0.5 font-body text-[11px] font-medium text-primary uppercase" data-api-unique-id="faqmanagementview-rdb0e12c2b3ee8df8-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView" data-api-in-loop="1">
                            {state.CATEGORY_LABELS[item.faq_category]}
                          </Badge>
                        </TableCell>
                        <TableCell className="px-6 py-4" data-api-unique-id="faqmanagementview-r1b8fec0fd1d065e7-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView" data-api-in-loop="1">
                          <Badge className={`px-2 py-0.5 font-body text-[11px] font-semibold uppercase tracking-wide ${item.faq_status === 'ACTIVE' ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`} data-api-unique-id="faqmanagementview-r99e4854f37ae5561-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView" data-api-in-loop="1">
                            {state.STATUS_LABELS[item.faq_status]}
                          </Badge>
                        </TableCell>
                        <TableCell className="px-6 py-4 text-right" data-api-unique-id="faqmanagementview-r94419c9253ffc0c3-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView" data-api-in-loop="1">
                          <div className="flex justify-end gap-2" data-api-unique-id="faqmanagementview-rc18739575ac09092-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView" data-api-in-loop="1">
                            <Button variant="ghost" size="icon" onClick={() => handlers.openEditDrawer(item)} className="h-8 w-8 text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground" data-api-unique-id="faqmanagementview-r6ad1730398ea6f39-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView" data-api-in-loop="1">
                              <Edit3 className="h-4 w-4" data-api-unique-id="faqmanagementview-r9d6b8f332ab11507-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView" data-api-in-loop="1" />
                            </Button>
                            <Button variant="ghost" size="icon" onClick={() => handlers.setDeleteConfirmId(item.faq_id)} className="h-8 w-8 text-muted-foreground transition-colors hover:bg-destructive hover:text-destructive-foreground" data-api-unique-id="faqmanagementview-rafad87057cbfaa90-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView" data-api-in-loop="1">
                              <Trash2 className="h-4 w-4" data-api-unique-id="faqmanagementview-r7e470d67beb92b43-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView" data-api-in-loop="1" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>)}
                </TableBody>
              </Table>
            </div>
            
            {/* Table Footer / Pagination */}
            <div className="flex items-center justify-between border-t border-border bg-accent/20 px-6 py-4" data-api-unique-id="faqmanagementview-r7f999916bdbc2fa5-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
              <div className="text-xs font-medium text-muted-foreground" data-api-unique-id="faqmanagementview-rd36a16da18a07bff-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
                Showing <span className="text-foreground" data-api-unique-id="faqmanagementview-r1d81007a9c8f4a0b-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">{state.list.length}</span> of <span className="text-foreground" data-api-unique-id="faqmanagementview-r80b5260836c4b20e-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">{state.total}</span> records
              </div>
              <div className="flex items-center gap-4" data-api-unique-id="faqmanagementview-rf1d76a17b764d82a-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
                <Button variant="outline" size="sm" className="h-9 border-border text-xs font-medium hover:bg-accent hover:text-accent-foreground disabled:opacity-50" disabled={state.page <= 1 || state.isLoading} onClick={() => handlers.setPage(state.page - 1)} data-api-unique-id="faqmanagementview-r1855ac0076918aef-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
                  <ArrowLeft className="mr-2 h-3.5 w-3.5" data-api-unique-id="faqmanagementview-r5bc61c7193008a24-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView" />
                  Previous
                </Button>
                <div className="flex items-center gap-2" data-api-unique-id="faqmanagementview-r8eac357c615c26ea-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
                  <span className="text-xs font-semibold text-foreground" data-api-unique-id="faqmanagementview-r2e11960f6bfa98b7-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">Page {state.page}</span>
                </div>
                <Button variant="outline" size="sm" className="h-9 border-border text-xs font-medium hover:bg-accent hover:text-accent-foreground disabled:opacity-50" disabled={state.page * state.pageSize >= state.total || state.isLoading} onClick={() => handlers.setPage(state.page + 1)} data-api-unique-id="faqmanagementview-r2dd3de5cc5b07c33-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
                  Next
                  <ArrowRight className="ml-2 h-3.5 w-3.5" data-api-unique-id="faqmanagementview-ra8de957e9b192ac3-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView" />
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* 4. Side Drawer for Add/Edit Form */}
      <Sheet open={state.isDrawerOpen} onOpenChange={handlers.setIsDrawerOpen} data-api-unique-id="faqmanagementview-r7e973de3a9bf548d-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
        <SheetContent className="flex w-full flex-col border-l border-border bg-card p-0 sm:max-w-xl" data-api-unique-id="faqmanagementview-r7ebb87f5ee30d743-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
          <SheetHeader className="border-b border-border p-8 text-left" data-api-unique-id="faqmanagementview-r9f5fd6454aee9c66-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
            <SheetTitle className="font-display text-2xl font-semibold text-foreground" data-api-unique-id="faqmanagementview-r1f00e92ec8a38f07-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
              {state.editingId ? 'Edit FAQ' : 'Create New FAQ'}
            </SheetTitle>
            <SheetDescription className="font-body text-sm text-muted-foreground" data-api-unique-id="faqmanagementview-rf2b7b5d5fccde0f9-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
              Provide the details below to publish this FAQ to the help center.
            </SheetDescription>
          </SheetHeader>
          
          <div className="flex-1 overflow-auto p-8" data-api-unique-id="faqmanagementview-r31521e1ccd75aa3f-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
            <div className="grid gap-8" data-api-unique-id="faqmanagementview-ra86a22b0f0fe0458-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
              <div className="grid gap-3" data-api-unique-id="faqmanagementview-ra8d0d55c9f97d89d-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
                <Label className="font-header text-sm font-semibold tracking-wide text-foreground" data-api-unique-id="faqmanagementview-reb2fbd1c118fe73d-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">Question</Label>
                <Input value={state.formData.faq_question} onChange={e => handlers.handleFormChange('faq_question', e.target.value)} placeholder="e.g., How do I cancel my booking?" className="h-11 border-border bg-input px-4 placeholder:text-muted-foreground focus:ring-1 focus:ring-primary" data-api-unique-id="faqmanagementview-rb470cf3a44e56627-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView" />
              </div>

              <div className="grid gap-3" data-api-unique-id="faqmanagementview-rb7b7b94c6da30753-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
                <Label className="font-header text-sm font-semibold tracking-wide text-foreground" data-api-unique-id="faqmanagementview-r1e7d50f0ccc74c63-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">Category</Label>
                <Select value={state.formData.faq_category} onValueChange={(val: FaqCategory) => handlers.handleFormChange('faq_category', val)} data-api-unique-id="faqmanagementview-r138ff2fc13d3afad-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
                  <SelectTrigger className="h-11 border-border bg-input px-4 text-foreground focus:ring-1 focus:ring-primary" data-api-unique-id="faqmanagementview-rc38a45a011a4ff1c-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
                    <SelectValue placeholder="Select category" data-api-unique-id="faqmanagementview-re7a97da1af3b7d0e-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView" />
                  </SelectTrigger>
                  <SelectContent className="border-border bg-popover font-body" data-api-unique-id="faqmanagementview-rd0026047fcc828e6-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
                    {Object.entries(state.CATEGORY_LABELS).map(([key, label], index) => <SelectItem key={key} value={key} className="focus:bg-primary focus:text-primary-foreground" data-api-unique-id="faqmanagementview-r40e7054b39c1ac97-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView" data-api-in-loop="1">
                        {label}
                      </SelectItem>)}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-3" data-api-unique-id="faqmanagementview-rb5e02ebfc9efa490-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
                <Label className="font-header text-sm font-semibold tracking-wide text-foreground" data-api-unique-id="faqmanagementview-r3c022ba446727f63-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">Answer</Label>
                <Textarea value={state.formData.faq_answer} onChange={e => handlers.handleFormChange('faq_answer', e.target.value)} placeholder="Detail the response here..." className="min-h-[160px] resize-none border-border bg-input p-4 leading-relaxed placeholder:text-muted-foreground focus:ring-1 focus:ring-primary" data-api-unique-id="faqmanagementview-r3c1385b24bd0beb2-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView" />
              </div>

              <div className="grid grid-cols-2 gap-8" data-api-unique-id="faqmanagementview-r287330bd5966f85a-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
                <div className="grid gap-3" data-api-unique-id="faqmanagementview-r19df5721e5d31679-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
                  <Label className="font-header text-sm font-semibold tracking-wide text-foreground" data-api-unique-id="faqmanagementview-r0e7b9bbc0f701f2e-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">Display Order</Label>
                  <Input type="number" value={state.formData.faq_displayOrder} onChange={e => handlers.handleFormChange('faq_displayOrder', Number(e.target.value))} className="h-11 border-border bg-input px-4 focus:ring-1 focus:ring-primary" data-api-unique-id="faqmanagementview-r5d5aaef1f26e7f45-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView" />
                </div>

                <div className="grid gap-3" data-api-unique-id="faqmanagementview-rfb22ff52f2979265-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
                  <Label className="font-header text-sm font-semibold tracking-wide text-foreground" data-api-unique-id="faqmanagementview-r62cf6546a25d8702-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">Status</Label>
                  <div className="flex h-11 items-center justify-between rounded-md border border-border bg-accent/20 px-4" data-api-unique-id="faqmanagementview-r02b4ec61b1042100-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
                    <span className={`text-sm font-medium ${state.formData.faq_status === 'ACTIVE' ? 'text-primary' : 'text-muted-foreground'}`} data-api-unique-id="faqmanagementview-rc82c609123e207c8-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
                      {state.formData.faq_status === 'ACTIVE' ? 'Active' : 'Inactive'}
                    </span>
                    <Switch checked={state.formData.faq_status === 'ACTIVE'} onCheckedChange={checked => handlers.handleFormChange('faq_status', checked ? 'ACTIVE' : 'INACTIVE')} className="data-[state=checked]:bg-primary" data-api-unique-id="faqmanagementview-r286c5633f07dee0d-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <SheetFooter className="border-t border-border bg-accent/10 p-8" data-api-unique-id="faqmanagementview-r47c401cd914f9e8b-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
            <div className="flex w-full flex-col gap-3 sm:flex-row sm:justify-end" data-api-unique-id="faqmanagementview-ra2877b3b6942aa3f-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
              <Button variant="outline" className="h-11 flex-1 border-border font-header font-medium transition-colors hover:bg-accent hover:text-accent-foreground sm:flex-none sm:px-8" onClick={() => handlers.setIsDrawerOpen(false)} disabled={state.isSubmitting} data-api-unique-id="faqmanagementview-rcfdc8cb0c97bbb7a-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
                Cancel
              </Button>
              <Button className="h-11 flex-1 bg-primary font-header font-semibold text-primary-foreground transition-all hover:bg-primary/90 hover:text-primary-foreground sm:flex-none sm:px-10" onClick={handlers.handleSaveFaq} disabled={state.isSubmitting} data-api-unique-id="faqmanagementview-r6f0b05d3466b1d5c-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
                {state.isSubmitting ? <div className="flex items-center gap-2" data-api-unique-id="faqmanagementview-r9961a8eab6f61838-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" data-api-unique-id="faqmanagementview-r0536bba23f0211fd-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView" />
                    <span data-api-unique-id="faqmanagementview-r75ce1b194edfb3d2-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">Saving...</span>
                  </div> : 'Save FAQ'}
              </Button>
            </div>
          </SheetFooter>
        </SheetContent>
      </Sheet>

      {/* 5. Delete Confirmation Dialog */}
      <AlertDialog open={!!state.deleteConfirmId} onOpenChange={open => !open && !state.isDeleting && handlers.setDeleteConfirmId(null)} data-api-unique-id="faqmanagementview-r2f895d096982c8c8-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
        <AlertDialogContent className="border-border bg-card p-8" data-api-unique-id="faqmanagementview-rb20dda8473810217-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
          <AlertDialogHeader data-api-unique-id="faqmanagementview-r9b55620052e1ee22-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-destructive/10 text-destructive" data-api-unique-id="faqmanagementview-re9c17b8b557f8f18-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
              <AlertCircle className="h-6 w-6" data-api-unique-id="faqmanagementview-r2ca51ad9ad4bf0e2-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView" />
            </div>
            <AlertDialogTitle className="font-display text-xl font-semibold text-foreground" data-api-unique-id="faqmanagementview-r2835dcbe8229601a-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
              Are you absolutely sure?
            </AlertDialogTitle>
            <AlertDialogDescription className="font-body text-sm leading-relaxed text-muted-foreground" data-api-unique-id="faqmanagementview-r927b9ea47550b544-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
              This action cannot be undone. This will permanently delete the FAQ record from the system and remove it from the user-facing support page.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="mt-8 gap-3" data-api-unique-id="faqmanagementview-r7f669041329733dc-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
            <AlertDialogCancel className="h-10 border-border bg-transparent font-header font-medium hover:bg-accent hover:text-accent-foreground" disabled={state.isDeleting} data-api-unique-id="faqmanagementview-rc29f3d96689fee0e-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction onClick={handlers.confirmDelete} className="h-10 bg-destructive font-header font-semibold text-destructive-foreground hover:bg-destructive/90 hover:text-destructive-foreground" disabled={state.isDeleting} data-api-unique-id="faqmanagementview-r784e6f6986aab597-s1755880554" data-api-unique-page-name="src/backend/components/FaqManagementView">
              {state.isDeleting ? 'Deleting...' : 'Delete Permanently'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>;
};