'use client';

import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { LocationManagement } from '@/backend/route-params';
import type { LocationItem, LocationStatus, GetLocationListInput, SaveLocationInput } from '@/backend/actions/LocationManagement';
import { getLocationList, getLocationById, saveLocation, deleteLocation } from '@/backend/actions/LocationManagement';
import { toast } from "sonner";

// Assuming standard shadcn ui component exports available in the environment
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetFooter } from "@/components/ui/sheet";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";

// ===== 枚举映射 =====
const STATUS_LABELS: Record<LocationStatus, string> = {
  ACTIVE: 'Active',
  INACTIVE: 'Inactive'
};

// ===== Types =====
type FormState = {
  location_name: string;
  location_cityName: string;
  location_address: string;
  location_isAirport: boolean;
  location_airportName: string;
  location_airportCode: string;
  location_status: LocationStatus;
  location_imageUrl: string;
  location_description: string;
  location_shortNote: string;
};
const DEFAULT_FORM_STATE: FormState = {
  location_name: '',
  location_cityName: '',
  location_address: '',
  location_isAirport: false,
  location_airportName: '',
  location_airportCode: '',
  location_status: 'ACTIVE',
  location_imageUrl: '',
  location_description: '',
  location_shortNote: ''
};
export default function LocationManagementPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const params = LocationManagement.getParams(searchParams);
  const locationIdParam = params.locationId;
  const statusParam = params.status as LocationStatus | '';

  // ===== State =====
  // List State
  const [locations, setLocations] = useState<LocationItem[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [isLoadingList, setIsLoadingList] = useState(false);

  // Pagination State
  const [page, setPage] = useState(1);
  const pageSize = 20;

  // Search State
  const isComposingRef = useRef(false);
  const [localSearchInput, setLocalSearchInput] = useState('');
  const [appliedKeyword, setAppliedKeyword] = useState('');

  // Drawer State
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [drawerMode, setDrawerMode] = useState<'ADD' | 'EDIT'>('ADD');
  const [formData, setFormData] = useState<FormState>(DEFAULT_FORM_STATE);
  const [isLoadingDetail, setIsLoadingDetail] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // Delete Dialog State
  const [deleteTarget, setDeleteTarget] = useState<LocationItem | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // ===== Handlers =====

  // List Data Fetcher
  const fetchLocations = useCallback(async () => {
    setIsLoadingList(true);
    try {
      const payload: GetLocationListInput = {
        page,
        pageSize,
        keyword: appliedKeyword
      };
      if (statusParam === 'ACTIVE' || statusParam === 'INACTIVE') {
        payload.status = statusParam;
      }
      const res = await getLocationList(payload);
      setLocations(res.list);
      setTotalCount(res.total);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to fetch locations');
    } finally {
      setIsLoadingList(false);
    }
  }, [page, pageSize, appliedKeyword, statusParam]);

  // Effects
  useEffect(() => {
    fetchLocations();
  }, [fetchLocations]);

  // Handle Edit URL Param -> Drawer
  useEffect(() => {
    if (locationIdParam) {
      setDrawerMode('EDIT');
      setIsDrawerOpen(true);
      loadLocationDetail(locationIdParam);
    } else if (drawerMode === 'EDIT' && isDrawerOpen) {
      setIsDrawerOpen(false);
      setFormData(DEFAULT_FORM_STATE);
    }
  }, [locationIdParam]);
  const loadLocationDetail = async (id: string) => {
    setIsLoadingDetail(true);
    try {
      const data = await getLocationById(id);
      setFormData({
        location_name: data.location_name,
        location_cityName: data.location_cityName,
        location_address: data.location_address || '',
        location_isAirport: data.location_isAirport,
        location_airportName: data.location_airportName || '',
        location_airportCode: data.location_airportCode || '',
        location_status: data.location_status,
        location_imageUrl: data.location_imageUrl || '',
        location_description: data.location_description || '',
        location_shortNote: data.location_shortNote || ''
      });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to load details');
      LocationManagement.navigateToDefault(router);
    } finally {
      setIsLoadingDetail(false);
    }
  };

  // UI Interactions
  const handleSearchInputChange = (val: string) => {
    setLocalSearchInput(val);
    if (!isComposingRef.current) {
      setAppliedKeyword(val);
      setPage(1);
    }
  };
  const handleCompositionEnd = () => {
    isComposingRef.current = false;
    setAppliedKeyword(localSearchInput);
    setPage(1);
  };
  const handleStatusFilterChange = (val: string) => {
    const newStatus = val === 'ALL' ? '' : val;
    LocationManagement.navigateToByStatus(router, {
      status: newStatus
    });
    setPage(1);
  };
  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };
  const handleAddClick = () => {
    LocationManagement.navigateToDefault(router);
    setDrawerMode('ADD');
    setFormData(DEFAULT_FORM_STATE);
    setIsDrawerOpen(true);
  };
  const handleEditClick = (id: string) => {
    LocationManagement.navigateToEdit(router, {
      locationId: id
    });
  };
  const handleDrawerOpenChange = (open: boolean) => {
    if (!open) {
      setIsDrawerOpen(false);
      if (locationIdParam) {
        LocationManagement.navigateToDefault(router);
      }
    }
  };
  const handleFormChange = <K extends keyof FormState,>(field: K, value: FormState[K]) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };
  const handleSave = async () => {
    if (!formData.location_name.trim() || !formData.location_cityName.trim()) {
      toast.error('Name and City Name are required.');
      return;
    }
    if (formData.location_isAirport && (!formData.location_airportName.trim() || !formData.location_airportCode.trim())) {
      toast.error('Airport Name and Code are required for airport locations.');
      return;
    }
    setIsSaving(true);
    try {
      const payload: SaveLocationInput = {
        location_id: drawerMode === 'EDIT' ? locationIdParam : undefined,
        location_name: formData.location_name,
        location_cityName: formData.location_cityName,
        location_address: formData.location_address || null,
        location_isAirport: formData.location_isAirport,
        location_airportName: formData.location_airportName || null,
        location_airportCode: formData.location_airportCode || null,
        location_status: formData.location_status,
        location_imageUrl: formData.location_imageUrl || null,
        location_description: formData.location_description || null,
        location_shortNote: formData.location_shortNote || null
      };
      await saveLocation(payload);
      toast.success(drawerMode === 'ADD' ? 'Location added successfully' : 'Location updated successfully');
      handleDrawerOpenChange(false);
      fetchLocations();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to save location');
    } finally {
      setIsSaving(false);
    }
  };
  const handleDeleteClick = (item: LocationItem) => {
    setDeleteTarget(item);
  };
  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    try {
      await deleteLocation({
        location_id: deleteTarget.location_id
      });
      toast.success('Location deleted successfully');
      setDeleteTarget(null);
      fetchLocations();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to delete location');
    } finally {
      setIsDeleting(false);
    }
  };
  const totalPages = useMemo(() => Math.ceil(totalCount / pageSize), [totalCount, pageSize]);

  // ===== Render =====
  return <div data-api-unique-id='locationmanagementview-skeleton-with-logic-rd2a69812cb31a2f1-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'>
      {/* Header Actions */}
      <div data-api-unique-id='locationmanagementview-skeleton-with-logic-rabbd90618dac452e-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'>
        <Select value={statusParam || 'ALL'} onValueChange={handleStatusFilterChange} data-api-unique-id='locationmanagementview-skeleton-with-logic-r90134bee4370fa54-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'>
          <SelectTrigger data-api-unique-id='locationmanagementview-skeleton-with-logic-r3235dc95fd9ae11f-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'>
            <SelectValue placeholder="Filter by Status" data-api-unique-id='locationmanagementview-skeleton-with-logic-r4174b71cf760b24e-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic' />
          </SelectTrigger>
          <SelectContent data-api-unique-id='locationmanagementview-skeleton-with-logic-r8fe60b03ecdd68a7-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'>
            <SelectItem value="ALL" data-api-unique-id='locationmanagementview-skeleton-with-logic-r848890b9fa0bbdbe-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'>All Status</SelectItem>
            <SelectItem value="ACTIVE" data-api-unique-id='locationmanagementview-skeleton-with-logic-r5c32f0897f7d5b5c-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'>{STATUS_LABELS['ACTIVE']}</SelectItem>
            <SelectItem value="INACTIVE" data-api-unique-id='locationmanagementview-skeleton-with-logic-ra9fde99bcf152cd5-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'>{STATUS_LABELS['INACTIVE']}</SelectItem>
          </SelectContent>
        </Select>

        <Input placeholder="Search City or Location..." value={localSearchInput} onChange={e => handleSearchInputChange(e.target.value)} onCompositionStart={() => {
        isComposingRef.current = true;
      }} onCompositionEnd={handleCompositionEnd} data-api-unique-id='locationmanagementview-skeleton-with-logic-r6e335372e56bc13d-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic' />

        <Button onClick={handleAddClick} data-api-unique-id='locationmanagementview-skeleton-with-logic-rea1124046e1b603e-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'>
          + Add Location
        </Button>
      </div>

      {/* Main Table */}
      <Table data-api-unique-id='locationmanagementview-skeleton-with-logic-rbbdcafed8b211efc-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'>
        <TableHeader data-api-unique-id='locationmanagementview-skeleton-with-logic-r7b5574034737fc7b-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'>
          <TableRow data-api-unique-id='locationmanagementview-skeleton-with-logic-rb509341e2375d22b-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'>
            <TableHead data-api-unique-id='locationmanagementview-skeleton-with-logic-r3f82c7e4c7383ddf-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'>Location Details</TableHead>
            <TableHead data-api-unique-id='locationmanagementview-skeleton-with-logic-rc96725661290c2a3-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'>Type</TableHead>
            <TableHead data-api-unique-id='locationmanagementview-skeleton-with-logic-r44cb1e98089aa818-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'>Airport Information</TableHead>
            <TableHead data-api-unique-id='locationmanagementview-skeleton-with-logic-re94487ff8f0c7326-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'>Operational Status</TableHead>
            <TableHead data-api-unique-id='locationmanagementview-skeleton-with-logic-r85605507d49b5c46-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody data-api-unique-id='locationmanagementview-skeleton-with-logic-rfce702043d43bb2d-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'>
          {isLoadingList ? <TableRow data-api-unique-id='locationmanagementview-skeleton-with-logic-rf3add2c49a9fb437-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'>
              <TableCell data-api-unique-id='locationmanagementview-skeleton-with-logic-rb4753d527be95183-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'>Loading...</TableCell>
              <TableCell data-api-unique-id='locationmanagementview-skeleton-with-logic-r5459413ab0996289-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'></TableCell>
              <TableCell data-api-unique-id='locationmanagementview-skeleton-with-logic-r66a7c609bfe759d1-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'></TableCell>
              <TableCell data-api-unique-id='locationmanagementview-skeleton-with-logic-r6c522e8d4f54a1f0-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'></TableCell>
              <TableCell data-api-unique-id='locationmanagementview-skeleton-with-logic-ra8e58bdba7c24ca2-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'></TableCell>
            </TableRow> : locations.length === 0 ? <TableRow data-api-unique-id='locationmanagementview-skeleton-with-logic-r9d2e3580ee9b8501-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'>
              <TableCell data-api-unique-id='locationmanagementview-skeleton-with-logic-r781b25f6430f7d19-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'>No locations found.</TableCell>
              <TableCell data-api-unique-id='locationmanagementview-skeleton-with-logic-r3c2370f88f732ec9-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'></TableCell>
              <TableCell data-api-unique-id='locationmanagementview-skeleton-with-logic-r1fa30579aaa570c4-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'></TableCell>
              <TableCell data-api-unique-id='locationmanagementview-skeleton-with-logic-r5da1082d264b6d8d-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'></TableCell>
              <TableCell data-api-unique-id='locationmanagementview-skeleton-with-logic-rf2188fec96eeb506-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'></TableCell>
            </TableRow> : locations.map((loc, index) => <TableRow key={loc.location_id} data-api-unique-id='locationmanagementview-skeleton-with-logic-r827c0f703ce78139-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic' data-api-in-loop='1'>
                <TableCell data-api-unique-id='locationmanagementview-skeleton-with-logic-r27d5cdbc3f111f88-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic' data-api-in-loop='1'>
                  {loc.location_imageUrl ? <img src={loc.location_imageUrl} alt={loc.location_name} data-api-unique-id='locationmanagementview-skeleton-with-logic-r5c9eb8bef0a30579-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic' data-api-in-loop='1' /> : <span data-api-unique-id='locationmanagementview-skeleton-with-logic-r4bcdeab7dd53dd67-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic' data-api-in-loop='1'>[No Image]</span>}
                  <p data-api-unique-id='locationmanagementview-skeleton-with-logic-r010bc2ee3b3a1ab1-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`locations-${index}-location_name`} data-api-map-var-name='loc'>{loc.location_name}</p>
                  <span data-api-unique-id='locationmanagementview-skeleton-with-logic-r378f4e9d22282e60-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`locations-${index}-location_cityName`} data-api-map-var-name='loc'>{loc.location_cityName}</span>
                  {loc.location_address && <span data-api-unique-id='locationmanagementview-skeleton-with-logic-rc3d74bfc38784512-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`locations-${index}-location_address`} data-api-map-var-name='loc'> - {loc.location_address}</span>}
                </TableCell>
                <TableCell data-api-unique-id='locationmanagementview-skeleton-with-logic-ra4455bdbd3b7a0a7-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic' data-api-in-loop='1'>
                  {loc.location_isAirport ? <span data-api-unique-id='locationmanagementview-skeleton-with-logic-rcc0ef875f1308cd3-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic' data-api-in-loop='1'>Airport Location</span> : <span data-api-unique-id='locationmanagementview-skeleton-with-logic-ra5515dc3968a95c3-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic' data-api-in-loop='1'>City Location</span>}
                </TableCell>
                <TableCell data-api-unique-id='locationmanagementview-skeleton-with-logic-r7da9b8d045bbb74d-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic' data-api-in-loop='1'>
                  {loc.location_isAirport ? <>
                      <p data-api-unique-id='locationmanagementview-skeleton-with-logic-rc0a57682b66faae3-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`locations-${index}-location_airportName`} data-api-map-var-name='loc'>{loc.location_airportName}</p>
                      <span data-api-unique-id='locationmanagementview-skeleton-with-logic-r655d939d57f90a6b-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`locations-${index}-location_airportCode`} data-api-map-var-name='loc'>{loc.location_airportCode}</span>
                    </> : <span data-api-unique-id='locationmanagementview-skeleton-with-logic-re5cc6b65edf840c4-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic' data-api-in-loop='1'>-</span>}
                </TableCell>
                <TableCell data-api-unique-id='locationmanagementview-skeleton-with-logic-re34d79c8d05eeaf9-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic' data-api-in-loop='1'>
                  {STATUS_LABELS[loc.location_status]}
                </TableCell>
                <TableCell data-api-unique-id='locationmanagementview-skeleton-with-logic-rf66586b7d06607ea-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic' data-api-in-loop='1'>
                  <Button variant="outline" onClick={() => handleEditClick(loc.location_id)} data-api-unique-id='locationmanagementview-skeleton-with-logic-r1f77da67766c8d46-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic' data-api-in-loop='1'>
                    Edit
                  </Button>
                  <Button variant="destructive" onClick={() => handleDeleteClick(loc)} data-api-unique-id='locationmanagementview-skeleton-with-logic-r1aed960de652f85c-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic' data-api-in-loop='1'>
                    Delete
                  </Button>
                </TableCell>
              </TableRow>)}
        </TableBody>
      </Table>

      {/* Pagination */}
      {totalPages > 1 && <div data-api-unique-id='locationmanagementview-skeleton-with-logic-rf4a1c59d50a304fd-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'>
          <Button disabled={page <= 1} onClick={() => handlePageChange(page - 1)} data-api-unique-id='locationmanagementview-skeleton-with-logic-rdc43ded2b8ff378d-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'>
            Previous
          </Button>
          <span data-api-unique-id='locationmanagementview-skeleton-with-logic-r8aa2f05428c5fb70-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'>Page {page} of {totalPages}</span>
          <Button disabled={page >= totalPages} onClick={() => handlePageChange(page + 1)} data-api-unique-id='locationmanagementview-skeleton-with-logic-rc5200e3124e822ec-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'>
            Next
          </Button>
        </div>}

      {/* Add / Edit Drawer */}
      <Sheet open={isDrawerOpen} onOpenChange={handleDrawerOpenChange} data-api-unique-id='locationmanagementview-skeleton-with-logic-r2d77b7aeb2192577-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'>
        <SheetContent data-api-unique-id='locationmanagementview-skeleton-with-logic-r26960c2b20dc7c21-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'>
          <SheetHeader data-api-unique-id='locationmanagementview-skeleton-with-logic-r6439339b60dabde4-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'>
            <SheetTitle data-api-unique-id='locationmanagementview-skeleton-with-logic-r4e77d7640d033789-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'>
              {drawerMode === 'ADD' ? 'Add New Location' : 'Edit Location'}
            </SheetTitle>
          </SheetHeader>
          
          {isLoadingDetail ? <div data-api-unique-id='locationmanagementview-skeleton-with-logic-ra94177f9f5175646-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'>Loading details...</div> : <div data-api-unique-id='locationmanagementview-skeleton-with-logic-rf1932c9de04a4f61-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'>
              {/* Core Identification */}
              <div data-api-unique-id='locationmanagementview-skeleton-with-logic-r6ad8792fe73e68c6-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'>
                <p data-api-unique-id='locationmanagementview-skeleton-with-logic-rbfeccc477a858a22-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'>Location Name</p>
                <Input value={formData.location_name} onChange={e => handleFormChange('location_name', e.target.value)} data-api-unique-id='locationmanagementview-skeleton-with-logic-rf72caedb41c1cc0e-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic' />
              </div>
              <div data-api-unique-id='locationmanagementview-skeleton-with-logic-r5cea76151530f67c-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'>
                <p data-api-unique-id='locationmanagementview-skeleton-with-logic-rbc0cfbeacf363917-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'>City Name</p>
                <Input value={formData.location_cityName} onChange={e => handleFormChange('location_cityName', e.target.value)} data-api-unique-id='locationmanagementview-skeleton-with-logic-r3514d577e6bfee5b-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic' />
              </div>
              <div data-api-unique-id='locationmanagementview-skeleton-with-logic-r0eb39b4e2d8e58da-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'>
                <p data-api-unique-id='locationmanagementview-skeleton-with-logic-rc512d2f9d699a406-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'>Address</p>
                <Input value={formData.location_address} onChange={e => handleFormChange('location_address', e.target.value)} data-api-unique-id='locationmanagementview-skeleton-with-logic-r05e77af6f9663dc5-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic' />
              </div>

              {/* Airport Configuration */}
              <div data-api-unique-id='locationmanagementview-skeleton-with-logic-r6daa5384a25a7adb-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'>
                <p data-api-unique-id='locationmanagementview-skeleton-with-logic-rba3381ad8ea333cd-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'>Is Airport Location</p>
                <Switch checked={formData.location_isAirport} onCheckedChange={checked => handleFormChange('location_isAirport', checked)} data-api-unique-id='locationmanagementview-skeleton-with-logic-re2e8696677457d8b-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic' />
              </div>
              
              {formData.location_isAirport && <>
                  <div data-api-unique-id='locationmanagementview-skeleton-with-logic-r47b929c6347639f6-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'>
                    <p data-api-unique-id='locationmanagementview-skeleton-with-logic-r46c88ff42550715d-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'>Airport Name</p>
                    <Input value={formData.location_airportName} onChange={e => handleFormChange('location_airportName', e.target.value)} data-api-unique-id='locationmanagementview-skeleton-with-logic-rc8fb68d67a900d46-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic' />
                  </div>
                  <div data-api-unique-id='locationmanagementview-skeleton-with-logic-r0b126fa3d70451ed-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'>
                    <p data-api-unique-id='locationmanagementview-skeleton-with-logic-rb5ab5beaba8beafa-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'>Airport Code</p>
                    <Input value={formData.location_airportCode} onChange={e => handleFormChange('location_airportCode', e.target.value)} data-api-unique-id='locationmanagementview-skeleton-with-logic-ra449357f33c651ea-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic' />
                  </div>
                </>}

              {/* Media & Content */}
              <div data-api-unique-id='locationmanagementview-skeleton-with-logic-r5fc4185245e2085d-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'>
                <p data-api-unique-id='locationmanagementview-skeleton-with-logic-rcf6c92f45431ab44-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'>Image URL</p>
                <Input value={formData.location_imageUrl} onChange={e => handleFormChange('location_imageUrl', e.target.value)} placeholder="https://..." data-api-unique-id='locationmanagementview-skeleton-with-logic-r43a3db83870a241c-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic' />
              </div>
              <div data-api-unique-id='locationmanagementview-skeleton-with-logic-rf0337cb98c8cdcf2-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'>
                <p data-api-unique-id='locationmanagementview-skeleton-with-logic-re15ce7214cc5fb95-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'>Short Note</p>
                <Input value={formData.location_shortNote} onChange={e => handleFormChange('location_shortNote', e.target.value)} data-api-unique-id='locationmanagementview-skeleton-with-logic-rdc3e24482e32c4c3-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic' />
              </div>
              <div data-api-unique-id='locationmanagementview-skeleton-with-logic-rfdc20ab05c5e7ade-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'>
                <p data-api-unique-id='locationmanagementview-skeleton-with-logic-rf970bd2f06752236-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'>Full Description</p>
                <Textarea value={formData.location_description} onChange={e => handleFormChange('location_description', e.target.value)} data-api-unique-id='locationmanagementview-skeleton-with-logic-r3e577557a34aa7a9-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic' />
              </div>

              {/* Visibility */}
              <div data-api-unique-id='locationmanagementview-skeleton-with-logic-rb7574b5cfe4aae8f-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'>
                <p data-api-unique-id='locationmanagementview-skeleton-with-logic-r670a96d06dcadb3e-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'>Status</p>
                <Select value={formData.location_status} onValueChange={(val: LocationStatus) => handleFormChange('location_status', val)} data-api-unique-id='locationmanagementview-skeleton-with-logic-r821f6280f553a2e4-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'>
                  <SelectTrigger data-api-unique-id='locationmanagementview-skeleton-with-logic-rc356902f9832d2e0-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'>
                    <SelectValue data-api-unique-id='locationmanagementview-skeleton-with-logic-r60f00ae751f4da84-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic' />
                  </SelectTrigger>
                  <SelectContent data-api-unique-id='locationmanagementview-skeleton-with-logic-r93409096c8de3b16-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'>
                    <SelectItem value="ACTIVE" data-api-unique-id='locationmanagementview-skeleton-with-logic-r5d7fa81ddb74ccf2-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'>{STATUS_LABELS['ACTIVE']}</SelectItem>
                    <SelectItem value="INACTIVE" data-api-unique-id='locationmanagementview-skeleton-with-logic-r44b8e93cdc1150f7-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'>{STATUS_LABELS['INACTIVE']}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>}

          <SheetFooter data-api-unique-id='locationmanagementview-skeleton-with-logic-ra1d9262a2a796891-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'>
            <Button variant="outline" onClick={() => handleDrawerOpenChange(false)} data-api-unique-id='locationmanagementview-skeleton-with-logic-r637b529d643f28c8-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'>
              Cancel
            </Button>
            <Button onClick={handleSave} disabled={isSaving || isLoadingDetail} data-api-unique-id='locationmanagementview-skeleton-with-logic-r33ebdf066885c72a-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'>
              Save Location
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>

      {/* Delete Confirmation Dialog */}
      <Dialog open={!!deleteTarget} onOpenChange={open => !open && setDeleteTarget(null)} data-api-unique-id='locationmanagementview-skeleton-with-logic-r5f6402ebdde398a0-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'>
        <DialogContent data-api-unique-id='locationmanagementview-skeleton-with-logic-r935bdc8ef223264e-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'>
          <DialogHeader data-api-unique-id='locationmanagementview-skeleton-with-logic-r9b2138f5f6aa0892-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'>
            <DialogTitle data-api-unique-id='locationmanagementview-skeleton-with-logic-rbcd43aa7b27bde50-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'>Delete Location</DialogTitle>
          </DialogHeader>
          <div data-api-unique-id='locationmanagementview-skeleton-with-logic-rb607d75d7c3b9629-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'>
            <p data-api-unique-id='locationmanagementview-skeleton-with-logic-r740a6579b3584032-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'>Are you sure you want to delete {deleteTarget?.location_name}?</p>
            <p data-api-unique-id='locationmanagementview-skeleton-with-logic-r5581f7bd2c41b2b5-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'>This action cannot be undone. Locations tied to active bookings cannot be deleted.</p>
          </div>
          <DialogFooter data-api-unique-id='locationmanagementview-skeleton-with-logic-r8bcf81e5d66b971f-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'>
            <Button variant="outline" onClick={() => setDeleteTarget(null)} data-api-unique-id='locationmanagementview-skeleton-with-logic-r0208af98c85a68df-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'>
              Cancel
            </Button>
            <Button variant="destructive" onClick={confirmDelete} disabled={isDeleting} data-api-unique-id='locationmanagementview-skeleton-with-logic-r43a023a01ec20a85-s1740078102' data-api-unique-page-name='src/backend/components/LocationManagementView_skeleton_with_logic'>
              Confirm Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>;
}