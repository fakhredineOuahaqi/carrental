'use client';

import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Download, RefreshCw, TrendingUp, Car, CalendarCheck, Users, Activity, ArrowRight, Clock, MessageSquare } from "lucide-react";
import type { AdminDashboardState, AdminDashboardHandlers } from '@/backend/hooks/useAdminDashboard';
interface Props {
  state: AdminDashboardState;
  handlers: AdminDashboardHandlers;
}
export const AdminDashboardView = ({
  state,
  handlers
}: Props) => {
  if (state.loading) {
    return <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4" data-api-unique-id="admindashboardview-rff5eb561de3d39fa-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
        <RefreshCw className="w-8 h-8 animate-spin text-primary" data-api-unique-id="admindashboardview-r0c5dd4955236755d-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView" />
        <p className="text-muted-foreground font-header text-sm tracking-widest uppercase" data-api-unique-id="admindashboardview-rfc520b6d4c6946cf-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">Initializing Luxury Fleet Intelligence...</p>
      </div>;
  }
  return <div className="min-h-screen bg-background text-foreground font-body" data-api-unique-id="admindashboardview-r21c0e07b36d339ee-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
      {/* 1. Page Header Area */}
      <section className="w-full border-b border-border bg-card/30 backdrop-blur-sm" data-controller-name="Header Overview" data-api-unique-id="admindashboardview-r751064fbb7e4bb62-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
        <div className="container mx-auto px-8 py-6" data-api-unique-id="admindashboardview-ra93e2e84ef199f68-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4" data-api-unique-id="admindashboardview-race3fcc49578e901-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
            <div data-api-unique-id="admindashboardview-r0d2d454a2e6ea48f-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
              <h1 className="text-3xl font-display font-semibold tracking-tight text-foreground" data-api-unique-id="admindashboardview-rb5f0370c62cd6387-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                Dashboard Overview
              </h1>
              <div className="flex items-center gap-2 mt-1 text-muted-foreground" data-api-unique-id="admindashboardview-r7f29151c1585936d-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                <Clock className="w-4 h-4" data-api-unique-id="admindashboardview-r4fe4fbfd436505c2-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView" />
                <span className="text-sm font-medium" data-api-unique-id="admindashboardview-re2f28e382d00363e-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">{state.currentDateString}</span>
              </div>
            </div>
            <div className="flex items-center gap-3" data-api-unique-id="admindashboardview-r3372452c4a3c9871-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
              <Button variant="outline" size="sm" className="border-border hover:bg-accent hover:text-accent-foreground transition-all duration-300" disabled={state.exporting} onClick={handlers.handleExportReport} data-api-unique-id="admindashboardview-radab147c12afb97b-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                <Download className="w-4 h-4 mr-2" data-api-unique-id="admindashboardview-r44a67111ba5bbc1a-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView" />
                {state.exporting ? 'Exporting...' : 'Export Report'}
              </Button>
              <Button size="sm" className="bg-primary text-primary-foreground hover:opacity-90 transition-all shadow-xs" onClick={handlers.loadDashboardData} data-api-unique-id="admindashboardview-r328926ba70c7265d-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                <RefreshCw className="w-4 h-4 mr-2" data-api-unique-id="admindashboardview-r807a89225fd6f7a8-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView" />
                Refresh
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. KPI Overview Section */}
      <section className="w-full" data-controller-name="Performance Metrics" data-api-unique-id="admindashboardview-r8da4ce297af17c4e-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
        <div className="container mx-auto px-8 py-8" data-api-unique-id="admindashboardview-r68ba267cd3931394-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4" data-api-unique-id="admindashboardview-r5a8a48463bbb7e25-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
            {/* Revenue Card */}
            <Card className="group cursor-pointer hover:border-primary/50 transition-all duration-500 bg-card border-border" onClick={handlers.navToRevenueDetails} data-api-unique-id="admindashboardview-r99f2ba6c7b68d42e-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
              <CardContent className="p-6" data-api-unique-id="admindashboardview-r14d3ff26a6ad3865-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                <div className="flex items-center justify-between mb-4" data-api-unique-id="admindashboardview-rf78902653769abc3-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                  <div className="p-2 rounded-md bg-primary/10 text-primary" data-api-unique-id="admindashboardview-r29b938b7a271f91d-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                    <TrendingUp className="w-5 h-5" data-api-unique-id="admindashboardview-r8184366953862b82-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView" />
                  </div>
                  <Badge variant="outline" className="text-[10px] uppercase tracking-wider border-primary/20 text-primary" data-api-unique-id="admindashboardview-r5844aa912382588a-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">Completed</Badge>
                </div>
                <p className="text-sm font-header text-muted-foreground mb-1" data-api-unique-id="admindashboardview-rf8039c7eddb584b1-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">Total Revenue</p>
                <h3 className="text-2xl font-display font-semibold text-foreground" data-api-unique-id="admindashboardview-r34fd51f0c7353c66-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                  {state.kpis ? handlers.formatEUR(state.kpis.kpi_total_revenue) : '---'}
                </h3>
                <div className="flex items-center mt-4 text-[11px] text-muted-foreground group-hover:text-primary transition-colors" data-api-unique-id="admindashboardview-r8215025d74ff5385-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                  <span data-api-unique-id="admindashboardview-re2b03b1811876668-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">Analytics details</span>
                  <ArrowRight className="w-3 h-3 ml-1" data-api-unique-id="admindashboardview-r4a868c96a6d62d3e-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView" />
                </div>
              </CardContent>
            </Card>

            {/* Active Rentals */}
            <Card className="group cursor-pointer hover:border-primary/50 transition-all duration-500 bg-card border-border" onClick={handlers.navToActiveRentals} data-api-unique-id="admindashboardview-rd842d3ce84718cbf-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
              <CardContent className="p-6" data-api-unique-id="admindashboardview-r7d037728f9e86e46-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                <div className="flex items-center justify-between mb-4" data-api-unique-id="admindashboardview-r0aedb385c95ff286-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                  <div className="p-2 rounded-md bg-primary/10 text-primary" data-api-unique-id="admindashboardview-r1623c0226da036ec-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                    <Activity className="w-5 h-5" data-api-unique-id="admindashboardview-reb97b400ae304502-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView" />
                  </div>
                  <div className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" data-api-unique-id="admindashboardview-rece8f7a1fd8c5598-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView" />
                </div>
                <p className="text-sm font-header text-muted-foreground mb-1" data-api-unique-id="admindashboardview-r04e2053834634e39-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">Active Rentals</p>
                <h3 className="text-2xl font-display font-semibold text-foreground" data-api-unique-id="admindashboardview-r371a686bbb6c328c-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                  {state.kpis?.kpi_active_rentals ?? '---'}
                </h3>
                <p className="text-[11px] text-muted-foreground mt-4 line-clamp-1" data-api-unique-id="admindashboardview-r88c4f55800ae0de6-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">Vehicles on the road</p>
              </CardContent>
            </Card>

            {/* Total Bookings */}
            <Card className="group cursor-pointer hover:border-primary/50 transition-all duration-500 bg-card border-border" onClick={handlers.navToAllBookings} data-api-unique-id="admindashboardview-r038802263a955bba-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
              <CardContent className="p-6" data-api-unique-id="admindashboardview-rd949aaaea6977807-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                <div className="flex items-center justify-between mb-4" data-api-unique-id="admindashboardview-r488f82ace648748d-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                  <div className="p-2 rounded-md bg-primary/10 text-primary" data-api-unique-id="admindashboardview-re353157df32f023e-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                    <CalendarCheck className="w-5 h-5" data-api-unique-id="admindashboardview-reed7cf5da451d10c-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView" />
                  </div>
                </div>
                <p className="text-sm font-header text-muted-foreground mb-1" data-api-unique-id="admindashboardview-r9749d6a39c999796-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">Total Bookings</p>
                <h3 className="text-2xl font-display font-semibold text-foreground" data-api-unique-id="admindashboardview-rfb313784f65ecd55-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                  {state.kpis?.kpi_total_bookings ?? '---'}
                </h3>
                <p className="text-[11px] text-muted-foreground mt-4 line-clamp-1" data-api-unique-id="admindashboardview-rc9508d29845b2e42-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">All-time database</p>
              </CardContent>
            </Card>

            {/* Fleet Status */}
            <Card className="group cursor-pointer hover:border-primary/50 transition-all duration-500 bg-card border-border" onClick={handlers.navToFleetStatus} data-api-unique-id="admindashboardview-r57d5c41d1b344878-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
              <CardContent className="p-6" data-api-unique-id="admindashboardview-r4be1167f82d30ac3-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                <div className="flex items-center justify-between mb-4" data-api-unique-id="admindashboardview-r161273fd80cabf26-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                  <div className="p-2 rounded-md bg-primary/10 text-primary" data-api-unique-id="admindashboardview-r530aa374151db813-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                    <Car className="w-5 h-5" data-api-unique-id="admindashboardview-rf0398909273b4a5a-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView" />
                  </div>
                </div>
                <p className="text-sm font-header text-muted-foreground mb-1" data-api-unique-id="admindashboardview-r85534e53cb045872-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">Total Fleet</p>
                <h3 className="text-2xl font-display font-semibold text-foreground" data-api-unique-id="admindashboardview-rd15c6de627451b89-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                  {state.kpis?.kpi_total_cars ?? '---'}
                </h3>
                <div className="flex items-center gap-3 mt-4 text-[10px] uppercase font-semibold tracking-wider" data-api-unique-id="admindashboardview-r1c5198953ccd32af-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                  <span className="text-emerald-500" data-api-unique-id="admindashboardview-r91e2b592e913f13c-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">Avail: {state.kpis?.kpi_available_cars ?? 0}</span>
                  <span className="text-muted-foreground" data-api-unique-id="admindashboardview-r40db3b92d2aa11bf-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">|</span>
                  <span className="text-destructive" data-api-unique-id="admindashboardview-rd5f50ac32814b73c-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">Maint: {state.kpis?.kpi_maintenance_cars ?? 0}</span>
                </div>
              </CardContent>
            </Card>

            {/* Customers */}
            <Card className="group cursor-pointer hover:border-primary/50 transition-all duration-500 bg-card border-border" onClick={handlers.navToCustomers} data-api-unique-id="admindashboardview-r06d287d9b8d8c7a9-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
              <CardContent className="p-6" data-api-unique-id="admindashboardview-rba9bcfb4c1a85fb6-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                <div className="flex items-center justify-between mb-4" data-api-unique-id="admindashboardview-r768a2a964b48802f-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                  <div className="p-2 rounded-md bg-primary/10 text-primary" data-api-unique-id="admindashboardview-r25897494ed857e7c-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                    <Users className="w-5 h-5" data-api-unique-id="admindashboardview-r38087a7caa1a6caf-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView" />
                  </div>
                </div>
                <p className="text-sm font-header text-muted-foreground mb-1" data-api-unique-id="admindashboardview-re756d111a564eb1a-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">Total Customers</p>
                <h3 className="text-2xl font-display font-semibold text-foreground" data-api-unique-id="admindashboardview-r71c06576966e7d4c-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                  {state.kpis?.kpi_total_customers ?? '---'}
                </h3>
                <p className="text-[11px] text-muted-foreground mt-4 line-clamp-1" data-api-unique-id="admindashboardview-r00c0f91e58a042c2-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">Registered base</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* 3. Main Operational Content */}
      <section className="w-full" data-controller-name="Operations Console" data-api-unique-id="admindashboardview-rc074c665eb4d0a86-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
        <div className="container mx-auto px-8 pb-12" data-api-unique-id="admindashboardview-rfa079b514967e1a1-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start" data-api-unique-id="admindashboardview-r3650a49c26f52a3b-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
            
            {/* Left Column: Recent Bookings */}
            <div className="lg:col-span-2 space-y-8" data-api-unique-id="admindashboardview-r51c2eee41b3bdddc-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
              <Card className="bg-card border-border shadow-md overflow-hidden" data-api-unique-id="admindashboardview-rf5545eca22d5628a-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                <CardHeader className="flex flex-row items-center justify-between border-b border-border/50 py-4 px-6 bg-accent/20" data-api-unique-id="admindashboardview-r12ddbaf6d1da9f78-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                  <div className="space-y-1" data-api-unique-id="admindashboardview-r6c8f10f01d09ed7b-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                    <CardTitle className="text-lg font-header font-semibold" data-api-unique-id="admindashboardview-r17429bcb9831799f-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">Recent Bookings</CardTitle>
                    <p className="text-xs text-muted-foreground font-body" data-api-unique-id="admindashboardview-r23073fb20c8b0081-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">Real-time update of latest rental requests</p>
                  </div>
                  <Button variant="ghost" size="sm" className="text-primary hover:text-primary hover:bg-primary/10 font-medium text-xs" onClick={handlers.navToAllBookings} data-api-unique-id="admindashboardview-r847a90286e2fb8d3-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                    View Registry
                  </Button>
                </CardHeader>
                <CardContent className="p-0" data-api-unique-id="admindashboardview-rf35a99bbf29bbd34-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                  <div className="overflow-x-auto" data-api-unique-id="admindashboardview-r7d7f0f686af4dfa8-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                    <Table data-api-unique-id="admindashboardview-r0ca32cc0d72f3b47-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                      <TableHeader className="bg-accent/30" data-api-unique-id="admindashboardview-rfec0111165861038-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                        <TableRow className="hover:bg-transparent border-border" data-api-unique-id="admindashboardview-r945072ef513f2337-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                          <TableHead className="w-[120px] text-[10px] uppercase font-bold tracking-widest text-muted-foreground pl-6" data-api-unique-id="admindashboardview-r20af2256be9639dd-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">Code</TableHead>
                          <TableHead className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground" data-api-unique-id="admindashboardview-r889bff69645cd0b9-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">Client</TableHead>
                          <TableHead className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground" data-api-unique-id="admindashboardview-ree48432568137291-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">Vehicle</TableHead>
                          <TableHead className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground text-right" data-api-unique-id="admindashboardview-r20ed57d6563b1d42-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">Price</TableHead>
                          <TableHead className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground text-center" data-api-unique-id="admindashboardview-r63bc45174580e1e5-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">Status</TableHead>
                          <TableHead className="w-[100px] text-right pr-6" data-api-unique-id="admindashboardview-r6b5531b5ae12ad4b-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView"></TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody data-api-unique-id="admindashboardview-r50c32bb9b7a5271f-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                        {state.recentBookings.length === 0 ? <TableRow data-api-unique-id="admindashboardview-r9a9bb2e7cb59098d-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                            <TableCell colSpan={6} className="h-32 text-center text-muted-foreground italic font-body" data-api-unique-id="admindashboardview-r1b91e4435e75e657-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                              No recent activity detected in the system.
                            </TableCell>
                          </TableRow> : state.recentBookings.map((booking, index) => <TableRow key={booking.booking_id} className="border-border hover:bg-accent/10 transition-colors group" data-api-unique-id="admindashboardview-r0a1e785e9a904111-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView" data-api-in-loop="1">
                              <TableCell className="font-medium text-foreground py-4 pl-6" data-api-unique-id="admindashboardview-rda2f086dc612529d-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView" data-api-in-loop="1">
                                {booking.booking_bookingCode}
                              </TableCell>
                              <TableCell data-api-unique-id="admindashboardview-r258a0d6c596ce706-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView" data-api-in-loop="1">
                                <div className="flex flex-col" data-api-unique-id="admindashboardview-rd7e489d6343543c9-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView" data-api-in-loop="1">
                                  <span className="text-sm font-semibold text-foreground line-clamp-1" data-api-unique-id="admindashboardview-r5d20de97d1f0dfee-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView" data-api-in-loop="1">{booking.member_name || 'Anonymous Client'}</span>
                                  <span className="text-[11px] text-muted-foreground" data-api-unique-id="admindashboardview-r97840d46e6d10462-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView" data-api-in-loop="1">{booking.member_account}</span>
                                </div>
                              </TableCell>
                              <TableCell data-api-unique-id="admindashboardview-rc879ff179476eb07-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView" data-api-in-loop="1">
                                <div className="flex flex-col" data-api-unique-id="admindashboardview-r7823638d0b3b74e0-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView" data-api-in-loop="1">
                                  <span className="text-sm font-header text-foreground line-clamp-1" data-api-unique-id="admindashboardview-rcfe548d6a55acb8b-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView" data-api-in-loop="1">{booking.car_modelName}</span>
                                  <span className="text-[11px] text-muted-foreground" data-api-unique-id="admindashboardview-r9a8d71707bd4ecb5-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView" data-api-in-loop="1">
                                    {handlers.formatDateSafe(booking.booking_pickupDate)} - {handlers.formatDateSafe(booking.booking_returnDate)}
                                  </span>
                                </div>
                              </TableCell>
                              <TableCell className="text-right font-display font-medium text-foreground" data-api-unique-id="admindashboardview-r7cd57c29722ca080-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView" data-api-in-loop="1">
                                {handlers.formatEUR(booking.booking_totalPrice)}
                              </TableCell>
                              <TableCell className="text-center" data-api-unique-id="admindashboardview-r39992a156a84b55a-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView" data-api-in-loop="1">
                                <Badge variant="secondary" className={`
                                    text-[10px] font-bold px-2 py-0.5 rounded-full
                                    ${booking.booking_status === 'ACTIVE' || booking.booking_status === 'COMPLETED' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' : booking.booking_status === 'CANCELLED' ? 'bg-destructive/10 text-destructive border-destructive/20' : 'bg-amber-500/10 text-amber-500 border-amber-500/20'}
                                  `} data-api-unique-id="admindashboardview-r3840f9c51dcc6cb2-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView" data-api-in-loop="1">
                                  {state.statusLabels[booking.booking_status]}
                                </Badge>
                              </TableCell>
                              <TableCell className="text-right pr-6" data-api-unique-id="admindashboardview-r0bccd5e340434560-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView" data-api-in-loop="1">
                                <Button variant="ghost" size="sm" className="h-8 px-2 opacity-0 group-hover:opacity-100 transition-opacity text-primary hover:bg-primary/10" onClick={() => handlers.navToBookingDetail(booking.booking_id)} data-api-unique-id="admindashboardview-rd9bb41854fd86a13-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView" data-api-in-loop="1">
                                  Review
                                </Button>
                              </TableCell>
                            </TableRow>)}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Column: Utilities */}
            <aside className="space-y-6" data-api-unique-id="admindashboardview-rbbf19208b96b5063-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
              {/* Urgent Inquiries */}
              <Card className="bg-card border-border shadow-md overflow-hidden" data-api-unique-id="admindashboardview-rb3378912b8e0e4a7-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                <CardHeader className="flex flex-row items-center justify-between border-b border-border/50 py-4 bg-accent/20" data-api-unique-id="admindashboardview-r6136747cf820ad4b-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                  <div className="flex items-center gap-2" data-api-unique-id="admindashboardview-ref39dbda6ba6a912-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                    <MessageSquare className="w-4 h-4 text-primary" data-api-unique-id="admindashboardview-r9a9d276896904391-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView" />
                    <CardTitle className="text-sm font-header font-semibold" data-api-unique-id="admindashboardview-r58bd4886827107e4-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">Inquiries</CardTitle>
                    {state.unreadCount > 0 && <Badge className="bg-destructive text-destructive-foreground hover:bg-destructive text-[10px] h-4 min-w-[1rem] px-1 flex items-center justify-center" data-api-unique-id="admindashboardview-rdba6f12d9e1daa56-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                        {state.unreadCount}
                      </Badge>}
                  </div>
                  <Button variant="ghost" size="sm" className="h-7 text-[11px] px-2 text-muted-foreground hover:text-primary transition-colors" onClick={handlers.navToAllUnreadInquiries} data-api-unique-id="admindashboardview-rab66e83a6e6000c2-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                    View All
                  </Button>
                </CardHeader>
                <CardContent className="p-0" data-api-unique-id="admindashboardview-r8157492c9d3b8354-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                  <div className="max-h-[350px] overflow-y-auto custom-scrollbar" data-api-unique-id="admindashboardview-ra7379689998c681f-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                    {state.unreadInquiries.length === 0 ? <div className="p-8 text-center" data-api-unique-id="admindashboardview-r19c0baf6ffd50f04-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                        <p className="text-xs text-muted-foreground italic" data-api-unique-id="admindashboardview-r7f8ff1ef1070db80-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">No pending inquiries.</p>
                      </div> : <div className="divide-y divide-border/50" data-api-unique-id="admindashboardview-rfc80cf4d7b0fa316-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                        {state.unreadInquiries.map((inquiry, index) => <div key={inquiry.inquiry_id} className="p-4 hover:bg-accent/10 cursor-pointer transition-colors group" onClick={() => handlers.navToInquiryDetail(inquiry.inquiry_id)} data-api-unique-id="admindashboardview-r3762ca53463aa0be-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView" data-api-in-loop="1">
                            <div className="flex items-center justify-between mb-1" data-api-unique-id="admindashboardview-r7e0a4815de033c95-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView" data-api-in-loop="1">
                              <span className="text-xs font-semibold text-foreground group-hover:text-primary transition-colors" data-api-unique-id="admindashboardview-r23c4fb60ceff60fb-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView" data-api-in-loop="1">{inquiry.inquiry_name}</span>
                              <span className="text-[10px] text-muted-foreground font-body" data-api-unique-id="admindashboardview-rb1c1d306fb9cd562-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView" data-api-in-loop="1">{handlers.formatDateSafe(inquiry.inquiry_createdAt)}</span>
                            </div>
                            <p className="text-[11px] text-muted-foreground line-clamp-1 leading-relaxed italic" data-api-unique-id="admindashboardview-ra08d7ae94a800736-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView" data-api-in-loop="1">
                              "{inquiry.inquiry_subject}"
                            </p>
                          </div>)}
                      </div>}
                  </div>
                </CardContent>
              </Card>

              {/* Quick Links */}
              <Card className="bg-card border-border shadow-md" data-api-unique-id="admindashboardview-rfc77f0e2b7d5bedf-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                <CardHeader className="py-4 border-b border-border/50 bg-accent/20" data-api-unique-id="admindashboardview-r98a92b423b351a4f-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                  <CardTitle className="text-sm font-header font-semibold" data-api-unique-id="admindashboardview-r00e860821c68ffa7-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">Management Console</CardTitle>
                </CardHeader>
                <CardContent className="p-4" data-api-unique-id="admindashboardview-r94f53f09ba0258d9-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                  <nav className="grid grid-cols-1 gap-2" data-api-unique-id="admindashboardview-r49c7f783e9001bc8-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                    <Button variant="secondary" className="justify-between bg-accent/40 hover:bg-accent border border-border text-xs font-header h-10 group" onClick={handlers.navToFleetStatus} data-api-unique-id="admindashboardview-r959908f5fad9dc2c-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                      <span data-api-unique-id="admindashboardview-r8d67321ba7d8e6ec-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">Fleet Management</span>
                      <Car className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-colors" data-api-unique-id="admindashboardview-rfaad618533800d7e-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView" />
                    </Button>
                    <Button variant="secondary" className="justify-between bg-accent/40 hover:bg-accent border border-border text-xs font-header h-10 group" onClick={handlers.navToPendingBookings} data-api-unique-id="admindashboardview-rf7e48337eb794575-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                      <span data-api-unique-id="admindashboardview-r3bfc05672cf30866-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">Pending Reviews</span>
                      <CalendarCheck className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-colors" data-api-unique-id="admindashboardview-r1e4ad32029765d70-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView" />
                    </Button>
                    <Button variant="secondary" className="justify-between bg-accent/40 hover:bg-accent border border-border text-xs font-header h-10 group" onClick={handlers.navToCustomers} data-api-unique-id="admindashboardview-r93be77c1cdf2c4f2-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">
                      <span data-api-unique-id="admindashboardview-r7bbb4ea8baebfff3-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView">Customer CRM</span>
                      <Users className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-colors" data-api-unique-id="admindashboardview-r0a8b9f1dd2404cc3-s186819114" data-api-unique-page-name="src/backend/components/AdminDashboardView" />
                    </Button>
                  </nav>
                </CardContent>
              </Card>
            </aside>
          </div>
        </div>
      </section>
    </div>;
};