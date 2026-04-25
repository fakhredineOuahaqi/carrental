'use client'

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
import { 
  Mail, 
  Phone, 
  Calendar, 
  MoreVertical, 
  RefreshCcw, 
  Download, 
  Trash2, 
  ExternalLink, 
  User, 
  Clock,
  ChevronLeft,
  ChevronRight,
  MessageSquare,
  Copy,
  CheckCircle2,
  MailQuestion
} from "lucide-react";
import { toast } from "sonner";

interface Props {
  state: ContactInquiryManagementState;
  handlers: ContactInquiryManagementHandlers;
}

export const ContactInquiryManagementView = ({ state, handlers }: Props) => {
  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      {/* 1. Page Header Section */}
      <section className="w-full border-b border-border bg-card/50" data-controller-name="Page Header & Metrics">
        <div className="container mx-auto px-8 py-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-1">
              <h1 className="text-3xl font-display font-semibold tracking-tight text-foreground">
                Contact Inquiries
              </h1>
              <p className="text-muted-foreground font-header text-sm">
                Review and manage customer messages and support requests with precision.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full lg:w-auto">
              <Card className="min-w-[160px] border-border shadow-xs bg-secondary">
                <CardHeader className="p-4 pb-1">
                  <CardTitle className="text-[10px] uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                    <MessageSquare className="w-3 h-3 text-primary" />
                    Total Inquiries
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-4 pt-0">
                  <div className="text-2xl font-display font-semibold text-foreground">
                    {state.metricsLoading ? <span className="animate-pulse">...</span> : state.metrics.total}
                  </div>
                </CardContent>
              </Card>

              <Card className="min-w-[160px] border-border shadow-xs bg-secondary">
                <CardHeader className="p-4 pb-1">
                  <CardTitle className="text-[10px] uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                    <MailQuestion className="w-3 h-3 text-destructive" />
                    Unread
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-4 pt-0">
                  <div className="text-2xl font-display font-semibold text-foreground">
                    {state.metricsLoading ? <span className="animate-pulse">...</span> : state.metrics.unread}
                  </div>
                </CardContent>
              </Card>

              <Card className="min-w-[160px] border-border shadow-xs bg-secondary">
                <CardHeader className="p-4 pb-1">
                  <CardTitle className="text-[10px] uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                    <CheckCircle2 className="w-3 h-3 text-primary" />
                    Read
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-4 pt-0">
                  <div className="text-2xl font-display font-semibold text-foreground">
                    {state.metricsLoading ? <span className="animate-pulse">...</span> : state.metrics.read}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Control Panel & Toolbar Area */}
      <section className="w-full bg-background" data-controller-name="Management Toolbar">
        <div className="container mx-auto px-8 py-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex-shrink-0">
              <Tabs value={state.activeTab} onValueChange={handlers.handleTabChange} className="w-full">
                <TabsList className="bg-secondary border border-border p-1">
                  <TabsTrigger 
                    value="ALL" 
                    className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-xs px-4"
                  >
                    {state.FILTER_LABELS['ALL']}
                  </TabsTrigger>
                  <TabsTrigger 
                    value="UNREAD" 
                    className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-xs px-4"
                  >
                    {state.FILTER_LABELS['UNREAD']}
                  </TabsTrigger>
                  <TabsTrigger 
                    value="READ" 
                    className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-xs px-4"
                  >
                    {state.FILTER_LABELS['READ']}
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            </div>

            <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
              <Input 
                className="h-10 px-4 flex-1 md:w-[320px] bg-secondary border-border focus-visible:ring-primary"
                placeholder="Search by Name, Email, or Subject..." 
                value={state.inputValue}
                onChange={handlers.handleSearchChange}
                onCompositionStart={handlers.handleCompositionStart}
                onCompositionEnd={handlers.handleCompositionEnd}
              />
              <div className="flex items-center gap-2 ml-auto">
                <Button 
                  onClick={handlers.handleRefresh} 
                  variant="secondary" 
                  size="icon" 
                  className="h-10 w-10 border border-border hover:bg-accent hover:text-accent-foreground"
                >
                  <RefreshCcw className="w-4 h-4" />
                </Button>
                <Button 
                  onClick={handlers.handleExport} 
                  variant="outline" 
                  className="h-10 border-border font-header text-xs px-4 gap-2"
                >
                  <Download className="w-4 h-4" />
                  Export
                </Button>
                <Button 
                  onClick={handlers.handleBulkDelete} 
                  disabled={state.selectedIds.length === 0} 
                  variant="destructive"
                  className="h-10 font-header text-xs px-4 gap-2 bg-destructive text-destructive-foreground"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete ({state.selectedIds.length})
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Data Management Section */}
      <section className="w-full pb-12" data-controller-name="Inquiry Data Grid">
        <div className="container mx-auto px-8">
          <Card className="border-border bg-card shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader className="bg-secondary/50">
                  <TableRow className="border-border hover:bg-transparent">
                    <TableHead className="w-[50px] px-6">
                      <Checkbox 
                        checked={state.list.length > 0 && state.selectedIds.length === state.list.length}
                        onCheckedChange={handlers.handleSelectAll}
                        className="border-muted-foreground data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                      />
                    </TableHead>
                    <TableHead className="w-[120px] font-header text-[11px] uppercase tracking-wider text-muted-foreground">Status</TableHead>
                    <TableHead className="font-header text-[11px] uppercase tracking-wider text-muted-foreground">Sender</TableHead>
                    <TableHead className="font-header text-[11px] uppercase tracking-wider text-muted-foreground">Subject</TableHead>
                    <TableHead className="font-header text-[11px] uppercase tracking-wider text-muted-foreground">Date Received</TableHead>
                    <TableHead className="w-[100px] text-right px-6 font-header text-[11px] uppercase tracking-wider text-muted-foreground">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {state.listLoading ? (
                    Array.from({ length: 5 }).map((_, i) => (
                      <TableRow key={i} className="border-border">
                        <TableCell colSpan={6} className="h-16 text-center text-muted-foreground animate-pulse">
                          Loading secure data...
                        </TableCell>
                      </TableRow>
                    ))
                  ) : state.list.length === 0 ? (
                    <TableRow className="border-border hover:bg-transparent">
                      <TableCell colSpan={6} className="h-32 text-center text-muted-foreground">
                        <div className="flex flex-col items-center gap-2 opacity-50">
                          <MessageSquare className="w-8 h-8" />
                          <p className="font-header">No inquiries found in this view.</p>
                        </div>
                      </TableCell>
                    </TableRow>
                  ) : (
                    state.list.map((item) => (
                      <TableRow key={item.inquiry_id} className="border-border hover:bg-accent/30 transition-colors group">
                        <TableCell className="px-6">
                          <Checkbox 
                            checked={state.selectedIds.includes(item.inquiry_id)}
                            onCheckedChange={(checked) => handlers.handleRowSelect(item.inquiry_id, checked as boolean)}
                            className="border-muted-foreground data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                          />
                        </TableCell>
                        <TableCell>
                          <Badge 
                            variant="outline"
                            className={`rounded-sm text-[10px] font-semibold px-2 py-0.5 border ${
                              item.inquiry_status === 'UNREAD' 
                                ? 'bg-primary/10 border-primary/20 text-primary' 
                                : 'bg-muted border-border text-muted-foreground'
                            }`}
                          >
                            {state.STATUS_LABELS[item.inquiry_status]}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex flex-col py-1">
                            <span className="font-semibold text-sm text-foreground group-hover:text-primary transition-colors">
                              {item.inquiry_name}
                            </span>
                            <span className="text-[11px] text-muted-foreground flex items-center gap-1">
                              <Mail className="w-3 h-3" />
                              {item.inquiry_email}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <span className="text-sm font-medium line-clamp-1 max-w-[300px]">
                            {item.inquiry_subject}
                          </span>
                        </TableCell>
                        <TableCell>
                          <div className="flex flex-col text-xs">
                            <span className="text-foreground flex items-center gap-1.5 font-medium">
                              <Calendar className="w-3 h-3 text-muted-foreground" />
                              {handlers.formatDate(item.inquiry_createdAt)}
                            </span>
                            <span className="text-muted-foreground ml-[18px]">
                              {handlers.formatTime(item.inquiry_createdAt)}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className="px-6 text-right">
                          <div className="flex items-center justify-end gap-1">
                            <Button 
                              onClick={() => handlers.handleViewDetail(item.inquiry_id)} 
                              variant="ghost" 
                              size="sm"
                              className="h-8 text-xs font-header hover:bg-primary hover:text-primary-foreground"
                            >
                              View
                            </Button>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-secondary">
                                  <MoreVertical className="w-4 h-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end" className="bg-popover border-border min-w-[160px]">
                                <DropdownMenuItem 
                                  className="text-xs py-2 cursor-pointer focus:bg-primary focus:text-primary-foreground"
                                  onClick={() => handlers.handleToggleStatus(item.inquiry_id, item.inquiry_status)}
                                >
                                  Mark as {item.inquiry_status === 'UNREAD' ? 'Read' : 'Unread'}
                                </DropdownMenuItem>
                                <Separator className="my-1 bg-border" />
                                <DropdownMenuItem 
                                  className="text-xs py-2 cursor-pointer text-destructive focus:bg-destructive focus:text-destructive-foreground"
                                  onClick={() => handlers.handleDelete(item.inquiry_id)}
                                >
                                  Delete Inquiry
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
            
            {/* Pagination Footer */}
            <div className="flex items-center justify-between px-8 py-4 bg-secondary/30 border-t border-border">
              <div className="text-[11px] text-muted-foreground uppercase tracking-widest font-header">
                Showing {Math.min((state.page - 1) * state.pageSize + 1, state.total)} - {Math.min(state.page * state.pageSize, state.total)} of {state.total}
              </div>
              <div className="flex items-center gap-2">
                <Button 
                  onClick={handlers.goToPrevPage} 
                  disabled={state.page <= 1 || state.listLoading}
                  variant="outline"
                  size="sm"
                  className="h-8 border-border hover:bg-accent text-xs px-3"
                >
                  <ChevronLeft className="w-4 h-4 mr-1" />
                  Prev
                </Button>
                <div className="text-xs font-medium px-4 h-8 flex items-center bg-secondary border border-border rounded-md">
                  {state.page} / {state.totalPages}
                </div>
                <Button 
                  onClick={handlers.goToNextPage} 
                  disabled={state.page >= state.totalPages || state.listLoading}
                  variant="outline"
                  size="sm"
                  className="h-8 border-border hover:bg-accent text-xs px-3"
                >
                  Next
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* 4. Detail View Section (Slide-over Drawer) */}
      <Sheet open={state.isDrawerOpen} onOpenChange={(open) => !open && handlers.handleCloseDrawer()}>
        <SheetContent className="sm:max-w-xl bg-card border-l border-border p-0 flex flex-col h-full shadow-md">
          <SheetHeader className="p-6 border-b border-border bg-secondary/50">
            <div className="flex items-center justify-between mb-2">
              <SheetTitle className="text-lg font-display font-semibold text-foreground">Inquiry Details</SheetTitle>
              {state.detailData && (
                <Badge 
                  className={`rounded-full px-3 py-1 border ${
                    state.detailData.inquiry_status === 'UNREAD' 
                      ? 'bg-primary text-primary-foreground border-transparent' 
                      : 'bg-muted border-border text-muted-foreground'
                  }`}
                >
                  {state.STATUS_LABELS[state.detailData.inquiry_status]}
                </Badge>
              )}
            </div>
            <p className="text-xs text-muted-foreground font-body">Reference ID: <span className="font-mono">{state.detailData?.inquiry_id}</span></p>
          </SheetHeader>

          <ScrollArea className="flex-1">
            {state.detailLoading || !state.detailData ? (
              <div className="p-12 text-center text-muted-foreground animate-pulse">
                <RefreshCcw className="w-10 h-10 animate-spin mx-auto mb-4 opacity-20" />
                <p>Retrieving secure details...</p>
              </div>
            ) : (
              <div className="p-6 space-y-8">
                {/* Sender Profile Block */}
                <div className="space-y-4">
                  <h3 className="text-[11px] uppercase tracking-[0.2em] font-header font-bold text-primary">Sender Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-secondary p-4 rounded-lg border border-border">
                    <div className="space-y-1">
                      <label className="text-[10px] text-muted-foreground uppercase flex items-center gap-1.5">
                        <User className="w-3 h-3" /> Full Name
                      </label>
                      <p className="text-sm font-semibold">{state.detailData.inquiry_name}</p>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] text-muted-foreground uppercase flex items-center gap-1.5">
                        <Mail className="w-3 h-3" /> Email Address
                      </label>
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-semibold truncate">{state.detailData.inquiry_email}</p>
                        <Button variant="ghost" size="icon" className="h-6 w-6 hover:bg-accent text-primary" onClick={() => {
                          navigator.clipboard.writeText(state.detailData!.inquiry_email);
                          toast.success('Email address copied');
                        }}>
                          <Copy className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] text-muted-foreground uppercase flex items-center gap-1.5">
                        <Phone className="w-3 h-3" /> Phone Number
                      </label>
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-semibold">{state.detailData.inquiry_phone || 'Not provided'}</p>
                        {state.detailData.inquiry_phone && (
                          <Button variant="ghost" size="icon" className="h-6 w-6 hover:bg-accent text-primary" onClick={() => {
                            navigator.clipboard.writeText(state.detailData!.inquiry_phone!);
                            toast.success('Phone number copied');
                          }}>
                            <Copy className="w-3 h-3" />
                          </Button>
                        )}
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] text-muted-foreground uppercase flex items-center gap-1.5">
                        <Clock className="w-3 h-3" /> Received On
                      </label>
                      <p className="text-sm font-semibold">
                        {handlers.formatDate(state.detailData.inquiry_createdAt)} {handlers.formatTime(state.detailData.inquiry_createdAt)}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Message Content Block */}
                <div className="space-y-4">
                  <h3 className="text-[11px] uppercase tracking-[0.2em] font-header font-bold text-primary">Message Content</h3>
                  <div className="p-6 bg-card border border-border rounded-lg space-y-4 shadow-xs">
                    <h4 className="text-base font-display font-semibold text-foreground leading-snug">
                      {state.detailData.inquiry_subject}
                    </h4>
                    <Separator className="bg-border" />
                    <div className="text-sm text-foreground/90 leading-relaxed whitespace-pre-wrap font-body bg-secondary/30 p-4 rounded border border-border/50">
                      {state.detailData.inquiry_message}
                    </div>
                  </div>
                </div>

                {/* Communication Action Block */}
                <div className="space-y-4">
                  <Button 
                    variant="default" 
                    className="w-full h-12 bg-primary text-primary-foreground font-header font-semibold shadow-md hover:translate-y-[-1px] transition-transform active:translate-y-[0px]"
                    onClick={() => window.location.href = `mailto:${state.detailData!.inquiry_email}?subject=RE: ${state.detailData!.inquiry_subject}`}
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Reply via Email
                  </Button>
                </div>
              </div>
            )}
          </ScrollArea>

          <SheetFooter className="p-6 border-t border-border bg-secondary/50 flex flex-row items-center justify-between gap-4 sm:flex-row sm:justify-between sm:space-x-0">
            {state.detailData && (
              <>
                <Button 
                  variant="outline" 
                  className="flex-1 h-10 border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground font-header text-xs transition-colors"
                  onClick={() => handlers.handleDelete(state.detailData!.inquiry_id)}
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Delete Inquiry
                </Button>
                <Button 
                  variant="default"
                  className="flex-1 h-10 bg-accent text-accent-foreground border border-border hover:bg-primary hover:text-primary-foreground font-header text-xs transition-colors"
                  onClick={() => handlers.handleToggleStatus(state.detailData!.inquiry_id, state.detailData!.inquiry_status)}
                >
                  <CheckCircle2 className="w-4 h-4 mr-2" />
                  Mark as {state.detailData.inquiry_status === 'UNREAD' ? 'Read' : 'Unread'}
                </Button>
              </>
            )}
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </div>
  );
}
