'use client';

import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { CarManagement } from '@/backend/route-params';
import { toast } from "sonner";
import { upload_image_file } from '@/tools/tools';
import type { CarStatus, TransmissionType, FuelType, CategoryOption, CarListItem, CarFormInput, UpdateCarInput, AmenitiesJson, CarGalleryItem } from '@/backend/actions/CarManagement';
import { getCarCategoryOptions, getCarList, getCarDetail, createCar, updateCar, deleteCar } from '@/backend/actions/CarManagement';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";

// ===== 枚举映射 =====
const STATUS_LABELS: Record<CarStatus, string> = {
  AVAILABLE: 'Available',
  UNAVAILABLE: 'Unavailable',
  MAINTENANCE: 'Maintenance'
};
const TRANSMISSION_LABELS: Record<TransmissionType, string> = {
  MANUAL: 'Manual',
  AUTOMATIC: 'Automatic'
};
const FUEL_LABELS: Record<FuelType, string> = {
  PETROL: 'Petrol',
  DIESEL: 'Diesel',
  HYBRID: 'Hybrid',
  ELECTRIC: 'Electric'
};

// ===== Initial States =====
const INITIAL_FORM_STATE: CarFormInput = {
  categoryId: '',
  modelName: '',
  slug: '',
  shortDescription: '',
  description: '',
  primaryImageUrl: '',
  year: null,
  color: '',
  engine: '',
  transmission: 'MANUAL',
  fuelType: 'PETROL',
  seats: 4,
  doors: 4,
  luggage: 2,
  dailyRate: 0,
  weeklyRate: null,
  monthlyRate: null,
  depositAmount: 0,
  minimumAge: 21,
  mileagePolicyText: '',
  fuelPolicyText: '',
  insuranceNote: '',
  driverLicenseRequirement: '',
  amenitiesJson: {
    items: []
  },
  featured: false,
  sortOrder: 0,
  status: 'AVAILABLE',
  gallery: []
};
export default function CarManagementPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const params = useMemo(() => CarManagement.getParams(searchParams), [searchParams]);

  // ===== State: List & Filters =====
  const [list, setList] = useState<CarListItem[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const pageSize = 20;
  const [categories, setCategories] = useState<CategoryOption[]>([]);

  // Search state
  const [tempKeyword, setTempKeyword] = useState('');
  const [appliedKeyword, setAppliedKeyword] = useState('');

  // ===== State: Form =====
  const [isCreating, setIsCreating] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState<CarFormInput>(INITIAL_FORM_STATE);

  // Amenities local input
  const [newAmenity, setNewAmenity] = useState('');
  const isFormOpen = useMemo(() => !!params.carId || isCreating, [params.carId, isCreating]);

  // ===== Effects =====
  useEffect(() => {
    loadCategories();
  }, []);
  useEffect(() => {
    if (!isFormOpen) {
      loadList();
    }
  }, [params.categoryId, params.status, page, appliedKeyword, isFormOpen]);
  useEffect(() => {
    if (params.carId) {
      loadDetail(params.carId);
    } else if (isCreating) {
      setFormData(INITIAL_FORM_STATE);
    }
  }, [params.carId, isCreating]);

  // ===== Data Fetching =====
  const loadCategories = async () => {
    try {
      const data = await getCarCategoryOptions();
      setCategories(data);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to load categories');
    }
  };
  const loadList = async () => {
    setLoading(true);
    try {
      const data = await getCarList({
        keyword: appliedKeyword,
        categoryId: params.categoryId || undefined,
        status: params.status as CarStatus || undefined,
        page,
        pageSize
      });
      setList(data.list);
      setTotal(data.total);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to load cars');
    } finally {
      setLoading(false);
    }
  };
  const loadDetail = async (id: string) => {
    setFormLoading(true);
    try {
      const data = await getCarDetail(id);
      setFormData({
        categoryId: data.categoryId,
        modelName: data.modelName,
        slug: data.slug,
        shortDescription: data.shortDescription,
        description: data.description,
        primaryImageUrl: data.primaryImageUrl,
        year: data.year,
        color: data.color,
        engine: data.engine,
        transmission: data.transmission,
        fuelType: data.fuelType,
        seats: data.seats,
        doors: data.doors,
        luggage: data.luggage,
        dailyRate: data.dailyRate,
        weeklyRate: data.weeklyRate,
        monthlyRate: data.monthlyRate,
        depositAmount: data.depositAmount,
        minimumAge: data.minimumAge,
        mileagePolicyText: data.mileagePolicyText,
        fuelPolicyText: data.fuelPolicyText,
        insuranceNote: data.insuranceNote,
        driverLicenseRequirement: data.driverLicenseRequirement,
        amenitiesJson: data.amenitiesJson || {
          items: []
        },
        featured: data.featured,
        sortOrder: data.sortOrder,
        status: data.status,
        gallery: data.gallery
      });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to load details');
      handleCloseForm();
    } finally {
      setFormLoading(false);
    }
  };

  // ===== Handlers: List =====
  const handleSearch = () => {
    setPage(1);
    setAppliedKeyword(tempKeyword);
  };
  const handleResetFilters = () => {
    setTempKeyword('');
    setAppliedKeyword('');
    setPage(1);
    CarManagement.navigateToDefault(router);
  };
  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this vehicle?')) return;
    try {
      await deleteCar({
        id
      });
      toast.success('Vehicle deleted');
      loadList();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Deletion failed');
    }
  };

  // ===== Handlers: Form =====
  const handleFormFieldChange = <K extends keyof CarFormInput,>(field: K, value: CarFormInput[K]) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };
  const handleCloseForm = () => {
    setIsCreating(false);
    CarManagement.navigateToDefault(router);
  };
  const handleSave = async () => {
    setSaving(true);
    try {
      if (params.carId) {
        const payload: UpdateCarInput = {
          ...formData,
          id: params.carId
        };
        await updateCar(payload);
        toast.success('Vehicle updated');
      } else {
        await createCar(formData);
        toast.success('Vehicle created');
      }
      handleCloseForm();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Save failed');
    } finally {
      setSaving(false);
    }
  };

  // File Upload Helpers
  const handlePrimaryImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const url = await upload_image_file(file);
      handleFormFieldChange('primaryImageUrl', url);
    } catch (error) {
      toast.error('Upload failed');
    }
  };
  const handleGalleryUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const url = await upload_image_file(file);
      const newGallery = [...formData.gallery, {
        imageUrl: url,
        altText: '',
        sortOrder: formData.gallery.length
      }];
      handleFormFieldChange('gallery', newGallery);
    } catch (error) {
      toast.error('Upload failed');
    }
  };
  const removeGalleryImage = (index: number) => {
    const newGallery = formData.gallery.filter((_, i) => i !== index);
    handleFormFieldChange('gallery', newGallery);
  };
  const updateGalleryAltText = (index: number, text: string) => {
    const newGallery = [...formData.gallery];
    newGallery[index].altText = text;
    handleFormFieldChange('gallery', newGallery);
  };

  // Amenities Helpers
  const addAmenity = () => {
    if (!newAmenity.trim()) return;
    const currentItems = formData.amenitiesJson?.items || [];
    if (!currentItems.includes(newAmenity.trim())) {
      handleFormFieldChange('amenitiesJson', {
        items: [...currentItems, newAmenity.trim()]
      });
    }
    setNewAmenity('');
  };
  const removeAmenity = (itemToRemove: string) => {
    const currentItems = formData.amenitiesJson?.items || [];
    handleFormFieldChange('amenitiesJson', {
      items: currentItems.filter(i => i !== itemToRemove)
    });
  };

  // ===== Render functions =====
  const renderList = () => <div data-api-unique-id='carmanagementview-skeleton-with-logic-r0a06aea1950c8d43-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>
      <header data-api-unique-id='carmanagementview-skeleton-with-logic-r1846b2869b7ff4d8-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>
        <h1 data-api-unique-id='carmanagementview-skeleton-with-logic-r0e651808fa8d9677-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>Fleet Management</h1>
        <Badge variant="secondary" data-api-unique-id='carmanagementview-skeleton-with-logic-rc0b5189e0d7de4bc-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>{total} Vehicles</Badge>
        <Button onClick={() => setIsCreating(true)} data-api-unique-id='carmanagementview-skeleton-with-logic-r9967457506c6a43a-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>Add New Vehicle</Button>
      </header>

      <section data-api-unique-id='carmanagementview-skeleton-with-logic-r8abd4873ee871cae-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>
        <div data-api-unique-id='carmanagementview-skeleton-with-logic-r404e7026df17d478-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>
          <Input placeholder="Search by model..." value={tempKeyword} onChange={e => setTempKeyword(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleSearch()} data-api-unique-id='carmanagementview-skeleton-with-logic-r259a0715fb1908ed-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic' />
          <Button onClick={handleSearch} data-api-unique-id='carmanagementview-skeleton-with-logic-r2efdafb9a0a50b1f-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>Search</Button>
        </div>

        <Select value={params.categoryId} onValueChange={val => CarManagement.navigateToByCategory(router, {
        categoryId: val
      })} data-api-unique-id='carmanagementview-skeleton-with-logic-r3b456f6da76b21a3-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>
          <SelectTrigger data-api-unique-id='carmanagementview-skeleton-with-logic-rf3115e24c816fc92-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>
            <SelectValue placeholder="All Categories" data-api-unique-id='carmanagementview-skeleton-with-logic-r6e7f9a221fdac96c-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic' />
          </SelectTrigger>
          <SelectContent data-api-unique-id='carmanagementview-skeleton-with-logic-rb7986448e8dfedea-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>
            {categories.map((c, index) => <SelectItem key={c.value} value={c.value} data-api-unique-id='carmanagementview-skeleton-with-logic-r1abbb68e5c042d2c-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`categories-${index}-label`} data-api-map-var-name='c'>{c.label}</SelectItem>)}
          </SelectContent>
        </Select>

        <Select value={params.status} onValueChange={val => CarManagement.navigateToByStatus(router, {
        status: val
      })} data-api-unique-id='carmanagementview-skeleton-with-logic-r64484d19ae1d61ff-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>
          <SelectTrigger data-api-unique-id='carmanagementview-skeleton-with-logic-rc2d4551d040d7d38-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>
            <SelectValue placeholder="All Statuses" data-api-unique-id='carmanagementview-skeleton-with-logic-r04e24778858d2446-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic' />
          </SelectTrigger>
          <SelectContent data-api-unique-id='carmanagementview-skeleton-with-logic-r170f4e87bc8bd79d-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>
            {Object.entries(STATUS_LABELS).map(([key, label], index) => <SelectItem key={key} value={key} data-api-unique-id='carmanagementview-skeleton-with-logic-r0a39b294e1fb1688-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic' data-api-in-loop='1'>{label}</SelectItem>)}
          </SelectContent>
        </Select>

        <Button variant="outline" onClick={handleResetFilters} data-api-unique-id='carmanagementview-skeleton-with-logic-r732c4778ccd56385-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>Reset Filters</Button>
      </section>

      <main data-api-unique-id='carmanagementview-skeleton-with-logic-raba35a82e3cbfcfb-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>
        {loading ? <p data-api-unique-id='carmanagementview-skeleton-with-logic-r1e5ecbcb32483df1-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>Loading inventory...</p> : list.length === 0 ? <p data-api-unique-id='carmanagementview-skeleton-with-logic-ra6cb939d82c36e5c-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>No vehicles found.</p> : <Table data-api-unique-id='carmanagementview-skeleton-with-logic-rb7cc52fe81daac26-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>
            <TableHeader data-api-unique-id='carmanagementview-skeleton-with-logic-rcea11e6a51fc8ebf-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>
              <TableRow data-api-unique-id='carmanagementview-skeleton-with-logic-rd39781155bed4b0d-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>
                <TableHead data-api-unique-id='carmanagementview-skeleton-with-logic-r389ef5fc919a8d5f-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>Vehicle</TableHead>
                <TableHead data-api-unique-id='carmanagementview-skeleton-with-logic-r651ec70b16f7bb4e-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>Category</TableHead>
                <TableHead data-api-unique-id='carmanagementview-skeleton-with-logic-r2cdcad15d202ad42-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>Specs</TableHead>
                <TableHead data-api-unique-id='carmanagementview-skeleton-with-logic-r212fea7134c99ca8-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>Economics</TableHead>
                <TableHead data-api-unique-id='carmanagementview-skeleton-with-logic-re489f93d17a325ae-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>Status</TableHead>
                <TableHead data-api-unique-id='carmanagementview-skeleton-with-logic-rbc681e38e5a8ee70-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody data-api-unique-id='carmanagementview-skeleton-with-logic-rbf9d9246556b9317-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>
              {list.map((car, index) => <TableRow key={car.id} data-api-unique-id='carmanagementview-skeleton-with-logic-rf5e0c7abba3b36f8-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic' data-api-in-loop='1'>
                  <TableCell data-api-unique-id='carmanagementview-skeleton-with-logic-r760d9c5922303b14-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic' data-api-in-loop='1'>
                    {car.primaryImageUrl ? <img src={car.primaryImageUrl} alt={car.modelName} width={60} height={40} data-api-unique-id='carmanagementview-skeleton-with-logic-r2643693c749ecd07-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic' data-api-in-loop='1' /> : <span data-api-unique-id='carmanagementview-skeleton-with-logic-re47b0c6dfa4f31d3-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic' data-api-in-loop='1'>No Image</span>}
                    <p data-api-unique-id='carmanagementview-skeleton-with-logic-ra3a5ff7d2de1ea1b-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-modelName`} data-api-map-var-name='car'>{car.modelName}</p>
                    <p data-api-unique-id='carmanagementview-skeleton-with-logic-r320124fad45a8906-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic' data-api-in-loop='1'>{car.year || 'N/A'}</p>
                  </TableCell>
                  <TableCell data-api-unique-id='carmanagementview-skeleton-with-logic-r5eb7574ae85d51ac-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-categoryName`} data-api-map-var-name='car'>{car.categoryName}</TableCell>
                  <TableCell data-api-unique-id='carmanagementview-skeleton-with-logic-r4baa126988ec1dae-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic' data-api-in-loop='1'>
                    <p data-api-unique-id='carmanagementview-skeleton-with-logic-r56d1fb116d3c572f-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic' data-api-in-loop='1'>{TRANSMISSION_LABELS[car.transmission]}</p>
                    <p data-api-unique-id='carmanagementview-skeleton-with-logic-r1f2cfc9f873c8010-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic' data-api-in-loop='1'>{FUEL_LABELS[car.fuelType]}</p>
                    <p data-api-unique-id='carmanagementview-skeleton-with-logic-r3a805c1150ff31f2-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-seats`} data-api-map-var-name='car'>{car.seats} Seats</p>
                  </TableCell>
                  <TableCell data-api-unique-id='carmanagementview-skeleton-with-logic-r23061234e2f3ab21-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic' data-api-in-loop='1'>
                    <p data-api-unique-id='carmanagementview-skeleton-with-logic-rcc2c43f577872ddc-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-dailyRate`} data-api-map-var-name='car'>€{car.dailyRate}/day</p>
                    <p data-api-unique-id='carmanagementview-skeleton-with-logic-r2ba96897532d7b46-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-depositAmount`} data-api-map-var-name='car'>Dep: €{car.depositAmount}</p>
                  </TableCell>
                  <TableCell data-api-unique-id='carmanagementview-skeleton-with-logic-r731f3d21b0e3c0cd-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic' data-api-in-loop='1'>
                    <Badge variant={car.status === 'AVAILABLE' ? 'default' : 'secondary'} data-api-unique-id='carmanagementview-skeleton-with-logic-reba556129cc4cb75-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic' data-api-in-loop='1'>
                      {STATUS_LABELS[car.status]}
                    </Badge>
                  </TableCell>
                  <TableCell data-api-unique-id='carmanagementview-skeleton-with-logic-rffefcb2d3f33442a-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic' data-api-in-loop='1'>
                    <Button variant="ghost" onClick={() => CarManagement.navigateToEdit(router, {
                carId: car.id
              })} data-api-unique-id='carmanagementview-skeleton-with-logic-r1c9df86b94f803a8-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic' data-api-in-loop='1'>
                      Edit
                    </Button>
                    <Button variant="destructive" onClick={() => handleDelete(car.id)} disabled={car.hasActiveBookings} data-api-unique-id='carmanagementview-skeleton-with-logic-re263a668aa9993a0-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic' data-api-in-loop='1'>
                      Delete
                    </Button>
                  </TableCell>
                </TableRow>)}
            </TableBody>
          </Table>}
      </main>

      <footer data-api-unique-id='carmanagementview-skeleton-with-logic-rd07fc4936ed45ae1-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>
        <Button disabled={page <= 1} onClick={() => setPage(p => p - 1)} data-api-unique-id='carmanagementview-skeleton-with-logic-rab5e49585e9fde9e-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>
          Previous
        </Button>
        <span data-api-unique-id='carmanagementview-skeleton-with-logic-rfec2affcad4ff3e6-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>Page {page}</span>
        <Button disabled={list.length < pageSize} onClick={() => setPage(p => p + 1)} data-api-unique-id='carmanagementview-skeleton-with-logic-r48995afe6223e6ea-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>
          Next
        </Button>
      </footer>
    </div>;
  const renderForm = () => {
    if (formLoading) return <p data-api-unique-id='carmanagementview-skeleton-with-logic-raf8802243abd99fd-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>Loading vehicle details...</p>;
    return <div data-api-unique-id='carmanagementview-skeleton-with-logic-ra30f62b72a36b06d-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>
        <header data-api-unique-id='carmanagementview-skeleton-with-logic-rddfec58eaa807871-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>
          <Button variant="ghost" onClick={handleCloseForm} data-api-unique-id='carmanagementview-skeleton-with-logic-r9e7ed8d9bdda3fdc-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>Back to Fleet</Button>
          <h2 data-api-unique-id='carmanagementview-skeleton-with-logic-r4efa6b197ea36589-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>{params.carId ? `Edit Vehicle: ${formData.modelName}` : 'Register New Vehicle'}</h2>
          <Button variant="outline" onClick={handleCloseForm} data-api-unique-id='carmanagementview-skeleton-with-logic-rf22b4ffadd474a69-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>Cancel</Button>
          <Button onClick={handleSave} disabled={saving} data-api-unique-id='carmanagementview-skeleton-with-logic-r79c3631913a16bb2-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>
            {saving ? 'Saving...' : 'Save Vehicle'}
          </Button>
        </header>

        <form onSubmit={e => e.preventDefault()} data-api-unique-id='carmanagementview-skeleton-with-logic-r449a55d58f31a122-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>
          <fieldset data-api-unique-id='carmanagementview-skeleton-with-logic-r575fe7486bfed269-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>
            <legend data-api-unique-id='carmanagementview-skeleton-with-logic-re8139cac749c190f-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>Core Information</legend>
            <label data-api-unique-id='carmanagementview-skeleton-with-logic-r6e9dbf95b458dd8a-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>Model Name
              <Input value={formData.modelName} onChange={e => handleFormFieldChange('modelName', e.target.value)} placeholder="e.g. Dacia Duster" data-api-unique-id='carmanagementview-skeleton-with-logic-rf730d754c7a8a934-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic' />
            </label>
            <label data-api-unique-id='carmanagementview-skeleton-with-logic-r847abaf5209fa69f-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>Slug
              <Input value={formData.slug} onChange={e => handleFormFieldChange('slug', e.target.value.toLowerCase())} placeholder="e.g. dacia-duster" data-api-unique-id='carmanagementview-skeleton-with-logic-r1e050deaa90eef38-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic' />
            </label>
            <label data-api-unique-id='carmanagementview-skeleton-with-logic-r1e6eaf4799b9fd23-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>Category
              <Select value={formData.categoryId} onValueChange={val => handleFormFieldChange('categoryId', val)} data-api-unique-id='carmanagementview-skeleton-with-logic-r0837e9adb02aad11-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>
                <SelectTrigger data-api-unique-id='carmanagementview-skeleton-with-logic-rd507c088c79b3422-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'><SelectValue placeholder="Select Category" data-api-unique-id='carmanagementview-skeleton-with-logic-r76572114679d3296-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic' /></SelectTrigger>
                <SelectContent data-api-unique-id='carmanagementview-skeleton-with-logic-r320ac57e832681cc-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>
                  {categories.map((c, index) => <SelectItem key={c.value} value={c.value} data-api-unique-id='carmanagementview-skeleton-with-logic-rc9dc913ceceb24e0-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`categories-${index}-label`} data-api-map-var-name='c'>{c.label}</SelectItem>)}
                </SelectContent>
              </Select>
            </label>
            <label data-api-unique-id='carmanagementview-skeleton-with-logic-ra3f72338fa5c42ba-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>Short Description
              <Input value={formData.shortDescription || ''} onChange={e => handleFormFieldChange('shortDescription', e.target.value || null)} data-api-unique-id='carmanagementview-skeleton-with-logic-r970b4191240fff32-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic' />
            </label>
            <label data-api-unique-id='carmanagementview-skeleton-with-logic-r6a97f1e5e43d555d-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>Detailed Description
              <Textarea value={formData.description || ''} onChange={e => handleFormFieldChange('description', e.target.value || null)} data-api-unique-id='carmanagementview-skeleton-with-logic-r852ffca26cebba48-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic' />
            </label>
          </fieldset>

          <fieldset data-api-unique-id='carmanagementview-skeleton-with-logic-ra74c208fede969b0-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>
            <legend data-api-unique-id='carmanagementview-skeleton-with-logic-rd68c6ffe9b801f0b-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>Media Management</legend>
            <label data-api-unique-id='carmanagementview-skeleton-with-logic-r867b18093598436b-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>Primary Image URL
              <Input value={formData.primaryImageUrl} onChange={e => handleFormFieldChange('primaryImageUrl', e.target.value)} data-api-unique-id='carmanagementview-skeleton-with-logic-r06078fb0cedcd51b-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic' />
            </label>
            <label data-api-unique-id='carmanagementview-skeleton-with-logic-r6779dac2d9748c29-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>Upload Primary Image
              <Input type="file" accept="image/*" onChange={handlePrimaryImageUpload} data-api-unique-id='carmanagementview-skeleton-with-logic-rbddf57e06f365315-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic' />
            </label>
            
            <section data-api-unique-id='carmanagementview-skeleton-with-logic-rc2abaa5fcafee804-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>
              <h3 data-api-unique-id='carmanagementview-skeleton-with-logic-r75fb38bdcf8f7214-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>Gallery</h3>
              <label data-api-unique-id='carmanagementview-skeleton-with-logic-r1f7b69d67daff36f-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>Upload Gallery Image
                <Input type="file" accept="image/*" onChange={handleGalleryUpload} data-api-unique-id='carmanagementview-skeleton-with-logic-racdd9ac12e23d3d1-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic' />
              </label>
              <div data-api-unique-id='carmanagementview-skeleton-with-logic-ra574bccbc53d9adf-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>
                {formData.gallery.map((img, index) => <div key={index} data-api-unique-id='carmanagementview-skeleton-with-logic-r2554d25d05fa2d14-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic' data-api-in-loop='1'>
                    <img src={img.imageUrl} alt={img.altText || 'Gallery'} width={100} height={100} data-api-unique-id='carmanagementview-skeleton-with-logic-rc6370180df25638f-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic' data-api-in-loop='1' />
                    <Input placeholder="Alt text" value={img.altText || ''} onChange={e => updateGalleryAltText(index, e.target.value)} data-api-unique-id='carmanagementview-skeleton-with-logic-r55e1248923a79fc1-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic' data-api-in-loop='1' />
                    <Button variant="destructive" onClick={() => removeGalleryImage(index)} data-api-unique-id='carmanagementview-skeleton-with-logic-r98640154c594726b-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic' data-api-in-loop='1'>Remove</Button>
                  </div>)}
              </div>
            </section>
          </fieldset>

          <fieldset data-api-unique-id='carmanagementview-skeleton-with-logic-rcbabfb57aa270f57-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>
            <legend data-api-unique-id='carmanagementview-skeleton-with-logic-r366624fad0a21e3e-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>Technical Specifications</legend>
            <label data-api-unique-id='carmanagementview-skeleton-with-logic-r7729247dc833b96e-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>Year
              <Input type="number" value={formData.year || ''} onChange={e => handleFormFieldChange('year', e.target.value ? parseInt(e.target.value) : null)} data-api-unique-id='carmanagementview-skeleton-with-logic-rbb423a40019a7443-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic' />
            </label>
            <label data-api-unique-id='carmanagementview-skeleton-with-logic-r57d4946318a2a253-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>Color
              <Input value={formData.color || ''} onChange={e => handleFormFieldChange('color', e.target.value || null)} data-api-unique-id='carmanagementview-skeleton-with-logic-r90b03e447fc5d9bc-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic' />
            </label>
            <label data-api-unique-id='carmanagementview-skeleton-with-logic-re0efff2c20b1c972-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>Engine
              <Input value={formData.engine || ''} onChange={e => handleFormFieldChange('engine', e.target.value || null)} data-api-unique-id='carmanagementview-skeleton-with-logic-r15ccac555d6e7a97-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic' />
            </label>
            <label data-api-unique-id='carmanagementview-skeleton-with-logic-r903a489716cc2bee-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>Transmission
              <Select value={formData.transmission} onValueChange={(val: TransmissionType) => handleFormFieldChange('transmission', val)} data-api-unique-id='carmanagementview-skeleton-with-logic-r5a540ad5888b0059-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>
                <SelectTrigger data-api-unique-id='carmanagementview-skeleton-with-logic-r37ee80101cb52df8-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'><SelectValue data-api-unique-id='carmanagementview-skeleton-with-logic-r4afe02f6fe92ea4e-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic' /></SelectTrigger>
                <SelectContent data-api-unique-id='carmanagementview-skeleton-with-logic-r35414b26b562ad0b-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>
                  {Object.entries(TRANSMISSION_LABELS).map(([key, label], index) => <SelectItem key={key} value={key} data-api-unique-id='carmanagementview-skeleton-with-logic-rd7df55d88b741f09-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic' data-api-in-loop='1'>{label}</SelectItem>)}
                </SelectContent>
              </Select>
            </label>
            <label data-api-unique-id='carmanagementview-skeleton-with-logic-rdb66de6f606ebb5e-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>Fuel Type
              <Select value={formData.fuelType} onValueChange={(val: FuelType) => handleFormFieldChange('fuelType', val)} data-api-unique-id='carmanagementview-skeleton-with-logic-r1b2fcbaf7de34217-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>
                <SelectTrigger data-api-unique-id='carmanagementview-skeleton-with-logic-r52a6dc75bd5728fb-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'><SelectValue data-api-unique-id='carmanagementview-skeleton-with-logic-ra807533aced39fd3-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic' /></SelectTrigger>
                <SelectContent data-api-unique-id='carmanagementview-skeleton-with-logic-rbc96f59820b6b08a-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>
                  {Object.entries(FUEL_LABELS).map(([key, label], index) => <SelectItem key={key} value={key} data-api-unique-id='carmanagementview-skeleton-with-logic-rc292c12cae2c520d-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic' data-api-in-loop='1'>{label}</SelectItem>)}
                </SelectContent>
              </Select>
            </label>
            <label data-api-unique-id='carmanagementview-skeleton-with-logic-r242fb8aa5f0fab71-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>Seats
              <Input type="number" value={formData.seats} onChange={e => handleFormFieldChange('seats', parseInt(e.target.value) || 0)} data-api-unique-id='carmanagementview-skeleton-with-logic-re396c5d572a966d4-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic' />
            </label>
            <label data-api-unique-id='carmanagementview-skeleton-with-logic-r5f9b8420cb634f1a-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>Doors
              <Input type="number" value={formData.doors} onChange={e => handleFormFieldChange('doors', parseInt(e.target.value) || 0)} data-api-unique-id='carmanagementview-skeleton-with-logic-r368c5adc79f59d4b-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic' />
            </label>
            <label data-api-unique-id='carmanagementview-skeleton-with-logic-r0c5a5541ff194493-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>Luggage
              <Input type="number" value={formData.luggage} onChange={e => handleFormFieldChange('luggage', parseInt(e.target.value) || 0)} data-api-unique-id='carmanagementview-skeleton-with-logic-r06dab60d6e530a7f-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic' />
            </label>
          </fieldset>

          <fieldset data-api-unique-id='carmanagementview-skeleton-with-logic-r2232759d119f78b8-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>
            <legend data-api-unique-id='carmanagementview-skeleton-with-logic-re13eaf309d68fc56-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>Pricing & Requirements</legend>
            <label data-api-unique-id='carmanagementview-skeleton-with-logic-r22a5ec9459ca8056-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>Daily Rate (€)
              <Input type="number" step="0.01" value={formData.dailyRate} onChange={e => handleFormFieldChange('dailyRate', parseFloat(e.target.value) || 0)} data-api-unique-id='carmanagementview-skeleton-with-logic-rc8cbc45a7094cee6-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic' />
            </label>
            <label data-api-unique-id='carmanagementview-skeleton-with-logic-redfe27c4607001ae-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>Weekly Rate (€)
              <Input type="number" step="0.01" value={formData.weeklyRate || ''} onChange={e => handleFormFieldChange('weeklyRate', e.target.value ? parseFloat(e.target.value) : null)} data-api-unique-id='carmanagementview-skeleton-with-logic-r173884048c00c529-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic' />
            </label>
            <label data-api-unique-id='carmanagementview-skeleton-with-logic-r75af2ccb9c6a0e72-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>Monthly Rate (€)
              <Input type="number" step="0.01" value={formData.monthlyRate || ''} onChange={e => handleFormFieldChange('monthlyRate', e.target.value ? parseFloat(e.target.value) : null)} data-api-unique-id='carmanagementview-skeleton-with-logic-r85690f9cc7328405-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic' />
            </label>
            <label data-api-unique-id='carmanagementview-skeleton-with-logic-ree46261e0128fbc0-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>Security Deposit (€)
              <Input type="number" step="0.01" value={formData.depositAmount} onChange={e => handleFormFieldChange('depositAmount', parseFloat(e.target.value) || 0)} data-api-unique-id='carmanagementview-skeleton-with-logic-rffae3b27a6a67016-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic' />
            </label>
            <label data-api-unique-id='carmanagementview-skeleton-with-logic-r86b191f99e98943e-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>Minimum Age
              <Input type="number" value={formData.minimumAge} onChange={e => handleFormFieldChange('minimumAge', parseInt(e.target.value) || 0)} data-api-unique-id='carmanagementview-skeleton-with-logic-r1ab94d8ddf246c8e-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic' />
            </label>
          </fieldset>

          <fieldset data-api-unique-id='carmanagementview-skeleton-with-logic-r34d704273ded7c0f-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>
            <legend data-api-unique-id='carmanagementview-skeleton-with-logic-rf3eab93e8ec7f359-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>Terms & Policies</legend>
            <label data-api-unique-id='carmanagementview-skeleton-with-logic-r54498ca1476f415e-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>Mileage Policy
              <Input value={formData.mileagePolicyText || ''} onChange={e => handleFormFieldChange('mileagePolicyText', e.target.value || null)} data-api-unique-id='carmanagementview-skeleton-with-logic-r4b00aacc45526e32-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic' />
            </label>
            <label data-api-unique-id='carmanagementview-skeleton-with-logic-rac07ff538bb763f5-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>Fuel Policy
              <Input value={formData.fuelPolicyText || ''} onChange={e => handleFormFieldChange('fuelPolicyText', e.target.value || null)} data-api-unique-id='carmanagementview-skeleton-with-logic-r277a75ee8c0e1768-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic' />
            </label>
            <label data-api-unique-id='carmanagementview-skeleton-with-logic-r7e2c274c80f32fe5-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>Insurance Note
              <Input value={formData.insuranceNote || ''} onChange={e => handleFormFieldChange('insuranceNote', e.target.value || null)} data-api-unique-id='carmanagementview-skeleton-with-logic-r5bae5c5ae4090e70-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic' />
            </label>
            <label data-api-unique-id='carmanagementview-skeleton-with-logic-r5a6fae59b0e8035f-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>Driver License Requirement
              <Input value={formData.driverLicenseRequirement || ''} onChange={e => handleFormFieldChange('driverLicenseRequirement', e.target.value || null)} data-api-unique-id='carmanagementview-skeleton-with-logic-r6c26832ce1c65c0c-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic' />
            </label>
          </fieldset>

          <fieldset data-api-unique-id='carmanagementview-skeleton-with-logic-r0490d3c69b14e467-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>
            <legend data-api-unique-id='carmanagementview-skeleton-with-logic-r3506d0a262ee6d69-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>Features & Amenities</legend>
            <div data-api-unique-id='carmanagementview-skeleton-with-logic-re675f9d097532022-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>
              <Input placeholder="Add feature (e.g. GPS)" value={newAmenity} onChange={e => setNewAmenity(e.target.value)} onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addAmenity())} data-api-unique-id='carmanagementview-skeleton-with-logic-r6666bbf323c10f1c-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic' />
              <Button type="button" onClick={addAmenity} data-api-unique-id='carmanagementview-skeleton-with-logic-r577c18fd50401d2a-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>Add Feature</Button>
            </div>
            <ul data-api-unique-id='carmanagementview-skeleton-with-logic-r87a67ef6269d2bca-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>
              {formData.amenitiesJson?.items?.map(item => <li key={item} data-api-unique-id='carmanagementview-skeleton-with-logic-rc1f97303d94be5aa-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>
                  {item} <Button variant="ghost" size="sm" onClick={() => removeAmenity(item)} data-api-unique-id='carmanagementview-skeleton-with-logic-r0ffd35bb5b22d057-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>Remove</Button>
                </li>)}
            </ul>
          </fieldset>

          <fieldset data-api-unique-id='carmanagementview-skeleton-with-logic-raae221633bb7c666-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>
            <legend data-api-unique-id='carmanagementview-skeleton-with-logic-rc2c5d0fe314ecf29-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>Status & Visibility</legend>
            <label data-api-unique-id='carmanagementview-skeleton-with-logic-r68035377ec3625e0-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>Status
              <Select value={formData.status} onValueChange={(val: CarStatus) => handleFormFieldChange('status', val)} data-api-unique-id='carmanagementview-skeleton-with-logic-r70d187b4c1128816-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>
                <SelectTrigger data-api-unique-id='carmanagementview-skeleton-with-logic-rf5ccb43a22713fdd-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'><SelectValue data-api-unique-id='carmanagementview-skeleton-with-logic-r862db22aa5438a7a-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic' /></SelectTrigger>
                <SelectContent data-api-unique-id='carmanagementview-skeleton-with-logic-r3e6e96d670186746-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>
                  {Object.entries(STATUS_LABELS).map(([key, label], index) => <SelectItem key={key} value={key} data-api-unique-id='carmanagementview-skeleton-with-logic-r550fa8b9fd710082-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic' data-api-in-loop='1'>{label}</SelectItem>)}
                </SelectContent>
              </Select>
            </label>
            <label data-api-unique-id='carmanagementview-skeleton-with-logic-r4cb5978ba8c28a66-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>
              Featured Vehicle
              <Switch checked={formData.featured} onCheckedChange={checked => handleFormFieldChange('featured', checked)} data-api-unique-id='carmanagementview-skeleton-with-logic-rbdd56aeb6fdfb055-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic' />
            </label>
            <label data-api-unique-id='carmanagementview-skeleton-with-logic-r71d9604d5e002ace-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>Sort Order
              <Input type="number" value={formData.sortOrder} onChange={e => handleFormFieldChange('sortOrder', parseInt(e.target.value) || 0)} data-api-unique-id='carmanagementview-skeleton-with-logic-rc53fd45aa52104ab-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic' />
            </label>
          </fieldset>
        </form>
      </div>;
  };
  return <div data-api-unique-id='carmanagementview-skeleton-with-logic-r90d1180f86bf95bb-s3247591780' data-api-unique-page-name='src/backend/components/CarManagementView_skeleton_with_logic'>
      {isFormOpen ? renderForm() : renderList()}
    </div>;
}