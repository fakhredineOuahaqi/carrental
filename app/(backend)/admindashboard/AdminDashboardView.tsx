'use client'

import React from 'react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { 
  Download, 
  RefreshCw, 
  TrendingUp, 
  Car, 
  CalendarCheck, 
  Users, 
  Activity,
  ArrowRight,
  Clock,
  MessageSquare
} from "lucide-react";
import type { AdminDashboardState, AdminDashboardHandlers } from '@/backend/hooks/useAdminDashboard';

interface Props {
  state: AdminDashboardState;
  handlers: AdminDashboardHandlers;
}

export const AdminDashboardView = ({ state, handlers }: Props) => {
  if (state.loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
        <RefreshCw className="w-8 h-8 animate-spin text-primary" />
        <p className="text-muted-foreground font-header text-sm tracking-widest uppercase">Initializing Luxury Fleet Intelligence...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      {/* 1. Page Header Area */}
      <section className="w-full border-b border-border bg-card/30 backdrop-blur-sm" data-controller-name="Header Overview">
        <div className="container mx-auto px-8 py-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-display font-semibold tracking-tight text-foreground">
                Dashboard Overview
              </h1>
              <div className="flex items-center gap-2 mt-1 text-muted-foreground">
                <Clock className="w-4 h-4" />
                <span className="text-sm font-medium">{state.currentDateString}</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button 
                variant="outline" 
                size="sm" 
                className="border-border hover:bg-accent hover:text-accent-foreground transition-all duration-300"
                disabled={state.exporting} 
                onClick={handlers.handleExportReport}
              >
                <Download className="w-4 h-4 mr-2" />
                {state.exporting ? 'Exporting...' : 'Export Report'}
              </Button>
              <Button 
                size="sm" 
                className="bg-primary text-primary-foreground hover:opacity-90 transition-all shadow-xs"
                onClick={handlers.loadDashboardData}
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                Refresh
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. KPI Overview Section */}
      <section className="w-full" data-controller-name="Performance Metrics">
        <div className="container mx-auto px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {/* Revenue Card */}
            <Card 
              className="group cursor-pointer hover:border-primary/50 transition-all duration-500 bg-card border-border"
              onClick={handlers.navToRevenueDetails}
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2 rounded-md bg-primary/10 text-primary">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                  <Badge variant="outline" className="text-[10px] uppercase tracking-wider border-primary/20 text-primary">Completed</Badge>
                </div>
                <p className="text-sm font-header text-muted-foreground mb-1">Total Revenue</p>
                <h3 className="text-2xl font-display font-semibold text-foreground">
                  {state.kpis ? handlers.formatEUR(state.kpis.kpi_total_revenue) : '---'}
                </h3>
                <div className="flex items-center mt-4 text-[11px] text-muted-foreground group-hover:text-primary transition-colors">
                  <span>Analytics details</span>
                  <ArrowRight className="w-3 h-3 ml-1" />
                </div>
              </CardContent>
            </Card>

            {/* Active Rentals */}
            <Card 
              className="group cursor-pointer hover:border-primary/50 transition-all duration-500 bg-card border-border"
              onClick={handlers.navToActiveRentals}
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2 rounded-md bg-primary/10 text-primary">
                    <Activity className="w-5 h-5" />
                  </div>
                  <div className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                </div>
                <p className="text-sm font-header text-muted-foreground mb-1">Active Rentals</p>
                <h3 className="text-2xl font-display font-semibold text-foreground">
                  {state.kpis?.kpi_active_rentals ?? '---'}
                </h3>
                <p className="text-[11px] text-muted-foreground mt-4 line-clamp-1">Vehicles on the road</p>
              </CardContent>
            </Card>

            {/* Total Bookings */}
            <Card 
              className="group cursor-pointer hover:border-primary/50 transition-all duration-500 bg-card border-border"
              onClick={handlers.navToAllBookings}
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2 rounded-md bg-primary/10 text-primary">
                    <CalendarCheck className="w-5 h-5" />
                  </div>
                </div>
                <p className="text-sm font-header text-muted-foreground mb-1">Total Bookings</p>
                <h3 className="text-2xl font-display font-semibold text-foreground">
                  {state.kpis?.kpi_total_bookings ?? '---'}
                </h3>
                <p className="text-[11px] text-muted-foreground mt-4 line-clamp-1">All-time database</p>
              </CardContent>
            </Card>

            {/* Fleet Status */}
            <Card 
              className="group cursor-pointer hover:border-primary/50 transition-all duration-500 bg-card border-border"
              onClick={handlers.navToFleetStatus}
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2 rounded-md bg-primary/10 text-primary">
                    <Car className="w-5 h-5" />
                  </div>
                </div>
                <p className="text-sm font-header text-muted-foreground mb-1">Total Fleet</p>
                <h3 className="text-2xl font-display font-semibold text-foreground">
                  {state.kpis?.kpi_total_cars ?? '---'}
                </h3>
                <div className="flex items-center gap-3 mt-4 text-[10px] uppercase font-semibold tracking-wider">
                  <span className="text-emerald-500">Avail: {state.kpis?.kpi_available_cars ?? 0}</span>
                  <span className="text-muted-foreground">|</span>
                  <span className="text-destructive">Maint: {state.kpis?.kpi_maintenance_cars ?? 0}</span>
                </div>
              </CardContent>
            </Card>

            {/* Customers */}
            <Card 
              className="group cursor-pointer hover:border-primary/50 transition-all duration-500 bg-card border-border"
              onClick={handlers.navToCustomers}
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2 rounded-md bg-primary/10 text-primary">
                    <Users className="w-5 h-5" />
                  </div>
                </div>
                <p className="text-sm font-header text-muted-foreground mb-1">Total Customers</p>
                <h3 className="text-2xl font-display font-semibold text-foreground">
                  {state.kpis?.kpi_total_customers ?? '---'}
                </h3>
                <p className="text-[11px] text-muted-foreground mt-4 line-clamp-1">Registered base</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* 3. Main Operational Content */}
      <section className="w-full" data-controller-name="Operations Console">
        <div className="container mx-auto px-8 pb-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            
            {/* Left Column: Recent Bookings */}
            <div className="lg:col-span-2 space-y-8">
              <Card className="bg-card border-border shadow-md overflow-hidden">
                <CardHeader className="flex flex-row items-center justify-between border-b border-border/50 py-4 px-6 bg-accent/20">
                  <div className="space-y-1">
                    <CardTitle className="text-lg font-header font-semibold">Recent Bookings</CardTitle>
                    <p className="text-xs text-muted-foreground font-body">Real-time update of latest rental requests</p>
                  </div>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="text-primary hover:text-primary hover:bg-primary/10 font-medium text-xs"
                    onClick={handlers.navToAllBookings}
                  >
                    View Registry
                  </Button>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader className="bg-accent/30">
                        <TableRow className="hover:bg-transparent border-border">
                          <TableHead className="w-[120px] text-[10px] uppercase font-bold tracking-widest text-muted-foreground pl-6">Code</TableHead>
                          <TableHead className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground">Client</TableHead>
                          <TableHead className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground">Vehicle</TableHead>
                          <TableHead className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground text-right">Price</TableHead>
                          <TableHead className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground text-center">Status</TableHead>
                          <TableHead className="w-[100px] text-right pr-6"></TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {state.recentBookings.length === 0 ? (
                          <TableRow>
                            <TableCell colSpan={6} className="h-32 text-center text-muted-foreground italic font-body">
                              No recent activity detected in the system.
                            </TableCell>
                          </TableRow>
                        ) : (
                          state.recentBookings.map((booking) => (
                            <TableRow key={booking.booking_id} className="border-border hover:bg-accent/10 transition-colors group">
                              <TableCell className="font-medium text-foreground py-4 pl-6">
                                {booking.booking_bookingCode}
                              </TableCell>
                              <TableCell>
                                <div className="flex flex-col">
                                  <span className="text-sm font-semibold text-foreground line-clamp-1">{booking.member_name || 'Anonymous Client'}</span>
                                  <span className="text-[11px] text-muted-foreground">{booking.member_account}</span>
                                </div>
                              </TableCell>
                              <TableCell>
                                <div className="flex flex-col">
                                  <span className="text-sm font-header text-foreground line-clamp-1">{booking.car_modelName}</span>
                                  <span className="text-[11px] text-muted-foreground">
                                    {handlers.formatDateSafe(booking.booking_pickupDate)} - {handlers.formatDateSafe(booking.booking_returnDate)}
                                  </span>
                                </div>
                              </TableCell>
                              <TableCell className="text-right font-display font-medium text-foreground">
                                {handlers.formatEUR(booking.booking_totalPrice)}
                              </TableCell>
                              <TableCell className="text-center">
                                <Badge 
                                  variant="secondary"
                                  className={`
                                    text-[10px] font-bold px-2 py-0.5 rounded-full
                                    ${booking.booking_status === 'ACTIVE' || booking.booking_status === 'COMPLETED' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' : 
                                      booking.booking_status === 'CANCELLED' ? 'bg-destructive/10 text-destructive border-destructive/20' : 
                                      'bg-amber-500/10 text-amber-500 border-amber-500/20'}
                                  `}
                                >
                                  {state.statusLabels[booking.booking_status]}
                                </Badge>
                              </TableCell>
                              <TableCell className="text-right pr-6">
                                <Button 
                                  variant="ghost" 
                                  size="sm" 
                                  className="h-8 px-2 opacity-0 group-hover:opacity-100 transition-opacity text-primary hover:bg-primary/10"
                                  onClick={() => handlers.navToBookingDetail(booking.booking_id)}
                                >
                                  Review
                                </Button>
                              </TableCell>
                            </TableRow>
                          ))
                        )}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Column: Utilities */}
            <aside className="space-y-6">
              {/* Urgent Inquiries */}
              <Card className="bg-card border-border shadow-md overflow-hidden">
                <CardHeader className="flex flex-row items-center justify-between border-b border-border/50 py-4 bg-accent/20">
                  <div className="flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-primary" />
                    <CardTitle className="text-sm font-header font-semibold">Inquiries</CardTitle>
                    {state.unreadCount > 0 && (
                      <Badge className="bg-destructive text-destructive-foreground hover:bg-destructive text-[10px] h-4 min-w-[1rem] px-1 flex items-center justify-center">
                        {state.unreadCount}
                      </Badge>
                    )}
                  </div>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="h-7 text-[11px] px-2 text-muted-foreground hover:text-primary transition-colors"
                    onClick={handlers.navToAllUnreadInquiries}
                  >
                    View All
                  </Button>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="max-h-[350px] overflow-y-auto custom-scrollbar">
                    {state.unreadInquiries.length === 0 ? (
                      <div className="p-8 text-center">
                        <p className="text-xs text-muted-foreground italic">No pending inquiries.</p>
                      </div>
                    ) : (
                      <div className="divide-y divide-border/50">
                        {state.unreadInquiries.map((inquiry) => (
                          <div 
                            key={inquiry.inquiry_id} 
                            className="p-4 hover:bg-accent/10 cursor-pointer transition-colors group"
                            onClick={() => handlers.navToInquiryDetail(inquiry.inquiry_id)}
                          >
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-xs font-semibold text-foreground group-hover:text-primary transition-colors">{inquiry.inquiry_name}</span>
                              <span className="text-[10px] text-muted-foreground font-body">{handlers.formatDateSafe(inquiry.inquiry_createdAt)}</span>
                            </div>
                            <p className="text-[11px] text-muted-foreground line-clamp-1 leading-relaxed italic">
                              "{inquiry.inquiry_subject}"
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Quick Links */}
              <Card className="bg-card border-border shadow-md">
                <CardHeader className="py-4 border-b border-border/50 bg-accent/20">
                  <CardTitle className="text-sm font-header font-semibold">Management Console</CardTitle>
                </CardHeader>
                <CardContent className="p-4">
                  <nav className="grid grid-cols-1 gap-2">
                    <Button 
                      variant="secondary" 
                      className="justify-between bg-accent/40 hover:bg-accent border border-border text-xs font-header h-10 group"
                      onClick={handlers.navToFleetStatus}
                    >
                      <span>Fleet Management</span>
                      <Car className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-colors" />
                    </Button>
                    <Button 
                      variant="secondary" 
                      className="justify-between bg-accent/40 hover:bg-accent border border-border text-xs font-header h-10 group"
                      onClick={handlers.navToPendingBookings}
                    >
                      <span>Pending Reviews</span>
                      <CalendarCheck className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-colors" />
                    </Button>
                    <Button 
                      variant="secondary" 
                      className="justify-between bg-accent/40 hover:bg-accent border border-border text-xs font-header h-10 group"
                      onClick={handlers.navToCustomers}
                    >
                      <span>Customer CRM</span>
                      <Users className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-colors" />
                    </Button>
                  </nav>
                </CardContent>
              </Card>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
};
