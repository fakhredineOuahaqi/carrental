'use client';

import React from 'react';
import { Plus, Search, RotateCcw, ChevronLeft, ChevronRight, Fuel, Settings2, Users, Euro, Calendar, Trash2, Edit3, ArrowLeft, LayoutGrid, CheckCircle2, Image as ImageIcon, X } from 'lucide-react';
import { CarManagement } from '@/backend/route-params';
import { STATUS_LABELS, TRANSMISSION_LABELS, FUEL_LABELS, type CarManagementState, type CarManagementHandlers } from '@/backend/hooks/useCarManagement';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import EditableImg from '@/@base/EditableImg';
import type { CarStatus, TransmissionType, FuelType } from '@/backend/actions/CarManagement';
interface Props {
  state: CarManagementState;
  handlers: CarManagementHandlers;
}
export const CarManagementView = ({
  state,
  handlers
}: Props) => {
  // View 1: Fleet Inventory List
  const renderList = () => <div className="flex flex-col gap-6" data-api-unique-id="carmanagementview-red976a4fa6b35df1-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
      {/* Header Section */}
      <section data-controller-name="Fleet Overview" className="w-full bg-card/50 border-b border-border" data-api-unique-id="carmanagementview-r5f4bad3874bd7023-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
        <div className="container mx-auto px-8 py-6" data-api-unique-id="carmanagementview-rda47458a64116a73-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4" data-api-unique-id="carmanagementview-r601468378ea4608c-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
            <div className="space-y-1" data-api-unique-id="carmanagementview-r1859323bb35204ca-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
              <div className="flex items-center gap-3" data-api-unique-id="carmanagementview-rd1b79b2d28a0555c-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                <h1 className="text-3xl font-display font-semibold tracking-tight text-foreground" data-api-unique-id="carmanagementview-rc27a5b4dde5a77d2-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">Fleet Management</h1>
                <Badge variant="secondary" className="bg-secondary text-secondary-foreground font-medium px-2.5 py-0.5" data-api-unique-id="carmanagementview-rf06be5a21b0611fd-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                  {state.total} Vehicles
                </Badge>
              </div>
              <p className="text-muted-foreground text-sm font-body" data-api-unique-id="carmanagementview-r0327f396d9954829-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">Manage your luxury vehicle inventory and availability.</p>
            </div>
            <Button onClick={() => handlers.setIsCreating(true)} className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold" data-api-unique-id="carmanagementview-r90f61fbc1c6e6b5c-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
              <Plus className="mr-2 h-4 w-4" data-api-unique-id="carmanagementview-ra3aa27a7bd24b2c4-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" /> Add New Vehicle
            </Button>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section data-controller-name="Inventory Filters" className="w-full" data-api-unique-id="carmanagementview-r12cfe5ec9cf9a648-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
        <div className="container mx-auto px-8" data-api-unique-id="carmanagementview-r151793c9cc451e74-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
          <Card className="bg-card border-border shadow-sm" data-api-unique-id="carmanagementview-r712f0e1f2f14b63a-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
            <CardContent className="p-4" data-api-unique-id="carmanagementview-r571bef848112b3c4-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
              <div className="flex flex-wrap items-center gap-4" data-api-unique-id="carmanagementview-rb2ece6003e60fad7-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                <div className="flex-1 min-w-[240px]" data-api-unique-id="carmanagementview-r1fdafd7bdc82c3de-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                  <Input placeholder="Search by model name..." value={state.tempKeyword} onChange={e => handlers.setTempKeyword(e.target.value)} onKeyDown={e => e.key === 'Enter' && handlers.handleSearch()} className="bg-input border-border focus:ring-primary h-10" data-api-unique-id="carmanagementview-r628c4d105ee5f8bb-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" />
                </div>
                
                <div className="w-[200px]" data-api-unique-id="carmanagementview-r40f62ff01707096a-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                  <Select value={state.params.categoryId} onValueChange={val => CarManagement.navigateToByCategory(handlers.router, {
                  categoryId: val
                })} data-api-unique-id="carmanagementview-r966b823f8fa17aad-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                    <SelectTrigger className="bg-input border-border h-10" data-api-unique-id="carmanagementview-r81bd1a06aa965a46-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                      <SelectValue placeholder="All Categories" data-api-unique-id="carmanagementview-r87ed6f9897f78e12-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" />
                    </SelectTrigger>
                    <SelectContent className="bg-popover border-border rounded-md" data-api-unique-id="carmanagementview-ra0130b0bcc8de7c8-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                      <SelectItem value="all" data-api-unique-id="carmanagementview-r52e01928934de683-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">All Categories</SelectItem>
                      {state.categories.map((c, index) => <SelectItem key={c.value} value={c.value} data-api-unique-id="carmanagementview-r826077b98d2caa60-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" data-api-in-loop="1">{c.label}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>

                <div className="w-[180px]" data-api-unique-id="carmanagementview-r7d6ff0d1d87ac453-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                  <Select value={state.params.status} onValueChange={val => CarManagement.navigateToByStatus(handlers.router, {
                  status: val
                })} data-api-unique-id="carmanagementview-r50fd5b2db6f43fbc-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                    <SelectTrigger className="bg-input border-border h-10" data-api-unique-id="carmanagementview-rce0210d5a5e48ab3-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                      <SelectValue placeholder="All Statuses" data-api-unique-id="carmanagementview-r8680d93c72432fc5-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" />
                    </SelectTrigger>
                    <SelectContent className="bg-popover border-border rounded-md" data-api-unique-id="carmanagementview-r76e10e90dccc9a29-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                      <SelectItem value="all" data-api-unique-id="carmanagementview-r5ad6fa81edbdbb07-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">All Statuses</SelectItem>
                      {Object.entries(STATUS_LABELS).map(([key, label], index) => <SelectItem key={key} value={key} data-api-unique-id="carmanagementview-r7bead44863454c89-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" data-api-in-loop="1">{label}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center gap-2" data-api-unique-id="carmanagementview-re53f93c57fb563ad-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                  <Button onClick={handlers.handleSearch} className="bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-6" data-api-unique-id="carmanagementview-r28270ea0c9dbe482-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                    Search
                  </Button>
                  <Button variant="outline" onClick={handlers.handleResetFilters} className="border-border text-foreground hover:bg-accent hover:text-accent-foreground h-10" data-api-unique-id="carmanagementview-r515e87ad187d2c5c-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                    <RotateCcw className="mr-2 h-4 w-4" data-api-unique-id="carmanagementview-rb23ada3e5b1f4838-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" /> Reset
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Main Data Table */}
      <section data-controller-name="Vehicle Inventory" className="w-full" data-api-unique-id="carmanagementview-rbac49a09291e378b-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
        <div className="container mx-auto px-8 pb-12" data-api-unique-id="carmanagementview-r3baef8e67a99d93f-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
          <Card className="bg-card border-border overflow-hidden" data-api-unique-id="carmanagementview-r88cddc0e75fe1c90-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
            <div className="overflow-x-auto" data-api-unique-id="carmanagementview-r0e702ca01a229db4-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
              <Table className="font-body" data-api-unique-id="carmanagementview-r203cffdfb3ff1f20-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                <TableHeader className="bg-muted/50" data-api-unique-id="carmanagementview-r39aadea9e64531b8-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                  <TableRow className="hover:bg-transparent border-border" data-api-unique-id="carmanagementview-re22c7ad3012781a1-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                    <TableHead className="w-[350px] font-semibold py-4" data-api-unique-id="carmanagementview-r3ed6c86aea8215b8-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">Vehicle Identity</TableHead>
                    <TableHead className="font-semibold py-4" data-api-unique-id="carmanagementview-rce535698fd696886-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">Classification</TableHead>
                    <TableHead className="font-semibold py-4" data-api-unique-id="carmanagementview-ra223b3ad1ebe906f-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">Quick Specs</TableHead>
                    <TableHead className="font-semibold py-4" data-api-unique-id="carmanagementview-r2a65bd9bde88f2d7-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">Economics</TableHead>
                    <TableHead className="font-semibold py-4" data-api-unique-id="carmanagementview-rc2423a5c1d7de7b0-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">Status</TableHead>
                    <TableHead className="text-right font-semibold py-4" data-api-unique-id="carmanagementview-r458deb7f263da5e8-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody data-api-unique-id="carmanagementview-r774db4048e2d29ea-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                  {state.loading ? <TableRow data-api-unique-id="carmanagementview-r360f590e7da1c893-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView"><TableCell colSpan={6} className="h-40 text-center text-muted-foreground" data-api-unique-id="carmanagementview-r5f7f84dd920f84af-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">Loading inventory...</TableCell></TableRow> : state.list.length === 0 ? <TableRow data-api-unique-id="carmanagementview-rf8481f6e0c1d02cc-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView"><TableCell colSpan={6} className="h-40 text-center text-muted-foreground" data-api-unique-id="carmanagementview-r37770ea795a8c1c0-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">No vehicles found matching your filters.</TableCell></TableRow> : state.list.map((car, index) => <TableRow key={car.id} className="hover:bg-accent/30 border-border transition-colors" data-api-unique-id="carmanagementview-r8670ffed2076bc4e-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" data-api-in-loop="1">
                        <TableCell className="py-4" data-api-unique-id="carmanagementview-r8674ca887b0c8d2a-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" data-api-in-loop="1">
                          <div className="flex items-center gap-4" data-api-unique-id="carmanagementview-r46a8dff280330567-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" data-api-in-loop="1">
                            <div className="h-16 w-24 rounded-md overflow-hidden bg-muted border border-border flex-shrink-0" data-api-unique-id="carmanagementview-r887a36fb4d22e42e-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" data-api-in-loop="1">
                              {car.primaryImageUrl ? <EditableImg propKey={`car-thumb-${car.id}`} keywords={car.primaryImageUrl} className="w-full h-full object-cover" data-api-unique-id="carmanagementview-r4b4f7ec2ed5d2920-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" data-api-in-loop="1" /> : <div className="w-full h-full flex items-center justify-center text-muted-foreground" data-api-unique-id="carmanagementview-rebff756960b06777-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" data-api-in-loop="1"><ImageIcon size={20} data-api-unique-id="carmanagementview-r7843f2f33ac2a771-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" data-api-in-loop="1" /></div>}
                            </div>
                            <div className="space-y-0.5" data-api-unique-id="carmanagementview-r3fd559c056b6a45e-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" data-api-in-loop="1">
                              <p className="font-header font-bold text-foreground leading-tight line-clamp-1" data-api-unique-id="carmanagementview-rd135ff925d405f7b-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" data-api-in-loop="1">{car.modelName}</p>
                              <div className="flex items-center text-xs text-muted-foreground gap-1.5" data-api-unique-id="carmanagementview-r542ac3c5fd90f765-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" data-api-in-loop="1">
                                <Calendar className="h-3 w-3" data-api-unique-id="carmanagementview-rcaa673670532f832-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" data-api-in-loop="1" /> {car.year || 'N/A'}
                              </div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell data-api-unique-id="carmanagementview-r513ea9876a950838-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" data-api-in-loop="1">
                          <Badge variant="outline" className="border-border text-muted-foreground font-normal bg-transparent" data-api-unique-id="carmanagementview-ra2dcefdf16b270e5-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" data-api-in-loop="1">
                            {car.categoryName}
                          </Badge>
                        </TableCell>
                        <TableCell data-api-unique-id="carmanagementview-ra6e3b4da766e2f7e-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" data-api-in-loop="1">
                          <div className="grid grid-cols-1 gap-1 text-xs text-foreground/80" data-api-unique-id="carmanagementview-r0f57d4a6801804cc-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" data-api-in-loop="1">
                            <div className="flex items-center gap-2" data-api-unique-id="carmanagementview-r920bb7b7db47ae07-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" data-api-in-loop="1"><Settings2 className="h-3 w-3 text-primary" data-api-unique-id="carmanagementview-r0cae04bbdebf2e15-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" data-api-in-loop="1" /> {TRANSMISSION_LABELS[car.transmission]}</div>
                            <div className="flex items-center gap-2" data-api-unique-id="carmanagementview-r306b5217555935aa-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" data-api-in-loop="1"><Fuel className="h-3 w-3 text-primary" data-api-unique-id="carmanagementview-red0961c79538123f-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" data-api-in-loop="1" /> {FUEL_LABELS[car.fuelType]}</div>
                            <div className="flex items-center gap-2" data-api-unique-id="carmanagementview-rbaffa58f89af1b3f-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" data-api-in-loop="1"><Users className="h-3 w-3 text-primary" data-api-unique-id="carmanagementview-rfe6d4249b9b599e6-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" data-api-in-loop="1" /> {car.seats} Seats</div>
                          </div>
                        </TableCell>
                        <TableCell data-api-unique-id="carmanagementview-r6e53c9109555c40b-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" data-api-in-loop="1">
                          <div className="space-y-0.5" data-api-unique-id="carmanagementview-r12bc87702f7ed980-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" data-api-in-loop="1">
                            <div className="flex items-center text-primary font-bold" data-api-unique-id="carmanagementview-r8c175063401fc134-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" data-api-in-loop="1"><Euro className="h-3.5 w-3.5 mr-0.5" data-api-unique-id="carmanagementview-r01aea149aa48f097-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" data-api-in-loop="1" />{car.dailyRate.toLocaleString()}<span className="text-[10px] text-muted-foreground font-normal ml-1" data-api-unique-id="carmanagementview-r3b1d20b65cd39756-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" data-api-in-loop="1">/day</span></div>
                            <p className="text-[11px] text-muted-foreground" data-api-unique-id="carmanagementview-r0bbf9e2d016d367a-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" data-api-in-loop="1">Deposit: €{car.depositAmount}</p>
                          </div>
                        </TableCell>
                        <TableCell data-api-unique-id="carmanagementview-r34e4202fc2fe578c-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" data-api-in-loop="1">
                          <Badge className={`font-medium ${car.status === 'AVAILABLE' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' : car.status === 'MAINTENANCE' ? 'bg-amber-500/10 text-amber-500 border-amber-500/20' : 'bg-rose-500/10 text-rose-500 border-rose-500/20'}`} data-api-unique-id="carmanagementview-r8b749e6c377b3382-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" data-api-in-loop="1">
                            {STATUS_LABELS[car.status]}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right" data-api-unique-id="carmanagementview-r24ad30248a800358-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" data-api-in-loop="1">
                          <div className="flex justify-end gap-2" data-api-unique-id="carmanagementview-rbdc4d81c8a654709-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" data-api-in-loop="1">
                            <Button variant="ghost" size="sm" onClick={() => CarManagement.navigateToEdit(handlers.router, {
                        carId: car.id
                      })} className="text-muted-foreground hover:text-foreground hover:bg-accent" data-api-unique-id="carmanagementview-r660b0d27aafe9b8f-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" data-api-in-loop="1">
                              <Edit3 className="h-4 w-4" data-api-unique-id="carmanagementview-r9774f0dbdb66d855-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" data-api-in-loop="1" />
                            </Button>
                            <Button variant="ghost" size="sm" onClick={() => handlers.handleDelete(car.id)} disabled={car.hasActiveBookings} className="text-muted-foreground hover:text-destructive hover:bg-destructive/10" data-api-unique-id="carmanagementview-refbf4a1164ada6a1-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" data-api-in-loop="1">
                              <Trash2 className="h-4 w-4" data-api-unique-id="carmanagementview-rd93e75736e073baf-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" data-api-in-loop="1" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>)}
                </TableBody>
              </Table>
            </div>
            
            {/* Pagination */}
            <div className="flex items-center justify-between px-6 py-4 bg-muted/30 border-t border-border" data-api-unique-id="carmanagementview-r60833d8bd1344b8c-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
              <p className="text-sm text-muted-foreground" data-api-unique-id="carmanagementview-rc06262758401c808-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                Showing page <span className="font-semibold text-foreground" data-api-unique-id="carmanagementview-r45806db2525a01b8-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">{state.page}</span>
              </p>
              <div className="flex items-center gap-2" data-api-unique-id="carmanagementview-r7702d0ef482467bb-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                <Button variant="outline" size="sm" disabled={state.page <= 1} onClick={() => handlers.setPage(p => p - 1)} className="border-border hover:bg-accent h-8" data-api-unique-id="carmanagementview-reaf6cfb16243077a-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                  <ChevronLeft className="h-4 w-4 mr-1" data-api-unique-id="carmanagementview-r01010e55148d3a91-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" /> Previous
                </Button>
                <Button variant="outline" size="sm" disabled={state.list.length < state.pageSize} onClick={() => handlers.setPage(p => p + 1)} className="border-border hover:bg-accent h-8" data-api-unique-id="carmanagementview-r992f8c4a7cfb3300-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                  Next <ChevronRight className="h-4 w-4 ml-1" data-api-unique-id="carmanagementview-r6dfd150efb1278a9-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" />
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </div>;

  // View 2: Vehicle Detail Form
  const renderForm = () => {
    if (state.formLoading) return <div className="h-screen flex items-center justify-center bg-background" data-api-unique-id="carmanagementview-r01bf702e299560b0-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
        <div className="text-center space-y-4" data-api-unique-id="carmanagementview-r5060ff5076781b95-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto" data-api-unique-id="carmanagementview-r7d04013d3fb57e58-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView"></div>
          <p className="text-muted-foreground font-body" data-api-unique-id="carmanagementview-r5664211586dea8f8-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">Synchronizing vehicle details...</p>
        </div>
      </div>;
    return <div className="min-h-screen bg-background flex flex-col" data-api-unique-id="carmanagementview-r985ed3aaf48734c4-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
        {/* Sticky Header */}
        <header data-controller-name="Form Action Bar" className="sticky top-0 z-50 w-full bg-card/80 backdrop-blur-md border-b border-border" data-api-unique-id="carmanagementview-rd525ac208a325f50-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
          <div className="container mx-auto px-8 py-4" data-api-unique-id="carmanagementview-r9e65cd49722fcefa-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
            <div className="flex items-center justify-between" data-api-unique-id="carmanagementview-rf69812ad30c1d0b0-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
              <div className="flex items-center gap-4" data-api-unique-id="carmanagementview-rbef7ff66e2034245-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                <Button variant="ghost" size="sm" onClick={handlers.handleCloseForm} className="text-muted-foreground hover:text-foreground" data-api-unique-id="carmanagementview-r9b0e6c19b34f4eb8-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                  <ArrowLeft className="mr-2 h-4 w-4" data-api-unique-id="carmanagementview-r4f70764637e7ef3f-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" /> Back to Fleet
                </Button>
                <Separator orientation="vertical" className="h-6" data-api-unique-id="carmanagementview-rf20e7a28df4a0a6f-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" />
                <h2 className="text-xl font-header font-bold text-foreground" data-api-unique-id="carmanagementview-ra6283973be308819-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                  {state.params.carId ? `Edit: ${state.formData.modelName}` : 'Register New Vehicle'}
                </h2>
              </div>
              <div className="flex items-center gap-3" data-api-unique-id="carmanagementview-r7225e64de96810f8-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                <Button variant="ghost" onClick={handlers.handleCloseForm} className="text-muted-foreground hover:text-foreground" data-api-unique-id="carmanagementview-rc729f433cf02abf8-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                  Cancel
                </Button>
                <Button onClick={handlers.handleSave} disabled={state.saving} className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold px-8 shadow-sm" data-api-unique-id="carmanagementview-rc65356aa0d0ce7e3-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                  {state.saving ? <><div className="animate-spin mr-2 h-4 w-4 border-b-2 border-primary-foreground rounded-full" data-api-unique-id="carmanagementview-r8cddc7bbf384c0a2-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" /> Saving...</> : <><CheckCircle2 className="mr-2 h-4 w-4" data-api-unique-id="carmanagementview-r9599ca8231f923a7-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" /> Save Vehicle</>}
                </Button>
              </div>
            </div>
          </div>
        </header>

        <form onSubmit={e => e.preventDefault()} className="flex-1 overflow-auto" data-api-unique-id="carmanagementview-r72a859b4b5c9fd78-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
          <div className="container mx-auto px-8 py-8" data-api-unique-id="carmanagementview-rd6a4ceec52a2afc6-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" data-api-unique-id="carmanagementview-r6281046756008c48-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
              
              {/* Column A: Content & Media */}
              <div className="lg:col-span-8 space-y-8" data-api-unique-id="carmanagementview-r7f2d893f108776b4-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                
                {/* Basic Details */}
                <Card className="bg-card border-border" data-api-unique-id="carmanagementview-r23a96cf8841c5c40-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                  <CardHeader data-api-unique-id="carmanagementview-r83c1b3109a94b8f3-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                    <CardTitle className="font-header text-lg" data-api-unique-id="carmanagementview-re6943e6943933866-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">Core Information</CardTitle>
                    <CardDescription data-api-unique-id="carmanagementview-r69e430a6881fb44c-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">Primary vehicle identification and descriptive details.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6" data-api-unique-id="carmanagementview-r24af89e7a08c692b-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6" data-api-unique-id="carmanagementview-r6356c37c72e6e97f-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                      <div className="space-y-2" data-api-unique-id="carmanagementview-r4d3aaadb836c2b00-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                        <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider" data-api-unique-id="carmanagementview-r9f93340a22da549b-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">Model Name</label>
                        <Input value={state.formData.modelName} onChange={e => handlers.handleFormFieldChange('modelName', e.target.value)} placeholder="e.g. Porsche 911 Carrera" className="bg-input border-border h-11" data-api-unique-id="carmanagementview-re151e20b252306a4-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" />
                      </div>
                      <div className="space-y-2" data-api-unique-id="carmanagementview-r6e2569550ebf9169-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                        <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider" data-api-unique-id="carmanagementview-ra0666ff0a6fb0f7f-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">URL Slug</label>
                        <Input value={state.formData.slug} onChange={e => handlers.handleFormFieldChange('slug', e.target.value.toLowerCase())} placeholder="porsche-911-carrera" className="bg-input border-border h-11" data-api-unique-id="carmanagementview-r50f794340d31f274-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" />
                      </div>
                    </div>
                    
                    <div className="space-y-2" data-api-unique-id="carmanagementview-r938c847551a2a9bd-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                      <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider" data-api-unique-id="carmanagementview-r2c26bd9f89dd2092-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">Category</label>
                      <Select value={state.formData.categoryId} onValueChange={val => handlers.handleFormFieldChange('categoryId', val)} data-api-unique-id="carmanagementview-r6d34a09a7dc24d31-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                        <SelectTrigger className="bg-input border-border h-11" data-api-unique-id="carmanagementview-r8ee6a5d69a95f7fb-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView"><SelectValue placeholder="Select vehicle category" data-api-unique-id="carmanagementview-r8f30c2859eaed0ad-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" /></SelectTrigger>
                        <SelectContent className="bg-popover border-border" data-api-unique-id="carmanagementview-r2cff7855cfac42ae-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                          {state.categories.map((c, index) => <SelectItem key={c.value} value={c.value} data-api-unique-id="carmanagementview-r94908ecaeb6a66c9-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" data-api-in-loop="1">{c.label}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2" data-api-unique-id="carmanagementview-r7e9a70489270c674-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                      <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider" data-api-unique-id="carmanagementview-r7b39afb44e4751e8-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">Short Headline</label>
                      <Input value={state.formData.shortDescription || ''} onChange={e => handlers.handleFormFieldChange('shortDescription', e.target.value || null)} placeholder="Premium sports car with unmatched performance" className="bg-input border-border h-11" data-api-unique-id="carmanagementview-r99e13eb9e986ce79-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" />
                    </div>

                    <div className="space-y-2" data-api-unique-id="carmanagementview-r045b7541a4cec90f-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                      <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider" data-api-unique-id="carmanagementview-rc64c398b7b5cf082-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">Detailed Description</label>
                      <Textarea rows={6} value={state.formData.description || ''} onChange={e => handlers.handleFormFieldChange('description', e.target.value || null)} placeholder="Detailed technical specifications, history, and unique selling points..." className="bg-input border-border resize-none" data-api-unique-id="carmanagementview-r065289fd8c1e8810-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" />
                    </div>
                  </CardContent>
                </Card>

                {/* Media Management */}
                <Card className="bg-card border-border" data-api-unique-id="carmanagementview-rbfda82d2a1220d80-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                  <CardHeader data-api-unique-id="carmanagementview-r3d1feb49f9742118-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                    <CardTitle className="font-header text-lg" data-api-unique-id="carmanagementview-r0cad14f78c116d56-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">Media & Gallery</CardTitle>
                    <CardDescription data-api-unique-id="carmanagementview-rf71de6fe7187f3f6-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">Visual assets for the vehicle showcase.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-8" data-api-unique-id="carmanagementview-re9470e750f5aef80-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                    <div className="space-y-4" data-api-unique-id="carmanagementview-r8c30c693b564a7c5-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                      <div className="flex items-center justify-between" data-api-unique-id="carmanagementview-r4614752b61e785a1-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                        <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider" data-api-unique-id="carmanagementview-r27db64d0cf3e202f-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">Primary Hero Image</label>
                        <Input type="file" id="primary-upload" className="hidden" accept="image/*" onChange={handlers.handlePrimaryImageUpload} data-api-unique-id="carmanagementview-r220edb25fc3d3bf6-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" />
                        <Button variant="outline" size="sm" asChild className="border-border cursor-pointer" data-api-unique-id="carmanagementview-r67bd3dfe55246b91-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                          <label htmlFor="primary-upload" data-api-unique-id="carmanagementview-refda8e9abccdfe1d-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">Change Image</label>
                        </Button>
                      </div>
                      <div className="relative aspect-video rounded-lg overflow-hidden bg-muted border border-border group" data-api-unique-id="carmanagementview-r480ce52f647d1d31-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                        {state.formData.primaryImageUrl ? <EditableImg propKey="form-primary-preview" keywords={state.formData.primaryImageUrl} needLargeImage description={state.formData.modelName} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" data-api-unique-id="carmanagementview-rc14abd7b538cc3aa-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" /> : <div className="absolute inset-0 flex flex-col items-center justify-center text-muted-foreground gap-2" data-api-unique-id="carmanagementview-r83d89f519a92e969-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                            <ImageIcon size={40} strokeWidth={1.5} data-api-unique-id="carmanagementview-rf847010aa8aa386f-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" />
                            <p className="text-sm" data-api-unique-id="carmanagementview-rde0a9e86ad24bb1c-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">No primary image selected</p>
                          </div>}
                      </div>
                      <Input value={state.formData.primaryImageUrl} onChange={e => handlers.handleFormFieldChange('primaryImageUrl', e.target.value)} placeholder="Primary image URL (https://...)" className="bg-input border-border text-xs" data-api-unique-id="carmanagementview-r4b032e31ee06a25a-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" />
                    </div>

                    <Separator className="bg-border" data-api-unique-id="carmanagementview-r5218747c0c2ca9d7-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" />

                    <div className="space-y-4" data-api-unique-id="carmanagementview-rffa0021a69a012ac-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                      <div className="flex items-center justify-between" data-api-unique-id="carmanagementview-rc08d18d6b63e253b-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                        <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider" data-api-unique-id="carmanagementview-r80a112b3cf346d7d-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">Gallery Collection</label>
                        <Input type="file" id="gallery-upload" className="hidden" accept="image/*" onChange={handlers.handleGalleryUpload} data-api-unique-id="carmanagementview-rb63f7789f509192c-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" />
                        <Button variant="secondary" size="sm" asChild className="bg-secondary text-secondary-foreground cursor-pointer" data-api-unique-id="carmanagementview-rc7cdd5ddd28bd74e-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                          <label htmlFor="gallery-upload" data-api-unique-id="carmanagementview-r2426a519ddc9e54e-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView"><Plus className="mr-2 h-4 w-4" data-api-unique-id="carmanagementview-r537e66a24f384e46-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" /> Add to Gallery</label>
                        </Button>
                      </div>
                      
                      {state.formData.gallery.length > 0 ? <div className="grid grid-cols-2 md:grid-cols-3 gap-4" data-api-unique-id="carmanagementview-r93d4f52c5d21a5d9-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                          {state.formData.gallery.map((img, index) => <div key={index} className="group relative bg-muted rounded-lg border border-border overflow-hidden" data-api-unique-id="carmanagementview-ra225b7cb75482d51-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" data-api-in-loop="1">
                              <div className="aspect-square" data-api-unique-id="carmanagementview-ra23fdf66c5f1ea5b-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" data-api-in-loop="1">
                                <EditableImg propKey={`gallery-${index}`} keywords={img.imageUrl} className="w-full h-full object-cover" data-api-unique-id="carmanagementview-r745ecfcd1c74d856-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" data-api-in-loop="1" />
                              </div>
                              <div className="p-2 space-y-2 bg-card/90" data-api-unique-id="carmanagementview-r9d35cf2d5edd4d5d-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" data-api-in-loop="1">
                                <Input placeholder="Alt text" value={img.altText || ''} onChange={e => handlers.updateGalleryAltText(index, e.target.value)} className="h-7 text-[10px] bg-input border-border px-2" data-api-unique-id="carmanagementview-r8b84bcdb77762278-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" data-api-in-loop="1" />
                                <Button variant="destructive" size="sm" onClick={() => handlers.removeGalleryImage(index)} className="w-full h-7 text-[10px]" data-api-unique-id="carmanagementview-r11ebf8879670be20-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" data-api-in-loop="1">
                                  Remove
                                </Button>
                              </div>
                            </div>)}
                        </div> : <div className="py-12 border-2 border-dashed border-border rounded-lg flex flex-col items-center justify-center text-muted-foreground" data-api-unique-id="carmanagementview-r2a370b893e622fed-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                          <LayoutGrid size={32} strokeWidth={1} data-api-unique-id="carmanagementview-r6fee9dda94ea95b1-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" />
                          <p className="mt-2 text-sm" data-api-unique-id="carmanagementview-rc13ca46b872301c7-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">Gallery is currently empty</p>
                        </div>}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Column B: Settings & Economics */}
              <div className="lg:col-span-4 space-y-8" data-api-unique-id="carmanagementview-r97b5554848f24d2c-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                
                {/* Status & Featured */}
                <Card className="bg-card border-border" data-api-unique-id="carmanagementview-rbae81e71374d5406-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                  <CardContent className="p-6 space-y-6" data-api-unique-id="carmanagementview-r9e82a717b411c5f9-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                    <div className="space-y-2" data-api-unique-id="carmanagementview-r33a320be81afbf35-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                      <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider" data-api-unique-id="carmanagementview-r8ee6069c55ed6b5d-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">Availability Status</label>
                      <Select value={state.formData.status} onValueChange={(val: CarStatus) => handlers.handleFormFieldChange('status', val)} data-api-unique-id="carmanagementview-r37c49de971903a62-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                        <SelectTrigger className="bg-input border-border h-11" data-api-unique-id="carmanagementview-r7a6b6224454b9224-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView"><SelectValue data-api-unique-id="carmanagementview-r7dba2e25f9c0cfa1-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" /></SelectTrigger>
                        <SelectContent className="bg-popover border-border" data-api-unique-id="carmanagementview-rc2a33def1530b4e5-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                          {Object.entries(STATUS_LABELS).map(([key, label], index) => <SelectItem key={key} value={key} data-api-unique-id="carmanagementview-r4e3aef3081433bf8-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" data-api-in-loop="1">{label}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg border border-border" data-api-unique-id="carmanagementview-r7c8d545282aa0935-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                      <div className="space-y-0.5" data-api-unique-id="carmanagementview-r046dd47dba9ec642-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                        <p className="text-sm font-semibold text-foreground" data-api-unique-id="carmanagementview-r450f96dffe4e7a6a-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">Featured</p>
                        <p className="text-xs text-muted-foreground" data-api-unique-id="carmanagementview-rbc9f67549212f4f0-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">Show in hero section</p>
                      </div>
                      <Switch checked={state.formData.featured} onCheckedChange={checked => handlers.handleFormFieldChange('featured', checked)} data-api-unique-id="carmanagementview-r2f0e79444366982e-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" />
                    </div>

                    <div className="space-y-2" data-api-unique-id="carmanagementview-r143cc34dbd0fec96-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                      <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider" data-api-unique-id="carmanagementview-r78d64ae2e475089d-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">Display Order</label>
                      <Input type="number" value={state.formData.sortOrder} onChange={e => handlers.handleFormFieldChange('sortOrder', parseInt(e.target.value) || 0)} className="bg-input border-border h-11" data-api-unique-id="carmanagementview-r7d74f190842bd4b5-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" />
                    </div>
                  </CardContent>
                </Card>

                {/* Economics */}
                <Card className="bg-card border-border" data-api-unique-id="carmanagementview-r2bb3f35c61fcf54e-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                  <CardHeader className="pb-4" data-api-unique-id="carmanagementview-r1d410c0d441fb96d-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                    <CardTitle className="font-header text-lg" data-api-unique-id="carmanagementview-rc72fbad044f8c5c8-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">Pricing & Economics</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4" data-api-unique-id="carmanagementview-re4dadd42bf2cf721-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                    <div className="space-y-2" data-api-unique-id="carmanagementview-re32313848e1f5417-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                      <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider" data-api-unique-id="carmanagementview-r54e129a26141b3bf-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">Daily Rate (€)</label>
                      <Input type="number" step="0.01" value={state.formData.dailyRate} onChange={e => handlers.handleFormFieldChange('dailyRate', parseFloat(e.target.value) || 0)} className="bg-input border-border font-mono" data-api-unique-id="carmanagementview-r12f577b62fdde3bd-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" />
                    </div>
                    <div className="grid grid-cols-2 gap-4" data-api-unique-id="carmanagementview-r8c58009377dd27f5-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                      <div className="space-y-2" data-api-unique-id="carmanagementview-rb2b33a7d428bb0f9-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                        <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider" data-api-unique-id="carmanagementview-r0e8d1f2d488ee92e-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">Weekly Rate (€)</label>
                        <Input type="number" value={state.formData.weeklyRate || ''} onChange={e => handlers.handleFormFieldChange('weeklyRate', e.target.value ? parseFloat(e.target.value) : null)} className="bg-input border-border font-mono" data-api-unique-id="carmanagementview-r9a209478dc26113b-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" />
                      </div>
                      <div className="space-y-2" data-api-unique-id="carmanagementview-rf94c064ad727a9db-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                        <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider" data-api-unique-id="carmanagementview-r216009d070e921ac-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">Monthly (€)</label>
                        <Input type="number" value={state.formData.monthlyRate || ''} onChange={e => handlers.handleFormFieldChange('monthlyRate', e.target.value ? parseFloat(e.target.value) : null)} className="bg-input border-border font-mono" data-api-unique-id="carmanagementview-r84a6b9bf9b54b447-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" />
                      </div>
                    </div>
                    <div className="space-y-2" data-api-unique-id="carmanagementview-rd7f8ca6ee4fe23bc-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                      <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider" data-api-unique-id="carmanagementview-r6de40308b02c5e26-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">Security Deposit (€)</label>
                      <Input type="number" value={state.formData.depositAmount} onChange={e => handlers.handleFormFieldChange('depositAmount', parseFloat(e.target.value) || 0)} className="bg-input border-border font-mono" data-api-unique-id="carmanagementview-rd972885ec26f1b3d-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" />
                    </div>
                  </CardContent>
                </Card>

                {/* Technical Specs */}
                <Card className="bg-card border-border" data-api-unique-id="carmanagementview-rfed637d9cdfd15fa-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                  <CardHeader className="pb-4" data-api-unique-id="carmanagementview-r16791cd1829eba4c-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                    <CardTitle className="font-header text-lg" data-api-unique-id="carmanagementview-r425ab7a941535e96-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">Technical Specifications</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4" data-api-unique-id="carmanagementview-rbfb6af0ce68ebda3-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                    <div className="grid grid-cols-2 gap-4" data-api-unique-id="carmanagementview-rc880b530b25961ca-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                      <div className="space-y-2" data-api-unique-id="carmanagementview-rd40b3deed55b59e1-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                        <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider" data-api-unique-id="carmanagementview-r77a8fefc522ec377-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">Transmission</label>
                        <Select value={state.formData.transmission} onValueChange={(val: TransmissionType) => handlers.handleFormFieldChange('transmission', val)} data-api-unique-id="carmanagementview-r8b1bc463e2076093-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                          <SelectTrigger className="bg-input border-border" data-api-unique-id="carmanagementview-ra242ca9c753866c1-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView"><SelectValue data-api-unique-id="carmanagementview-rb21b536332dee4b5-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" /></SelectTrigger>
                          <SelectContent className="bg-popover border-border" data-api-unique-id="carmanagementview-r5bc1fe0208da571b-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                            {Object.entries(TRANSMISSION_LABELS).map(([key, label], index) => <SelectItem key={key} value={key} data-api-unique-id="carmanagementview-rbb59822c2efd419b-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" data-api-in-loop="1">{label}</SelectItem>)}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2" data-api-unique-id="carmanagementview-r1ff62a38450ec803-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                        <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider" data-api-unique-id="carmanagementview-r586404a9c9c492bb-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">Fuel Type</label>
                        <Select value={state.formData.fuelType} onValueChange={(val: FuelType) => handlers.handleFormFieldChange('fuelType', val)} data-api-unique-id="carmanagementview-rc2282db986e3cc8e-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                          <SelectTrigger className="bg-input border-border" data-api-unique-id="carmanagementview-rf5704a50f742adeb-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView"><SelectValue data-api-unique-id="carmanagementview-r6e02b71a22665ddd-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" /></SelectTrigger>
                          <SelectContent className="bg-popover border-border" data-api-unique-id="carmanagementview-r5cf7ba904ac15498-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                            {Object.entries(FUEL_LABELS).map(([key, label], index) => <SelectItem key={key} value={key} data-api-unique-id="carmanagementview-rd11ad5e7325527c2-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" data-api-in-loop="1">{label}</SelectItem>)}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-2" data-api-unique-id="carmanagementview-r8fb9b14f1255e5b8-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                      <div className="space-y-1" data-api-unique-id="carmanagementview-r967baccfa2a627db-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                        <label className="text-[10px] font-bold text-muted-foreground uppercase" data-api-unique-id="carmanagementview-r26b7e05907a3774f-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">Seats</label>
                        <Input type="number" value={state.formData.seats} onChange={e => handlers.handleFormFieldChange('seats', parseInt(e.target.value) || 0)} className="bg-input border-border h-9" data-api-unique-id="carmanagementview-rfff619bf5e8621e2-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" />
                      </div>
                      <div className="space-y-1" data-api-unique-id="carmanagementview-rd5b011f88675d24b-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                        <label className="text-[10px] font-bold text-muted-foreground uppercase" data-api-unique-id="carmanagementview-rca7f7909939dc5b8-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">Doors</label>
                        <Input type="number" value={state.formData.doors} onChange={e => handlers.handleFormFieldChange('doors', parseInt(e.target.value) || 0)} className="bg-input border-border h-9" data-api-unique-id="carmanagementview-rfbcbc23ed9723131-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" />
                      </div>
                      <div className="space-y-1" data-api-unique-id="carmanagementview-r4ffc29756deadbe3-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                        <label className="text-[10px] font-bold text-muted-foreground uppercase" data-api-unique-id="carmanagementview-r78d611b1d0ca1bef-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">Luggage</label>
                        <Input type="number" value={state.formData.luggage} onChange={e => handlers.handleFormFieldChange('luggage', parseInt(e.target.value) || 0)} className="bg-input border-border h-9" data-api-unique-id="carmanagementview-rdcedbd1ace31355c-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Amenities */}
                <Card className="bg-card border-border" data-api-unique-id="carmanagementview-r4dfa4ba9b0efd74d-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                  <CardHeader className="pb-4" data-api-unique-id="carmanagementview-rd255fdd6b33e8526-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                    <CardTitle className="font-header text-lg" data-api-unique-id="carmanagementview-rb85da6e477b3e898-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">Features & Amenities</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4" data-api-unique-id="carmanagementview-r0663e296a032397a-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                    <div className="flex gap-2" data-api-unique-id="carmanagementview-r7220602996e25449-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                      <Input placeholder="Add feature (e.g. GPS)" value={state.newAmenity} onChange={e => handlers.setNewAmenity(e.target.value)} onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), handlers.addAmenity())} className="bg-input border-border" data-api-unique-id="carmanagementview-r4613e28c9ce9f9f8-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" />
                      <Button type="button" size="sm" onClick={handlers.addAmenity} className="bg-primary text-primary-foreground" data-api-unique-id="carmanagementview-r1721f35ba4fd1d7e-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">Add</Button>
                    </div>
                    <div className="flex flex-wrap gap-2" data-api-unique-id="carmanagementview-re5f708c1d10e74fa-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                      {state.formData.amenitiesJson?.items?.map(item => <Badge key={item} variant="secondary" className="bg-accent text-accent-foreground px-3 py-1 flex items-center gap-2" data-api-unique-id="carmanagementview-rcb751598fed3911e-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
                          {item}
                          <X className="h-3 w-3 cursor-pointer hover:text-destructive" onClick={() => handlers.removeAmenity(item)} data-api-unique-id="carmanagementview-rdfcacf89c8b0143c-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView" />
                        </Badge>)}
                    </div>
                  </CardContent>
                </Card>
              </div>

            </div>
          </div>
        </form>
      </div>;
  };
  return <div className="min-h-screen bg-background font-body text-foreground" data-api-unique-id="carmanagementview-rf2f3d3139859996e-s993080205" data-api-unique-page-name="src/backend/components/CarManagementView">
      {state.isFormOpen ? renderForm() : renderList()}
    </div>;
};