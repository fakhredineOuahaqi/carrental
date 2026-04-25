'use client';

import React from 'react';
import type { ContactInquiryManagementState, ContactInquiryManagementHandlers } from '@/backend/hooks/useContactInquiryManagement';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetFooter } from "@/components/ui/sheet";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Mail, Phone, Calendar, MoreVertical, RefreshCcw, Download, Trash2, ExternalLink, User, Clock, ChevronLeft, ChevronRight, MessageSquare, Copy, CheckCircle2, MailQuestion } from "lucide-react";
import { toast } from "sonner";
interface Props {
  state: ContactInquiryManagementState;
  handlers: ContactInquiryManagementHandlers;
}
export const ContactInquiryManagementView = ({
  state,
  handlers
}: Props) => {
  return <div className="min-h-screen bg-background text-foreground font-body" data-api-unique-id="contactinquirymanagementview-r0d47bb84e184b157-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
      {/* 1. Page Header Section */}
      <section className="w-full border-b border-border bg-card/50" data-controller-name="Page Header & Metrics" data-api-unique-id="contactinquirymanagementview-r3fbe6564bc5faa43-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
        <div className="container mx-auto px-8 py-8" data-api-unique-id="contactinquirymanagementview-rc62bc5c897133fc6-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6" data-api-unique-id="contactinquirymanagementview-r01241759a5233456-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
            <div className="space-y-1" data-api-unique-id="contactinquirymanagementview-r14dfd9f50ceb37e2-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
              <h1 className="text-3xl font-display font-semibold tracking-tight text-foreground" data-api-unique-id="contactinquirymanagementview-rc4cef5029704acc4-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
                Contact Inquiries
              </h1>
              <p className="text-muted-foreground font-header text-sm" data-api-unique-id="contactinquirymanagementview-rdf407414e1e71b89-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
                Review and manage customer messages and support requests with precision.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full lg:w-auto" data-api-unique-id="contactinquirymanagementview-rd33f004e6f7b3fb4-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
              <Card className="min-w-[160px] border-border shadow-xs bg-secondary" data-api-unique-id="contactinquirymanagementview-r04838550c7df9143-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
                <CardHeader className="p-4 pb-1" data-api-unique-id="contactinquirymanagementview-r9091c5a6d75fbe9b-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
                  <CardTitle className="text-[10px] uppercase tracking-widest text-muted-foreground flex items-center gap-2" data-api-unique-id="contactinquirymanagementview-r66f0840d2b6f83cd-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
                    <MessageSquare className="w-3 h-3 text-primary" data-api-unique-id="contactinquirymanagementview-r68d510097b6d8d02-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView" />
                    Total Inquiries
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-4 pt-0" data-api-unique-id="contactinquirymanagementview-rf0dbbf05e6001741-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
                  <div className="text-2xl font-display font-semibold text-foreground" data-api-unique-id="contactinquirymanagementview-r9c0a3354375bfb9a-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
                    {state.metricsLoading ? <span className="animate-pulse" data-api-unique-id="contactinquirymanagementview-r4f48844527327320-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">...</span> : state.metrics.total}
                  </div>
                </CardContent>
              </Card>

              <Card className="min-w-[160px] border-border shadow-xs bg-secondary" data-api-unique-id="contactinquirymanagementview-r244ba2ddaf346f3b-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
                <CardHeader className="p-4 pb-1" data-api-unique-id="contactinquirymanagementview-r0a1a4f577da5721b-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
                  <CardTitle className="text-[10px] uppercase tracking-widest text-muted-foreground flex items-center gap-2" data-api-unique-id="contactinquirymanagementview-r22dcf0e92bcf6295-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
                    <MailQuestion className="w-3 h-3 text-destructive" data-api-unique-id="contactinquirymanagementview-r22dd7fa01cdec84f-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView" />
                    Unread
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-4 pt-0" data-api-unique-id="contactinquirymanagementview-ra1746402e9d55539-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
                  <div className="text-2xl font-display font-semibold text-foreground" data-api-unique-id="contactinquirymanagementview-rb260988533243137-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
                    {state.metricsLoading ? <span className="animate-pulse" data-api-unique-id="contactinquirymanagementview-rfcbd2e490a7c7ed3-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">...</span> : state.metrics.unread}
                  </div>
                </CardContent>
              </Card>

              <Card className="min-w-[160px] border-border shadow-xs bg-secondary" data-api-unique-id="contactinquirymanagementview-r24e758fbfaf6fd26-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
                <CardHeader className="p-4 pb-1" data-api-unique-id="contactinquirymanagementview-r5642d11b76c113b1-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
                  <CardTitle className="text-[10px] uppercase tracking-widest text-muted-foreground flex items-center gap-2" data-api-unique-id="contactinquirymanagementview-r8261ef2069c7f208-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
                    <CheckCircle2 className="w-3 h-3 text-primary" data-api-unique-id="contactinquirymanagementview-r984424c5fb1f1c74-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView" />
                    Read
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-4 pt-0" data-api-unique-id="contactinquirymanagementview-r5b4e4e2ef65f37ac-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
                  <div className="text-2xl font-display font-semibold text-foreground" data-api-unique-id="contactinquirymanagementview-r75c5839695de3f48-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
                    {state.metricsLoading ? <span className="animate-pulse" data-api-unique-id="contactinquirymanagementview-r5bbb3a081128bd77-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">...</span> : state.metrics.read}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Control Panel & Toolbar Area */}
      <section className="w-full bg-background" data-controller-name="Management Toolbar" data-api-unique-id="contactinquirymanagementview-rbc01baeca1a4e4d5-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
        <div className="container mx-auto px-8 py-6" data-api-unique-id="contactinquirymanagementview-r1dd3633b816ad8c2-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4" data-api-unique-id="contactinquirymanagementview-r730e6b0694591918-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
            <div className="flex-shrink-0" data-api-unique-id="contactinquirymanagementview-r79206104f0c67137-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
              <Tabs value={state.activeTab} onValueChange={handlers.handleTabChange} className="w-full" data-api-unique-id="contactinquirymanagementview-rf549bd635ed1f73d-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
                <TabsList className="bg-secondary border border-border p-1" data-api-unique-id="contactinquirymanagementview-recc554b941b82cf8-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
                  <TabsTrigger value="ALL" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-xs px-4" data-api-unique-id="contactinquirymanagementview-r3f4c4406cf9efdac-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
                    {state.FILTER_LABELS['ALL']}
                  </TabsTrigger>
                  <TabsTrigger value="UNREAD" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-xs px-4" data-api-unique-id="contactinquirymanagementview-r9a7c7841bee63d95-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
                    {state.FILTER_LABELS['UNREAD']}
                  </TabsTrigger>
                  <TabsTrigger value="READ" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-xs px-4" data-api-unique-id="contactinquirymanagementview-r8d9c399cc43b7546-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
                    {state.FILTER_LABELS['READ']}
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            </div>

            <div className="flex flex-wrap items-center gap-3 w-full md:w-auto" data-api-unique-id="contactinquirymanagementview-r82ebf56e878d65bf-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
              <Input className="h-10 px-4 flex-1 md:w-[320px] bg-secondary border-border focus-visible:ring-primary" placeholder="Search by Name, Email, or Subject..." value={state.inputValue} onChange={handlers.handleSearchChange} onCompositionStart={handlers.handleCompositionStart} onCompositionEnd={handlers.handleCompositionEnd} data-api-unique-id="contactinquirymanagementview-r83a17fc813d65b16-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView" />
              <div className="flex items-center gap-2 ml-auto" data-api-unique-id="contactinquirymanagementview-redc5b8e0b4d25cc1-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
                <Button onClick={handlers.handleRefresh} variant="secondary" size="icon" className="h-10 w-10 border border-border hover:bg-accent hover:text-accent-foreground" data-api-unique-id="contactinquirymanagementview-r800f81625abc7d92-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
                  <RefreshCcw className="w-4 h-4" data-api-unique-id="contactinquirymanagementview-r38b3fb66a0f64ca7-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView" />
                </Button>
                <Button onClick={handlers.handleExport} variant="outline" className="h-10 border-border font-header text-xs px-4 gap-2" data-api-unique-id="contactinquirymanagementview-rb7a54c5bf326ecf9-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
                  <Download className="w-4 h-4" data-api-unique-id="contactinquirymanagementview-rb5d3ff8924571ddc-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView" />
                  Export
                </Button>
                <Button onClick={handlers.handleBulkDelete} disabled={state.selectedIds.length === 0} variant="destructive" className="h-10 font-header text-xs px-4 gap-2 bg-destructive text-destructive-foreground" data-api-unique-id="contactinquirymanagementview-rb1966bdbc834f09c-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
                  <Trash2 className="w-4 h-4" data-api-unique-id="contactinquirymanagementview-rac7b49ea552a8275-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView" />
                  Delete ({state.selectedIds.length})
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Data Management Section */}
      <section className="w-full pb-12" data-controller-name="Inquiry Data Grid" data-api-unique-id="contactinquirymanagementview-r775a4fff7eabe8a0-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
        <div className="container mx-auto px-8" data-api-unique-id="contactinquirymanagementview-r28f318dfcf7d9c24-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
          <Card className="border-border bg-card shadow-sm overflow-hidden" data-api-unique-id="contactinquirymanagementview-r7a8bb067d8e7f6c4-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
            <div className="overflow-x-auto" data-api-unique-id="contactinquirymanagementview-rd95d6d4ac2e48110-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
              <Table data-api-unique-id="contactinquirymanagementview-r14fb79bbaffedf92-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
                <TableHeader className="bg-secondary/50" data-api-unique-id="contactinquirymanagementview-rd21c174276aaf517-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
                  <TableRow className="border-border hover:bg-transparent" data-api-unique-id="contactinquirymanagementview-r95cbcb57d077307b-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
                    <TableHead className="w-[50px] px-6" data-api-unique-id="contactinquirymanagementview-r5815441e277bace3-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
                      <Checkbox checked={state.list.length > 0 && state.selectedIds.length === state.list.length} onCheckedChange={handlers.handleSelectAll} className="border-muted-foreground data-[state=checked]:bg-primary data-[state=checked]:border-primary" data-api-unique-id="contactinquirymanagementview-ref3781602e0963d5-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView" />
                    </TableHead>
                    <TableHead className="w-[120px] font-header text-[11px] uppercase tracking-wider text-muted-foreground" data-api-unique-id="contactinquirymanagementview-r4f5b8f82db40447b-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">Status</TableHead>
                    <TableHead className="font-header text-[11px] uppercase tracking-wider text-muted-foreground" data-api-unique-id="contactinquirymanagementview-r3a6741519088dc29-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">Sender</TableHead>
                    <TableHead className="font-header text-[11px] uppercase tracking-wider text-muted-foreground" data-api-unique-id="contactinquirymanagementview-rb575c6f806a0de04-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">Subject</TableHead>
                    <TableHead className="font-header text-[11px] uppercase tracking-wider text-muted-foreground" data-api-unique-id="contactinquirymanagementview-r16764c2bdd8c32c4-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">Date Received</TableHead>
                    <TableHead className="w-[100px] text-right px-6 font-header text-[11px] uppercase tracking-wider text-muted-foreground" data-api-unique-id="contactinquirymanagementview-r052d2c1b9088ef82-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody data-api-unique-id="contactinquirymanagementview-r268d12a09ad8e499-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
                  {state.listLoading ? Array.from({
                  length: 5
                }).map((_, index) => <TableRow key={index} className="border-border" data-api-unique-id="contactinquirymanagementview-rf053f777dc0c3eea-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView" data-api-in-loop="1">
                        <TableCell colSpan={6} className="h-16 text-center text-muted-foreground animate-pulse" data-api-unique-id="contactinquirymanagementview-r2f80d62b7fc9c844-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView" data-api-in-loop="1">
                          Loading secure data...
                        </TableCell>
                      </TableRow>) : state.list.length === 0 ? <TableRow className="border-border hover:bg-transparent" data-api-unique-id="contactinquirymanagementview-rd7cb2a9b45f03a9c-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
                      <TableCell colSpan={6} className="h-32 text-center text-muted-foreground" data-api-unique-id="contactinquirymanagementview-r62d5456966865446-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
                        <div className="flex flex-col items-center gap-2 opacity-50" data-api-unique-id="contactinquirymanagementview-rb7e5d867cc697e6b-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
                          <MessageSquare className="w-8 h-8" data-api-unique-id="contactinquirymanagementview-rf2fed294e5ba0b95-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView" />
                          <p className="font-header" data-api-unique-id="contactinquirymanagementview-rd12057f20be7da42-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">No inquiries found in this view.</p>
                        </div>
                      </TableCell>
                    </TableRow> : state.list.map((item, index) => <TableRow key={item.inquiry_id} className="border-border hover:bg-accent/30 transition-colors group" data-api-unique-id="contactinquirymanagementview-rbb9cb4b2e9300a13-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView" data-api-in-loop="1">
                        <TableCell className="px-6" data-api-unique-id="contactinquirymanagementview-rb88b8a25f8f90cc9-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView" data-api-in-loop="1">
                          <Checkbox checked={state.selectedIds.includes(item.inquiry_id)} onCheckedChange={checked => handlers.handleRowSelect(item.inquiry_id, checked as boolean)} className="border-muted-foreground data-[state=checked]:bg-primary data-[state=checked]:border-primary" data-api-unique-id="contactinquirymanagementview-rf410e5c30446c965-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView" data-api-in-loop="1" />
                        </TableCell>
                        <TableCell data-api-unique-id="contactinquirymanagementview-r95e4708a191e4ab7-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView" data-api-in-loop="1">
                          <Badge variant="outline" className={`rounded-sm text-[10px] font-semibold px-2 py-0.5 border ${item.inquiry_status === 'UNREAD' ? 'bg-primary/10 border-primary/20 text-primary' : 'bg-muted border-border text-muted-foreground'}`} data-api-unique-id="contactinquirymanagementview-rf9f6474da6c470fb-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView" data-api-in-loop="1">
                            {state.STATUS_LABELS[item.inquiry_status]}
                          </Badge>
                        </TableCell>
                        <TableCell data-api-unique-id="contactinquirymanagementview-r08ce645fdf8b474f-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView" data-api-in-loop="1">
                          <div className="flex flex-col py-1" data-api-unique-id="contactinquirymanagementview-rca1dceedec8d8d33-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView" data-api-in-loop="1">
                            <span className="font-semibold text-sm text-foreground group-hover:text-primary transition-colors" data-api-unique-id="contactinquirymanagementview-rb37c2360681d0b93-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView" data-api-in-loop="1">
                              {item.inquiry_name}
                            </span>
                            <span className="text-[11px] text-muted-foreground flex items-center gap-1" data-api-unique-id="contactinquirymanagementview-r3795b6fb52fe8cc2-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView" data-api-in-loop="1">
                              <Mail className="w-3 h-3" data-api-unique-id="contactinquirymanagementview-ra466c41e32ae9719-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView" data-api-in-loop="1" />
                              {item.inquiry_email}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell data-api-unique-id="contactinquirymanagementview-r30411b02b487be38-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView" data-api-in-loop="1">
                          <span className="text-sm font-medium line-clamp-1 max-w-[300px]" data-api-unique-id="contactinquirymanagementview-rdf0aa995b48e7a8e-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView" data-api-in-loop="1">
                            {item.inquiry_subject}
                          </span>
                        </TableCell>
                        <TableCell data-api-unique-id="contactinquirymanagementview-rda7571ffd0df007f-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView" data-api-in-loop="1">
                          <div className="flex flex-col text-xs" data-api-unique-id="contactinquirymanagementview-r2572e7a2bbc381a1-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView" data-api-in-loop="1">
                            <span className="text-foreground flex items-center gap-1.5 font-medium" data-api-unique-id="contactinquirymanagementview-r24324f1d79f8dbd4-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView" data-api-in-loop="1">
                              <Calendar className="w-3 h-3 text-muted-foreground" data-api-unique-id="contactinquirymanagementview-r9c2f6771dfb26b5f-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView" data-api-in-loop="1" />
                              {handlers.formatDate(item.inquiry_createdAt)}
                            </span>
                            <span className="text-muted-foreground ml-[18px]" data-api-unique-id="contactinquirymanagementview-r0015bf5f0c5935ca-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView" data-api-in-loop="1">
                              {handlers.formatTime(item.inquiry_createdAt)}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className="px-6 text-right" data-api-unique-id="contactinquirymanagementview-rf19f1846d97aed61-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView" data-api-in-loop="1">
                          <div className="flex items-center justify-end gap-1" data-api-unique-id="contactinquirymanagementview-rbd8ca2faf534ea6f-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView" data-api-in-loop="1">
                            <Button onClick={() => handlers.handleViewDetail(item.inquiry_id)} variant="ghost" size="sm" className="h-8 text-xs font-header hover:bg-primary hover:text-primary-foreground" data-api-unique-id="contactinquirymanagementview-r8dbafdcc4597af8d-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView" data-api-in-loop="1">
                              View
                            </Button>
                            <DropdownMenu data-api-unique-id="contactinquirymanagementview-r3c4d0436ce652094-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView" data-api-in-loop="1">
                              <DropdownMenuTrigger asChild data-api-unique-id="contactinquirymanagementview-r8f7afddec2259974-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView" data-api-in-loop="1">
                                <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-secondary" data-api-unique-id="contactinquirymanagementview-raf7ce848eb214525-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView" data-api-in-loop="1">
                                  <MoreVertical className="w-4 h-4" data-api-unique-id="contactinquirymanagementview-r625a44795994ee63-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView" data-api-in-loop="1" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end" className="bg-popover border-border min-w-[160px]" data-api-unique-id="contactinquirymanagementview-rc22bc9781e7823e4-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView" data-api-in-loop="1">
                                <DropdownMenuItem className="text-xs py-2 cursor-pointer focus:bg-primary focus:text-primary-foreground" onClick={() => handlers.handleToggleStatus(item.inquiry_id, item.inquiry_status)} data-api-unique-id="contactinquirymanagementview-r07641e849fc133df-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView" data-api-in-loop="1">
                                  Mark as {item.inquiry_status === 'UNREAD' ? 'Read' : 'Unread'}
                                </DropdownMenuItem>
                                <Separator className="my-1 bg-border" data-api-unique-id="contactinquirymanagementview-r181eba5df4ff2661-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView" data-api-in-loop="1" />
                                <DropdownMenuItem className="text-xs py-2 cursor-pointer text-destructive focus:bg-destructive focus:text-destructive-foreground" onClick={() => handlers.handleDelete(item.inquiry_id)} data-api-unique-id="contactinquirymanagementview-rc533c181375ef27b-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView" data-api-in-loop="1">
                                  Delete Inquiry
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>
                        </TableCell>
                      </TableRow>)}
                </TableBody>
              </Table>
            </div>
            
            {/* Pagination Footer */}
            <div className="flex items-center justify-between px-8 py-4 bg-secondary/30 border-t border-border" data-api-unique-id="contactinquirymanagementview-r017c7022195a439b-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
              <div className="text-[11px] text-muted-foreground uppercase tracking-widest font-header" data-api-unique-id="contactinquirymanagementview-re0a1b60debe4beab-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
                Showing {Math.min((state.page - 1) * state.pageSize + 1, state.total)} - {Math.min(state.page * state.pageSize, state.total)} of {state.total}
              </div>
              <div className="flex items-center gap-2" data-api-unique-id="contactinquirymanagementview-ra4827d76bea01b2c-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
                <Button onClick={handlers.goToPrevPage} disabled={state.page <= 1 || state.listLoading} variant="outline" size="sm" className="h-8 border-border hover:bg-accent text-xs px-3" data-api-unique-id="contactinquirymanagementview-recad34dae20ddccc-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
                  <ChevronLeft className="w-4 h-4 mr-1" data-api-unique-id="contactinquirymanagementview-r00b3892b429167f5-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView" />
                  Prev
                </Button>
                <div className="text-xs font-medium px-4 h-8 flex items-center bg-secondary border border-border rounded-md" data-api-unique-id="contactinquirymanagementview-rb8d53ee63239d51f-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
                  {state.page} / {state.totalPages}
                </div>
                <Button onClick={handlers.goToNextPage} disabled={state.page >= state.totalPages || state.listLoading} variant="outline" size="sm" className="h-8 border-border hover:bg-accent text-xs px-3" data-api-unique-id="contactinquirymanagementview-r313e0ffa53d81b92-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
                  Next
                  <ChevronRight className="w-4 h-4 ml-1" data-api-unique-id="contactinquirymanagementview-rac6dd787bb84a416-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView" />
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* 4. Detail View Section (Slide-over Drawer) */}
      <Sheet open={state.isDrawerOpen} onOpenChange={open => !open && handlers.handleCloseDrawer()} data-api-unique-id="contactinquirymanagementview-rde62e6e9e25306d6-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
        <SheetContent className="sm:max-w-xl bg-card border-l border-border p-0 flex flex-col h-full shadow-md" data-api-unique-id="contactinquirymanagementview-r51d56c9ff0f4c3c7-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
          <SheetHeader className="p-6 border-b border-border bg-secondary/50" data-api-unique-id="contactinquirymanagementview-rdea625d94665b1f4-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
            <div className="flex items-center justify-between mb-2" data-api-unique-id="contactinquirymanagementview-ra236bf198b682590-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
              <SheetTitle className="text-lg font-display font-semibold text-foreground" data-api-unique-id="contactinquirymanagementview-rf8288a075d6399ca-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">Inquiry Details</SheetTitle>
              {state.detailData && <Badge className={`rounded-full px-3 py-1 border ${state.detailData.inquiry_status === 'UNREAD' ? 'bg-primary text-primary-foreground border-transparent' : 'bg-muted border-border text-muted-foreground'}`} data-api-unique-id="contactinquirymanagementview-r1495c9a7f4f3484f-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
                  {state.STATUS_LABELS[state.detailData.inquiry_status]}
                </Badge>}
            </div>
            <p className="text-xs text-muted-foreground font-body" data-api-unique-id="contactinquirymanagementview-rad8a494538aea563-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">Reference ID: <span className="font-mono" data-api-unique-id="contactinquirymanagementview-ra7075b7c3a477ce2-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">{state.detailData?.inquiry_id}</span></p>
          </SheetHeader>

          <ScrollArea className="flex-1" data-api-unique-id="contactinquirymanagementview-rbe5fcb86e48087e9-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
            {state.detailLoading || !state.detailData ? <div className="p-12 text-center text-muted-foreground animate-pulse" data-api-unique-id="contactinquirymanagementview-rbda4954fb42e086c-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
                <RefreshCcw className="w-10 h-10 animate-spin mx-auto mb-4 opacity-20" data-api-unique-id="contactinquirymanagementview-r321fa0feeccac2cb-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView" />
                <p data-api-unique-id="contactinquirymanagementview-r00c2bbe13afddba3-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">Retrieving secure details...</p>
              </div> : <div className="p-6 space-y-8" data-api-unique-id="contactinquirymanagementview-r0dd891a05d1dc2d3-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
                {/* Sender Profile Block */}
                <div className="space-y-4" data-api-unique-id="contactinquirymanagementview-r6ce21883dae3d5c6-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
                  <h3 className="text-[11px] uppercase tracking-[0.2em] font-header font-bold text-primary" data-api-unique-id="contactinquirymanagementview-re7d909a98cadea64-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">Sender Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-secondary p-4 rounded-lg border border-border" data-api-unique-id="contactinquirymanagementview-r6b6e6b130cf7bf63-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
                    <div className="space-y-1" data-api-unique-id="contactinquirymanagementview-rbe83a2c04cf0cb6d-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
                      <label className="text-[10px] text-muted-foreground uppercase flex items-center gap-1.5" data-api-unique-id="contactinquirymanagementview-r56356de83de98f77-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
                        <User className="w-3 h-3" data-api-unique-id="contactinquirymanagementview-r17fea2b6920cc78e-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView" /> Full Name
                      </label>
                      <p className="text-sm font-semibold" data-api-unique-id="contactinquirymanagementview-r968baf6b4df73b9c-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">{state.detailData.inquiry_name}</p>
                    </div>
                    <div className="space-y-1" data-api-unique-id="contactinquirymanagementview-r79489c4f831635ed-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
                      <label className="text-[10px] text-muted-foreground uppercase flex items-center gap-1.5" data-api-unique-id="contactinquirymanagementview-r3408735b38bc81be-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
                        <Mail className="w-3 h-3" data-api-unique-id="contactinquirymanagementview-r820e0dafb05730c4-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView" /> Email Address
                      </label>
                      <div className="flex items-center gap-2" data-api-unique-id="contactinquirymanagementview-r25b8c180bc4be5eb-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
                        <p className="text-sm font-semibold truncate" data-api-unique-id="contactinquirymanagementview-rff3dc314146dbfe4-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">{state.detailData.inquiry_email}</p>
                        <Button variant="ghost" size="icon" className="h-6 w-6 hover:bg-accent text-primary" onClick={() => {
                      navigator.clipboard.writeText(state.detailData!.inquiry_email);
                      toast.success('Email address copied');
                    }} data-api-unique-id="contactinquirymanagementview-r66c453e33f276ef5-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
                          <Copy className="w-3 h-3" data-api-unique-id="contactinquirymanagementview-r2409b92947312517-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView" />
                        </Button>
                      </div>
                    </div>
                    <div className="space-y-1" data-api-unique-id="contactinquirymanagementview-r62366c78b535189b-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
                      <label className="text-[10px] text-muted-foreground uppercase flex items-center gap-1.5" data-api-unique-id="contactinquirymanagementview-r2f3805c1fb6c98b4-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
                        <Phone className="w-3 h-3" data-api-unique-id="contactinquirymanagementview-r7c76b7a353c09697-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView" /> Phone Number
                      </label>
                      <div className="flex items-center gap-2" data-api-unique-id="contactinquirymanagementview-re16015a7f5ebf2c1-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
                        <p className="text-sm font-semibold" data-api-unique-id="contactinquirymanagementview-rd61076284c45700e-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">{state.detailData.inquiry_phone || 'Not provided'}</p>
                        {state.detailData.inquiry_phone && <Button variant="ghost" size="icon" className="h-6 w-6 hover:bg-accent text-primary" onClick={() => {
                      navigator.clipboard.writeText(state.detailData!.inquiry_phone!);
                      toast.success('Phone number copied');
                    }} data-api-unique-id="contactinquirymanagementview-re3048e431b1d7db1-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
                            <Copy className="w-3 h-3" data-api-unique-id="contactinquirymanagementview-re698348a21aa0278-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView" />
                          </Button>}
                      </div>
                    </div>
                    <div className="space-y-1" data-api-unique-id="contactinquirymanagementview-r9aa9fdca78e5c8e5-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
                      <label className="text-[10px] text-muted-foreground uppercase flex items-center gap-1.5" data-api-unique-id="contactinquirymanagementview-r2bba35cccffcd53e-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
                        <Clock className="w-3 h-3" data-api-unique-id="contactinquirymanagementview-r76877d0ebaccf3dc-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView" /> Received On
                      </label>
                      <p className="text-sm font-semibold" data-api-unique-id="contactinquirymanagementview-re29f39bccb2466a1-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
                        {handlers.formatDate(state.detailData.inquiry_createdAt)} {handlers.formatTime(state.detailData.inquiry_createdAt)}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Message Content Block */}
                <div className="space-y-4" data-api-unique-id="contactinquirymanagementview-r1e0d57a7fc2203ff-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
                  <h3 className="text-[11px] uppercase tracking-[0.2em] font-header font-bold text-primary" data-api-unique-id="contactinquirymanagementview-r367944ccce8d5f12-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">Message Content</h3>
                  <div className="p-6 bg-card border border-border rounded-lg space-y-4 shadow-xs" data-api-unique-id="contactinquirymanagementview-rb9e6893d092c6a77-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
                    <h4 className="text-base font-display font-semibold text-foreground leading-snug" data-api-unique-id="contactinquirymanagementview-rd4419d3aa17387e4-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
                      {state.detailData.inquiry_subject}
                    </h4>
                    <Separator className="bg-border" data-api-unique-id="contactinquirymanagementview-r8f7c2cc0ce03341d-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView" />
                    <div className="text-sm text-foreground/90 leading-relaxed whitespace-pre-wrap font-body bg-secondary/30 p-4 rounded border border-border/50" data-api-unique-id="contactinquirymanagementview-r8c73ae53526af29f-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
                      {state.detailData.inquiry_message}
                    </div>
                  </div>
                </div>

                {/* Communication Action Block */}
                <div className="space-y-4" data-api-unique-id="contactinquirymanagementview-racfae1af4026f354-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
                  <Button variant="default" className="w-full h-12 bg-primary text-primary-foreground font-header font-semibold shadow-md hover:translate-y-[-1px] transition-transform active:translate-y-[0px]" onClick={() => window.location.href = `mailto:${state.detailData!.inquiry_email}?subject=RE: ${state.detailData!.inquiry_subject}`} data-api-unique-id="contactinquirymanagementview-r3c96ab9bff6c19ab-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
                    <ExternalLink className="w-4 h-4 mr-2" data-api-unique-id="contactinquirymanagementview-r82a1118c6dfcadb7-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView" />
                    Reply via Email
                  </Button>
                </div>
              </div>}
          </ScrollArea>

          <SheetFooter className="p-6 border-t border-border bg-secondary/50 flex flex-row items-center justify-between gap-4 sm:flex-row sm:justify-between sm:space-x-0" data-api-unique-id="contactinquirymanagementview-ra7800a1058fd1d76-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
            {state.detailData && <>
                <Button variant="outline" className="flex-1 h-10 border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground font-header text-xs transition-colors" onClick={() => handlers.handleDelete(state.detailData!.inquiry_id)} data-api-unique-id="contactinquirymanagementview-r3b64026ecdbccb13-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
                  <Trash2 className="w-4 h-4 mr-2" data-api-unique-id="contactinquirymanagementview-r18ac387b2507134c-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView" />
                  Delete Inquiry
                </Button>
                <Button variant="default" className="flex-1 h-10 bg-accent text-accent-foreground border border-border hover:bg-primary hover:text-primary-foreground font-header text-xs transition-colors" onClick={() => handlers.handleToggleStatus(state.detailData!.inquiry_id, state.detailData!.inquiry_status)} data-api-unique-id="contactinquirymanagementview-r7dfcf4355f00c98a-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView">
                  <CheckCircle2 className="w-4 h-4 mr-2" data-api-unique-id="contactinquirymanagementview-rbe5ebb11164c13f5-s3221514837" data-api-unique-page-name="src/backend/components/ContactInquiryManagementView" />
                  Mark as {state.detailData.inquiry_status === 'UNREAD' ? 'Read' : 'Unread'}
                </Button>
              </>}
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </div>;
};