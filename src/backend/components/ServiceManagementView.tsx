'use client';

import React from 'react';
import { Plus, Search, Copy, Trash2, ChevronUp, ChevronDown, ArrowLeft, ArrowRight, Image as ImageIcon, Settings2, Layers, Sparkles, ChevronRight } from 'lucide-react';
import type { ServiceStatus } from '@/backend/actions/ServiceManagement';
import { ServiceManagementState, ServiceManagementHandlers, STATUS_LABELS } from '@/backend/hooks/useServiceManagement';

// UI Components
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import EditableImg from '@/@base/EditableImg';
interface Props {
  state: ServiceManagementState;
  handlers: ServiceManagementHandlers;
}
export const ServiceManagementView = ({
  state,
  handlers
}: Props) => {
  return <div className="min-h-screen bg-background font-body text-foreground" data-api-unique-id="servicemanagementview-r126b56c8c837f0f7-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
      {/* 1. Header Section */}
      <section className="w-full border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-30" data-controller-name="Header Section" data-api-unique-id="servicemanagementview-r1670570dad4c00b9-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
        <div className="container mx-auto px-8 py-4" data-api-unique-id="servicemanagementview-rb0bf18e6de3bb645-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
          <div className="flex flex-col gap-2 mb-4" data-api-unique-id="servicemanagementview-r3d895e3fdca0a3f9-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
            <nav className="flex items-center gap-2 text-xs text-muted-foreground uppercase tracking-widest font-display" data-api-unique-id="servicemanagementview-r46fab24a7afdd874-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
              <span data-api-unique-id="servicemanagementview-r788905d72a31de86-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">Admin</span>
              <ChevronRight className="w-3 h-3" data-api-unique-id="servicemanagementview-rf0275c4fab8ad832-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView" />
              <span data-api-unique-id="servicemanagementview-refe22f98f495312f-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">Service Operations</span>
              <ChevronRight className="w-3 h-3" data-api-unique-id="servicemanagementview-r866104b98cfc27a7-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView" />
              <span className="text-primary font-semibold" data-api-unique-id="servicemanagementview-r312fd87be5fa9730-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">Service Management</span>
            </nav>
          </div>
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4" data-api-unique-id="servicemanagementview-rdd930394029c45cb-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
            <div className="space-y-1" data-api-unique-id="servicemanagementview-rc2a26f7dd9c2681b-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
              <h1 className="text-3xl font-display font-semibold tracking-tight text-foreground" data-api-unique-id="servicemanagementview-red6c5907dde4cbae-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">Service Management</h1>
              <p className="text-sm text-muted-foreground" data-api-unique-id="servicemanagementview-rcf8ec06394713ebe-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">Configure, catalog, and manage your luxury service offerings.</p>
            </div>
            <Button onClick={handlers.navigateToCreate} className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-xs font-semibold px-6 h-11" data-api-unique-id="servicemanagementview-r9fb9a674776bdedd-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
              <Plus className="w-4 h-4 mr-2" data-api-unique-id="servicemanagementview-r683513eb99ececa1-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView" />
              Add New Service
            </Button>
          </div>
        </div>
      </section>

      {/* 2. Main Content Split Pane */}
      <section className="w-full" data-controller-name="Service Management Workspace" data-api-unique-id="servicemanagementview-rd77e292a9e85d8e0-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
        <div className="container mx-auto px-8 py-8" data-api-unique-id="servicemanagementview-ra7bffa149905da08-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" data-api-unique-id="servicemanagementview-r02b6b92b648a199e-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
            
            {/* Left Pane: Service Directory */}
            <div className="lg:col-span-5 flex flex-col gap-6" data-api-unique-id="servicemanagementview-r13a0dcbfa709ac8b-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
              <Card className="border-border bg-card shadow-sm overflow-hidden flex flex-col h-full" data-api-unique-id="servicemanagementview-rdc9791b18778c643-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
                <CardHeader className="pb-4 border-b border-border" data-api-unique-id="servicemanagementview-r64033a83787b2d45-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
                  <CardTitle className="text-lg font-header font-bold flex items-center gap-2" data-api-unique-id="servicemanagementview-r23c1600e25f9e79b-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
                    <Layers className="w-5 h-5 text-primary" data-api-unique-id="servicemanagementview-re83b9cede4910c24-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView" />
                    Service Directory
                  </CardTitle>
                </CardHeader>
                
                <div className="p-4 bg-muted/30 flex flex-col gap-3" data-api-unique-id="servicemanagementview-rd1caed8ed1530f15-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
                  <div className="flex gap-2 flex-wrap lg:flex-nowrap" data-api-unique-id="servicemanagementview-r31986b61f22d959a-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
                    <div className="relative flex-1 min-w-[200px]" data-api-unique-id="servicemanagementview-rcd430d693499e041-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" data-api-unique-id="servicemanagementview-rde63fae5e6f52e2a-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView" />
                      <Input placeholder="Search services..." className="pl-10 h-10 bg-input border-border focus:ring-primary" value={state.searchKeyword} onChange={e => handlers.setSearchKeyword(e.target.value)} onKeyDown={e => e.key === 'Enter' && handlers.handleSearchSubmit()} data-api-unique-id="servicemanagementview-r3eb8590d4e8a3ace-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView" />
                    </div>
                    <Select value={state.routeStatus || "ALL"} onValueChange={handlers.handleFilterChange} data-api-unique-id="servicemanagementview-r2b6abaea572be1b5-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
                      <SelectTrigger className="w-[140px] h-10 bg-input border-border" data-api-unique-id="servicemanagementview-r94c7f0b358f5042e-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
                        <SelectValue placeholder="Status" data-api-unique-id="servicemanagementview-rdc382c2feeaf7334-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView" />
                      </SelectTrigger>
                      <SelectContent className="rounded-none" data-api-unique-id="servicemanagementview-rf29a930e55850241-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
                        <SelectItem className="rounded-none" value="ALL" data-api-unique-id="servicemanagementview-r581111c907c4fa7e-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">All Status</SelectItem>
                        <SelectItem className="rounded-none" value="ACTIVE" data-api-unique-id="servicemanagementview-rbb68ec0f331bab8e-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">{STATUS_LABELS.ACTIVE}</SelectItem>
                        <SelectItem className="rounded-none" value="INACTIVE" data-api-unique-id="servicemanagementview-r5a32b945724163c7-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">{STATUS_LABELS.INACTIVE}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button variant="secondary" className="w-full h-10 bg-secondary text-secondary-foreground hover:bg-secondary/80" onClick={handlers.handleSearchSubmit} data-api-unique-id="servicemanagementview-r55700901f3bd2a90-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
                    Apply Filters
                  </Button>
                </div>

                <div className="relative overflow-x-auto min-h-[400px]" data-api-unique-id="servicemanagementview-r4e823a2413c83615-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
                  <Table data-api-unique-id="servicemanagementview-rb85e4d71a31babad-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
                    <TableHeader className="bg-muted/50" data-api-unique-id="servicemanagementview-r739343e9dff278b3-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
                      <TableRow className="hover:bg-transparent border-b border-border" data-api-unique-id="servicemanagementview-rdb4e0a45e82ff64c-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
                        <TableHead className="w-[200px] text-xs font-bold uppercase tracking-wider text-muted-foreground" data-api-unique-id="servicemanagementview-rcc0ff27cf958b8ce-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">Service Identity</TableHead>
                        <TableHead className="text-xs font-bold uppercase tracking-wider text-muted-foreground" data-api-unique-id="servicemanagementview-r3b834ef912f4e960-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">Order</TableHead>
                        <TableHead className="text-xs font-bold uppercase tracking-wider text-muted-foreground" data-api-unique-id="servicemanagementview-ra7c93fe0266898b2-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">Status</TableHead>
                        <TableHead className="text-right text-xs font-bold uppercase tracking-wider text-muted-foreground" data-api-unique-id="servicemanagementview-r0c1e9e6e0731cc91-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody data-api-unique-id="servicemanagementview-r6fcfff3bde1d2091-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
                      {state.isListLoading && state.services.length === 0 ? <TableRow data-api-unique-id="servicemanagementview-rada58263621f245f-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
                          <TableCell colSpan={4} className="h-40 text-center text-muted-foreground animate-pulse" data-api-unique-id="servicemanagementview-r75c5a1df87c0a992-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
                            Loading directory data...
                          </TableCell>
                        </TableRow> : state.services.length === 0 ? <TableRow data-api-unique-id="servicemanagementview-r1314a0c67238fcec-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
                          <TableCell colSpan={4} className="h-40 text-center text-muted-foreground" data-api-unique-id="servicemanagementview-r02a181c58ac51087-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
                            No services matching your criteria.
                          </TableCell>
                        </TableRow> : state.services.map((service, index) => <TableRow key={service.service_id} className="border-b border-border/50 hover:bg-accent group" data-api-unique-id="servicemanagementview-r58ee8ba5d1f03eb4-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView" data-api-in-loop="1">
                            <TableCell className="py-4" data-api-unique-id="servicemanagementview-rde851c7a43353e7e-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView" data-api-in-loop="1">
                              <div className="flex items-center gap-3" data-api-unique-id="servicemanagementview-r569307da9662ba6a-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView" data-api-in-loop="1">
                                <div className="w-10 h-10 rounded-md border border-border bg-muted overflow-hidden flex-shrink-0" data-api-unique-id="servicemanagementview-r9d39cd937251385c-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView" data-api-in-loop="1">
                                  <EditableImg propKey={`icon-${service.service_id}`} keywords={service.service_iconUrl} className="w-full h-full object-cover" data-api-unique-id="servicemanagementview-rcb2a5b6f93e8323d-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView" data-api-in-loop="1" />
                                </div>
                                <div className="min-w-0" data-api-unique-id="servicemanagementview-r9df7d385144108a7-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView" data-api-in-loop="1">
                                  <div className="font-semibold text-sm truncate leading-none mb-1 group-hover:text-primary transition-colors" data-api-unique-id="servicemanagementview-r16521f18880d1044-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView" data-api-in-loop="1">
                                    {service.service_title}
                                  </div>
                                  <div className="text-[10px] text-muted-foreground truncate uppercase tracking-tighter" data-api-unique-id="servicemanagementview-rd8b24c23aa1cf92a-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView" data-api-in-loop="1">
                                    {service.service_slug}
                                  </div>
                                </div>
                              </div>
                            </TableCell>
                            <TableCell data-api-unique-id="servicemanagementview-rd8a4a025614aef70-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView" data-api-in-loop="1">
                              <Badge variant="outline" className="font-mono text-xs border-border bg-background" data-api-unique-id="servicemanagementview-ra8b91b3b1d6fd954-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView" data-api-in-loop="1">
                                {service.service_displayOrder}
                              </Badge>
                            </TableCell>
                            <TableCell data-api-unique-id="servicemanagementview-r3513b79d252b9395-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView" data-api-in-loop="1">
                              <Badge className={service.service_status === 'ACTIVE' ? "bg-primary text-primary-foreground text-[10px]" : "bg-muted text-muted-foreground text-[10px]"} data-api-unique-id="servicemanagementview-r64844d25e5dad8eb-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView" data-api-in-loop="1">
                                {STATUS_LABELS[service.service_status]}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-right space-x-1" data-api-unique-id="servicemanagementview-r2371bd387c82188b-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView" data-api-in-loop="1">
                              <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-primary hover:text-primary-foreground transition-all" onClick={() => handlers.navigateToEdit(service.service_id)} data-api-unique-id="servicemanagementview-rcc8d3fe6d5541e59-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView" data-api-in-loop="1">
                                <Settings2 className="w-4 h-4" data-api-unique-id="servicemanagementview-r03a2e71bbee51dae-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView" data-api-in-loop="1" />
                              </Button>
                              <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-secondary hover:text-secondary-foreground" onClick={() => handlers.handleDuplicate(service.service_id)} disabled={state.isActionLoading} data-api-unique-id="servicemanagementview-r10865e090d3f3789-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView" data-api-in-loop="1">
                                <Copy className="w-4 h-4" data-api-unique-id="servicemanagementview-rea201580dae8a8c2-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView" data-api-in-loop="1" />
                              </Button>
                              <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-destructive hover:text-destructive-foreground" onClick={() => handlers.triggerDelete(service.service_id)} disabled={state.isActionLoading} data-api-unique-id="servicemanagementview-rf28ecbc839146f9f-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView" data-api-in-loop="1">
                                <Trash2 className="w-4 h-4" data-api-unique-id="servicemanagementview-rd114d52deee140ad-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView" data-api-in-loop="1" />
                              </Button>
                            </TableCell>
                          </TableRow>)}
                    </TableBody>
                  </Table>
                </div>

                <CardContent className="mt-auto p-4 border-t border-border bg-card" data-api-unique-id="servicemanagementview-re74b21d9693bcf95-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
                  <div className="flex items-center justify-between gap-4" data-api-unique-id="servicemanagementview-rf82d5ef72e68ab8e-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
                    <p className="text-xs text-muted-foreground" data-api-unique-id="servicemanagementview-r6cc75af65d9c1cc1-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
                      Page <span className="font-bold text-foreground" data-api-unique-id="servicemanagementview-r68d17932ba00f1da-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">{state.page}</span> of {state.totalPages}
                    </p>
                    <div className="flex gap-2" data-api-unique-id="servicemanagementview-r886527ae593707f7-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
                      <Button variant="outline" size="sm" className="h-8 w-8 p-0" disabled={state.page <= 1 || state.isListLoading} onClick={() => handlers.handlePageChange(state.page - 1)} data-api-unique-id="servicemanagementview-rec01bd0c68f763a5-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
                        <ArrowLeft className="w-4 h-4" data-api-unique-id="servicemanagementview-r44b4860fc7b9deab-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView" />
                      </Button>
                      <Button variant="outline" size="sm" className="h-8 w-8 p-0" disabled={state.page >= state.totalPages || state.isListLoading} onClick={() => handlers.handlePageChange(state.page + 1)} data-api-unique-id="servicemanagementview-re54c273651c5c6ad-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
                        <ArrowRight className="w-4 h-4" data-api-unique-id="servicemanagementview-r0329072e7ac1d223-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Pane: Service Configuration Form */}
            <div className="lg:col-span-7" data-api-unique-id="servicemanagementview-rab143a0c621e36d6-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
              <Card className="border-border bg-card shadow-md flex flex-col h-full sticky top-[130px]" data-api-unique-id="servicemanagementview-r2f2c5dbece819fc7-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
                <CardHeader className="border-b border-border pb-4" data-api-unique-id="servicemanagementview-r8180809f27ba79b3-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
                  <div className="flex justify-between items-center" data-api-unique-id="servicemanagementview-r4374c96a74773d1c-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
                    <div data-api-unique-id="servicemanagementview-r00e9262820b00fa2-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
                      <CardTitle className="text-xl font-header font-bold text-primary" data-api-unique-id="servicemanagementview-rabfcf699b3cd9148-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
                        {state.isEditing ? 'Update Service Details' : 'Create New Service'}
                      </CardTitle>
                      <CardDescription className="text-xs uppercase tracking-widest text-muted-foreground mt-1" data-api-unique-id="servicemanagementview-r8095aa529ad7b5a7-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
                        {state.isEditing ? `Refining: ${state.formValues.title}` : 'Drafting new offering'}
                      </CardDescription>
                    </div>
                    {state.formValues.status && <Badge className={state.formValues.status === 'ACTIVE' ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"} data-api-unique-id="servicemanagementview-r439fe01193dea6e3-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
                        {STATUS_LABELS[state.formValues.status]}
                      </Badge>}
                  </div>
                </CardHeader>

                <div className="max-h-[calc(100vh-280px)] overflow-y-auto custom-scrollbar p-6" data-api-unique-id="servicemanagementview-r2ac59bea7f59a24a-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
                  {state.isFormLoading ? <div className="flex flex-col items-center justify-center h-80 space-y-4" data-api-unique-id="servicemanagementview-rd1b3feae7ed21f2a-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
                      <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" data-api-unique-id="servicemanagementview-re431e2e7f348fd2c-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView" />
                      <p className="text-sm text-muted-foreground" data-api-unique-id="servicemanagementview-r15bcd9945259ff1b-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">Loading configuration suite...</p>
                    </div> : <form className="space-y-10" onSubmit={e => e.preventDefault()} data-api-unique-id="servicemanagementview-r7d794ea4c64ac679-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
                      {/* Section: Core Information */}
                      <div className="space-y-4" data-api-unique-id="servicemanagementview-r8b37315260d1a767-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
                        <div className="flex items-center gap-2 mb-2" data-api-unique-id="servicemanagementview-r28f8ab2802091375-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
                          <div className="w-1 h-4 bg-primary rounded-full" data-api-unique-id="servicemanagementview-rdfc646a07ded4ee3-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView" />
                          <h3 className="text-sm font-bold uppercase tracking-wider" data-api-unique-id="servicemanagementview-r7bf960520f21992e-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">Core Information</h3>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4" data-api-unique-id="servicemanagementview-ra6af4046063bbe96-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
                          <div className="space-y-2" data-api-unique-id="servicemanagementview-rd847d6267608713c-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
                            <label className="text-xs font-semibold text-muted-foreground" data-api-unique-id="servicemanagementview-r1bca653251769032-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">Service Title</label>
                            <Input className="bg-input border-border h-11" value={state.formValues.title} onChange={e => handlers.handleFormFieldChange('title', e.target.value)} placeholder="e.g., Executive Airport Transfer" data-api-unique-id="servicemanagementview-r5bc9d25b23406421-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView" />
                          </div>
                          <div className="space-y-2" data-api-unique-id="servicemanagementview-red22363f559f2668-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
                            <label className="text-xs font-semibold text-muted-foreground" data-api-unique-id="servicemanagementview-rcfd9aaca24471a56-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">URL Slug</label>
                            <div className="flex gap-2" data-api-unique-id="servicemanagementview-r335172f1759fdfc3-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
                              <Input className="bg-input border-border h-11 flex-1 font-mono text-[13px]" value={state.formValues.slug} onChange={e => handlers.handleFormFieldChange('slug', e.target.value)} placeholder="airport-transfer" data-api-unique-id="servicemanagementview-r0ff59b935f1c29c4-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView" />
                              <Button type="button" variant="secondary" className="h-11 px-3 bg-secondary text-secondary-foreground hover:bg-secondary/80" onClick={handlers.handleGenerateSlug} data-api-unique-id="servicemanagementview-r32dc02aa7b703a5c-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
                                <Sparkles className="w-4 h-4" data-api-unique-id="servicemanagementview-r68ed2cf2971136d9-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView" />
                              </Button>
                            </div>
                          </div>
                        </div>
                        <div className="space-y-2" data-api-unique-id="servicemanagementview-r1a91649651876294-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
                          <label className="text-xs font-semibold text-muted-foreground" data-api-unique-id="servicemanagementview-rfae4d8fbb69f00f9-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">Description</label>
                          <Textarea className="bg-input border-border min-h-[120px] resize-none" value={state.formValues.description} onChange={e => handlers.handleFormFieldChange('description', e.target.value)} placeholder="Detailed description of the service deliverables and value..." data-api-unique-id="servicemanagementview-r6f56de29bbdcd8ae-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView" />
                        </div>
                      </div>

                      <Separator className="bg-border/40" data-api-unique-id="servicemanagementview-r5ea355f8e3ce55a3-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView" />

                      {/* Section: Visual Assets */}
                      <div className="space-y-4" data-api-unique-id="servicemanagementview-r1b55b5a37cd8b1ab-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
                        <div className="flex items-center gap-2 mb-2" data-api-unique-id="servicemanagementview-r5b6cdf0a44764066-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
                          <div className="w-1 h-4 bg-primary rounded-full" data-api-unique-id="servicemanagementview-r923324b4cdf8d0ad-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView" />
                          <h3 className="text-sm font-bold uppercase tracking-wider" data-api-unique-id="servicemanagementview-r49b0441e47ad880b-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">Visual Identity</h3>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6" data-api-unique-id="servicemanagementview-r88134f5ddcbe3ab7-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
                          <div className="space-y-3" data-api-unique-id="servicemanagementview-rd690d095c2a92234-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
                            <label className="text-xs font-semibold text-muted-foreground" data-api-unique-id="servicemanagementview-rdc39241e3f613f82-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">Icon Asset (URL)</label>
                            <Input className="bg-input border-border" value={state.formValues.iconUrl} onChange={e => handlers.handleFormFieldChange('iconUrl', e.target.value)} placeholder="https://example.com/icon.svg" data-api-unique-id="servicemanagementview-r93dbed1d8c3d1345-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView" />
                            <div className="aspect-square w-20 rounded-lg bg-muted border border-border flex items-center justify-center overflow-hidden" data-api-unique-id="servicemanagementview-r34d1698187308990-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
                              {state.formValues.iconUrl ? <EditableImg propKey="form-icon-preview" keywords={state.formValues.iconUrl} className="w-full h-full object-contain p-2" data-api-unique-id="servicemanagementview-r58e7dac76385710a-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView" /> : <ImageIcon className="w-6 h-6 text-muted-foreground/30" data-api-unique-id="servicemanagementview-r7d0226d82014b7c5-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView" />}
                            </div>
                          </div>
                          <div className="space-y-3" data-api-unique-id="servicemanagementview-r682896c26eb73163-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
                            <label className="text-xs font-semibold text-muted-foreground" data-api-unique-id="servicemanagementview-r31c2d03151a1bfce-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">Feature Image (URL)</label>
                            <Input className="bg-input border-border" value={state.formValues.imageUrl} onChange={e => handlers.handleFormFieldChange('imageUrl', e.target.value)} placeholder="https://example.com/feature.jpg" data-api-unique-id="servicemanagementview-r5903c6c602a4852a-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView" />
                            <div className="aspect-video w-full rounded-lg bg-muted border border-border flex items-center justify-center overflow-hidden relative" data-api-unique-id="servicemanagementview-r6355c8cdc1546348-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
                              {state.formValues.imageUrl ? <EditableImg propKey="form-image-preview" keywords={state.formValues.imageUrl} className="w-full h-full object-cover" data-api-unique-id="servicemanagementview-ree993e583419463a-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView" /> : <ImageIcon className="w-8 h-8 text-muted-foreground/30" data-api-unique-id="servicemanagementview-r90f22ba332292d47-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView" />}
                            </div>
                          </div>
                        </div>
                      </div>

                      <Separator className="bg-border/40" data-api-unique-id="servicemanagementview-rede076a1866fe949-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView" />

                      {/* Section: Value Proposition */}
                      <div className="space-y-4" data-api-unique-id="servicemanagementview-rcd3737f4c57fd6e8-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
                        <div className="flex items-center justify-between mb-2" data-api-unique-id="servicemanagementview-r00214341f4340909-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
                          <div className="flex items-center gap-2" data-api-unique-id="servicemanagementview-r439ff2f49c6bd2f8-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
                            <div className="w-1 h-4 bg-primary rounded-full" data-api-unique-id="servicemanagementview-r9ad519ece9ddd65f-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView" />
                            <h3 className="text-sm font-bold uppercase tracking-wider" data-api-unique-id="servicemanagementview-r49d1649bda6daecf-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">Service Benefits</h3>
                          </div>
                          <Button type="button" size="sm" variant="outline" className="h-8 border-primary text-primary hover:bg-primary hover:text-primary-foreground" onClick={handlers.handleBenefitAdd} data-api-unique-id="servicemanagementview-r9652e869a76e7950-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
                            <Plus className="w-3.5 h-3.5 mr-1.5" data-api-unique-id="servicemanagementview-rac2e06c127888cdd-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView" />
                            Add Point
                          </Button>
                        </div>
                        <div className="space-y-3" data-api-unique-id="servicemanagementview-rde253df517273d43-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
                          {state.formValues.benefits.map((benefit, index) => <div key={index} className="group flex items-center gap-2 animate-in fade-in slide-in-from-top-1 duration-200" data-api-unique-id="servicemanagementview-r94051174e80db64d-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView" data-api-in-loop="1">
                              <div className="flex flex-col gap-1" data-api-unique-id="servicemanagementview-r032195a7f3d394b5-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView" data-api-in-loop="1">
                                <Button variant="ghost" size="icon" className="h-5 w-5 hover:bg-muted p-0" onClick={() => handlers.handleBenefitMoveUp(index)} disabled={index === 0} data-api-unique-id="servicemanagementview-rbfe3d6413ee7819a-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView" data-api-in-loop="1">
                                  <ChevronUp className="w-3 h-3" data-api-unique-id="servicemanagementview-r4a601adb90b2a0ca-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView" data-api-in-loop="1" />
                                </Button>
                                <Button variant="ghost" size="icon" className="h-5 w-5 hover:bg-muted p-0" onClick={() => handlers.handleBenefitMoveDown(index)} disabled={index === state.formValues.benefits.length - 1} data-api-unique-id="servicemanagementview-rffa10cb67e644545-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView" data-api-in-loop="1">
                                  <ChevronDown className="w-3 h-3" data-api-unique-id="servicemanagementview-rf1473672099971fa-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView" data-api-in-loop="1" />
                                </Button>
                              </div>
                              <Input className="flex-1 bg-input border-border h-10 text-sm" value={benefit} onChange={e => handlers.handleBenefitChange(index, e.target.value)} placeholder="e.g. Complimentary Wi-Fi and Refreshments" data-api-unique-id="servicemanagementview-r1a00e3c0b4c9fada-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView" data-api-in-loop="1" />
                              <Button variant="ghost" size="icon" className="h-10 w-10 text-muted-foreground hover:text-destructive hover:bg-destructive/10" onClick={() => handlers.handleBenefitRemove(index)} data-api-unique-id="servicemanagementview-rdfd1cf061b019e2c-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView" data-api-in-loop="1">
                                <Trash2 className="w-4 h-4" data-api-unique-id="servicemanagementview-r5b54515c2876360a-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView" data-api-in-loop="1" />
                              </Button>
                            </div>)}
                          {state.formValues.benefits.length === 0 && <div className="text-center py-6 border-2 border-dashed border-border rounded-lg text-muted-foreground text-xs italic" data-api-unique-id="servicemanagementview-r2012d327e3cbdcf2-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
                              No value propositions added yet.
                            </div>}
                        </div>
                      </div>

                      <Separator className="bg-border/40" data-api-unique-id="servicemanagementview-rde09118b29672e74-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView" />

                      {/* Section: Display Logic */}
                      <div className="space-y-4" data-api-unique-id="servicemanagementview-ra128759d88231504-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
                        <div className="flex items-center gap-2 mb-2" data-api-unique-id="servicemanagementview-r434087f14c029d8d-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
                          <div className="w-1 h-4 bg-primary rounded-full" data-api-unique-id="servicemanagementview-ra071153741a6683d-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView" />
                          <h3 className="text-sm font-bold uppercase tracking-wider" data-api-unique-id="servicemanagementview-r9729d55631ee9837-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">Deployment Logic</h3>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4" data-api-unique-id="servicemanagementview-rfe909c3b73deea86-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
                          <div className="space-y-2" data-api-unique-id="servicemanagementview-r18090b482c26230f-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
                            <label className="text-xs font-semibold text-muted-foreground" data-api-unique-id="servicemanagementview-r61f9a2ff3b797af9-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">Sorting Priority</label>
                            <Input type="number" className="bg-input border-border h-11" value={state.formValues.displayOrder} onChange={e => handlers.handleFormFieldChange('displayOrder', Number(e.target.value))} data-api-unique-id="servicemanagementview-rf7da0cd6c94591f9-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView" />
                          </div>
                          <div className="space-y-2" data-api-unique-id="servicemanagementview-rad266dfe2377b3f9-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
                            <label className="text-xs font-semibold text-muted-foreground" data-api-unique-id="servicemanagementview-red291f0b824448fc-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">Publication Status</label>
                            <Select value={state.formValues.status} onValueChange={(val: ServiceStatus) => handlers.handleFormFieldChange('status', val)} data-api-unique-id="servicemanagementview-r3571a41352640e81-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
                              <SelectTrigger className="bg-input border-border h-11 rounded-none" data-api-unique-id="servicemanagementview-rf777318eb327a529-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
                                <SelectValue data-api-unique-id="servicemanagementview-r4879b2a1c066b08b-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView" />
                              </SelectTrigger>
                              <SelectContent className="rounded-none" data-api-unique-id="servicemanagementview-r17ff592a8bc995fe-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
                                <SelectItem className="rounded-none" value="ACTIVE" data-api-unique-id="servicemanagementview-r29465b3fe05950bf-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">{STATUS_LABELS.ACTIVE}</SelectItem>
                                <SelectItem className="rounded-none" value="INACTIVE" data-api-unique-id="servicemanagementview-r083dc7e3963cd22a-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">{STATUS_LABELS.INACTIVE}</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                      </div>
                    </form>}
                </div>

                <div className="p-6 border-t border-border bg-card mt-auto flex items-center justify-end gap-3" data-api-unique-id="servicemanagementview-r0ba535ae5635bff0-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
                  <Button type="button" variant="outline" className="h-11 px-6 border-border hover:bg-accent" onClick={handlers.handleRevert} disabled={state.isSaving || state.isFormLoading} data-api-unique-id="servicemanagementview-r0d1feef1c9ff1f23-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
                    Discard Changes
                  </Button>
                  <Button type="button" className="h-11 px-10 bg-primary text-primary-foreground hover:bg-primary/90 font-bold shadow-xs" onClick={handlers.handleSave} disabled={state.isSaving || state.isFormLoading} data-api-unique-id="servicemanagementview-rc89efc982fa63501-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
                    {state.isSaving ? <div className="flex items-center gap-2" data-api-unique-id="servicemanagementview-r83e83e12f13f8544-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
                        <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" data-api-unique-id="servicemanagementview-rcee9cca1372e3616-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView" />
                        <span data-api-unique-id="servicemanagementview-r8f0b92dd98633f36-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">Processing...</span>
                      </div> : state.isEditing ? 'Commit Updates' : 'Publish Service'}
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Confirmation Dialog */}
      <Dialog open={!!state.deletingId} onOpenChange={isOpen => !isOpen && handlers.cancelDelete()} data-api-unique-id="servicemanagementview-r5470844f8a9141a0-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
        <DialogContent className="bg-popover border-border max-w-md p-8" data-api-unique-id="servicemanagementview-r878099ed35b8468c-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
          <DialogHeader data-api-unique-id="servicemanagementview-r3f1c989a31cac107-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
            <div className="w-12 h-12 bg-destructive/10 rounded-full flex items-center justify-center mb-4" data-api-unique-id="servicemanagementview-raacd06accbdc41d6-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
              <Trash2 className="w-6 h-6 text-destructive" data-api-unique-id="servicemanagementview-r5bf5ff37db371cd0-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView" />
            </div>
            <DialogTitle className="text-xl font-header font-bold text-foreground" data-api-unique-id="servicemanagementview-r48f463dc940082a2-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">Irreversible Action</DialogTitle>
            <DialogDescription className="text-muted-foreground pt-2" data-api-unique-id="servicemanagementview-rcaafd742da2bac6e-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
              Are you sure you want to permanently delete this service record? This will remove all associated visual assets and metadata from the live catalog.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="mt-8 gap-3 sm:justify-end" data-api-unique-id="servicemanagementview-re4828db7c06d47c1-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
            <Button variant="outline" className="px-6 border-border" onClick={handlers.cancelDelete} disabled={state.isActionLoading} data-api-unique-id="servicemanagementview-rda47859e7c7fda1a-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
              Retain Service
            </Button>
            <Button variant="destructive" className="px-6 bg-destructive text-destructive-foreground hover:bg-destructive/90" onClick={handlers.confirmDelete} disabled={state.isActionLoading} data-api-unique-id="servicemanagementview-rd3691a18a01f281e-s2763141842" data-api-unique-page-name="src/backend/components/ServiceManagementView">
              {state.isActionLoading ? 'Deleting...' : 'Confirm Deletion'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>;
};