'use client';

import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { TestimonialManagement } from '@/backend/route-params';
import { getTestimonialList, getTestimonialDetail, createTestimonial, updateTestimonial, deleteTestimonial } from '@/backend/actions/TestimonialManagement';
import type { TestimonialStatus, TestimonialSortBy, TestimonialItem, GetTestimonialListInput, CreateTestimonialInput } from '@/backend/actions/TestimonialManagement';
import { toast } from 'sonner';
import { upload_image_file } from '@/tools/tools';
import { Star, Upload, Pencil, Trash, User, Search, X } from 'lucide-react';

// shadcn components (functional usage only, no styles)
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetFooter } from '@/components/ui/sheet';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';

// ===== Constants & Mappings =====
const STATUS_LABELS: Record<TestimonialStatus, string> = {
  ACTIVE: 'Active',
  INACTIVE: 'Inactive'
};
const SORT_LABELS: Record<TestimonialSortBy, string> = {
  DATE_ADDED: 'Date Added',
  DISPLAY_ORDER: 'Display Order',
  RATING: 'Rating'
};
type FormFields = {
  customerName: string;
  photoUrl: string | null;
  travelerType: string;
  rating: number;
  quote: string;
  displayOrder: number;
  status: TestimonialStatus;
};
const DEFAULT_FORM_FIELDS: FormFields = {
  customerName: '',
  photoUrl: null,
  travelerType: '',
  rating: 5,
  quote: '',
  displayOrder: 0,
  status: 'ACTIVE'
};
export default function TestimonialManagementPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const params = TestimonialManagement.getParams(searchParams);

  // ===== Local State =====
  const [list, setList] = useState<TestimonialItem[]>([]);
  const [total, setTotal] = useState(0);
  const [isLoadingList, setIsLoadingList] = useState(false);
  const [isLoadingForm, setIsLoadingForm] = useState(false);

  // List Filters & Pagination
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [sortBy, setSortBy] = useState<TestimonialSortBy>('DATE_ADDED');

  // Search Input State (IME handling - Scenario A)
  const isSearchComposing = useRef(false);
  const [searchInput, setSearchInput] = useState('');
  const [activeKeyword, setActiveKeyword] = useState('');

  // Form State
  const [isAdding, setIsAdding] = useState(false);
  const [formFields, setFormFields] = useState<FormFields>(DEFAULT_FORM_FIELDS);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Derived state
  const isEditing = Boolean(params.testimonialId);
  const isFormOpen = isAdding || isEditing;

  // ===== Handlers =====

  // List Handlers
  const handleSearchChange = (val: string) => {
    setSearchInput(val);
    if (!isSearchComposing.current) {
      setActiveKeyword(val);
      setPage(1);
    }
  };
  const handleSearchCompositionEnd = () => {
    isSearchComposing.current = false;
    setActiveKeyword(searchInput);
    setPage(1);
  };
  const handleStatusFilterChange = (val: string) => {
    setPage(1);
    if (val === 'ALL') {
      TestimonialManagement.navigateToDefault(router);
    } else {
      TestimonialManagement.navigateToByStatus(router, {
        status: val
      });
    }
  };
  const handleSortChange = (val: string) => {
    setSortBy(val as TestimonialSortBy);
    setPage(1);
  };

  // Form Handlers
  const handleCloseForm = () => {
    setIsAdding(false);
    setFormFields(DEFAULT_FORM_FIELDS);
    if (isEditing) {
      if (params.status) {
        TestimonialManagement.navigateToByStatus(router, {
          status: params.status
        });
      } else {
        TestimonialManagement.navigateToDefault(router);
      }
    }
  };
  const handleFormFieldChange = <K extends keyof FormFields,>(field: K, value: FormFields[K]) => {
    setFormFields(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Scenario B form field composition handlers (just standard input, no side effects)
  const handleTextInputChange = (field: keyof FormFields, value: string) => {
    handleFormFieldChange(field, value);
  };
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const url = await upload_image_file(file);
      handleFormFieldChange('photoUrl', url);
      toast.success('Image uploaded successfully');
    } catch (error: any) {
      toast.error(error.message || 'Image upload failed');
    }
  };
  const handleSave = async () => {
    if (!formFields.customerName.trim() || !formFields.travelerType.trim() || !formFields.quote.trim()) {
      toast.error('Please fill in all required fields (Name, Type, Quote)');
      return;
    }
    setIsSubmitting(true);
    try {
      if (isEditing) {
        await updateTestimonial({
          id: params.testimonialId,
          ...formFields
        });
        toast.success('Testimonial updated successfully');
      } else {
        await createTestimonial(formFields);
        toast.success('Testimonial created successfully');
      }
      handleCloseForm();
      fetchList();
    } catch (error: any) {
      toast.error(error.message || 'Failed to save testimonial');
    } finally {
      setIsSubmitting(false);
    }
  };
  const handleDelete = async () => {
    if (!params.testimonialId) return;
    if (!window.confirm('Are you sure you want to delete this testimonial?')) return;
    setIsSubmitting(true);
    try {
      await deleteTestimonial({
        id: params.testimonialId
      });
      toast.success('Testimonial deleted successfully');
      handleCloseForm();
      fetchList();
    } catch (error: any) {
      toast.error(error.message || 'Failed to delete testimonial');
    } finally {
      setIsSubmitting(false);
    }
  };

  // ===== Effects =====

  const fetchList = useCallback(async () => {
    setIsLoadingList(true);
    try {
      const input: GetTestimonialListInput = {
        keyword: activeKeyword,
        status: params.status ? params.status as TestimonialStatus : undefined,
        sortBy,
        page,
        pageSize
      };
      const result = await getTestimonialList(input);
      setList(result.list);
      setTotal(result.total);
    } catch (error: any) {
      toast.error(error.message || 'Failed to fetch list');
    } finally {
      setIsLoadingList(false);
    }
  }, [activeKeyword, params.status, sortBy, page, pageSize]);
  useEffect(() => {
    fetchList();
  }, [fetchList]);
  useEffect(() => {
    if (params.testimonialId) {
      setIsLoadingForm(true);
      getTestimonialDetail({
        id: params.testimonialId
      }).then(result => {
        if (result.testimonial) {
          setFormFields({
            customerName: result.testimonial.customerName,
            photoUrl: result.testimonial.photoUrl,
            travelerType: result.testimonial.travelerType,
            rating: result.testimonial.rating,
            quote: result.testimonial.quote,
            displayOrder: result.testimonial.displayOrder,
            status: result.testimonial.status
          });
        } else {
          toast.error('Testimonial not found');
          handleCloseForm();
        }
      }).catch(error => {
        toast.error(error.message || 'Failed to fetch detail');
        handleCloseForm();
      }).finally(() => {
        setIsLoadingForm(false);
      });
    } else {
      if (!isAdding) {
        setFormFields(DEFAULT_FORM_FIELDS);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.testimonialId]);

  // ===== Render Helpers =====
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  /* Extracted array: _items */
  const _items = [1, 2, 3, 4, 5];
  /* Extracted array: _items2 */
  const _items2 = [1, 2, 3, 4, 5];
  return <div data-api-unique-id='testimonialmanagementview-skeleton-with-logic-r344e2e61789cabb6-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>
      {/* 1. Page Header Section */}
      <header data-api-unique-id='testimonialmanagementview-skeleton-with-logic-rc904221ca73986f8-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>
        <div data-api-unique-id='testimonialmanagementview-skeleton-with-logic-rd3a13f1a4fdce72f-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>
          <h1 data-api-unique-id='testimonialmanagementview-skeleton-with-logic-rd993f338b73a7dff-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>Testimonial Management</h1>
          <p data-api-unique-id='testimonialmanagementview-skeleton-with-logic-rafb039c40b598850-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>Manage customer reviews and control frontend visibility</p>
        </div>
        <div data-api-unique-id='testimonialmanagementview-skeleton-with-logic-rbf209094151367d9-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>
          <Button onClick={() => setIsAdding(true)} data-api-unique-id='testimonialmanagementview-skeleton-with-logic-r00d6f06d09b92c68-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>Add New Testimonial</Button>
        </div>
      </header>

      {/* 2. Main Content Workspace */}
      <main data-api-unique-id='testimonialmanagementview-skeleton-with-logic-r2ab0de62edd43ce8-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>
        {/* Column A: Left Pane - List View */}
        <div data-api-unique-id='testimonialmanagementview-skeleton-with-logic-r5847d1bf3eb64f5f-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>
          {/* Filter & Control Bar */}
          <div data-api-unique-id='testimonialmanagementview-skeleton-with-logic-r7b0dc8bd07e96026-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>
            <Input placeholder="Search by Customer Name" value={searchInput} onChange={e => handleSearchChange(e.target.value)} onCompositionStart={() => isSearchComposing.current = true} onCompositionEnd={handleSearchCompositionEnd} data-api-unique-id='testimonialmanagementview-skeleton-with-logic-rabe676d4c5738cd4-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic' />
            <Select value={params.status || 'ALL'} onValueChange={handleStatusFilterChange} data-api-unique-id='testimonialmanagementview-skeleton-with-logic-rd62fc8b5a943f100-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>
              <SelectTrigger data-api-unique-id='testimonialmanagementview-skeleton-with-logic-r88a99ddd9f9ae102-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>
                <SelectValue placeholder="Status Filter" data-api-unique-id='testimonialmanagementview-skeleton-with-logic-rdc754a7e8eba3987-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic' />
              </SelectTrigger>
              <SelectContent data-api-unique-id='testimonialmanagementview-skeleton-with-logic-r6c9abe0cb6c582c3-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>
                <SelectItem value="ALL" data-api-unique-id='testimonialmanagementview-skeleton-with-logic-r3fb2f7b079b8835d-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>All Status</SelectItem>
                <SelectItem value="ACTIVE" data-api-unique-id='testimonialmanagementview-skeleton-with-logic-r8a014c1d471d8b72-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>{STATUS_LABELS['ACTIVE']}</SelectItem>
                <SelectItem value="INACTIVE" data-api-unique-id='testimonialmanagementview-skeleton-with-logic-r15504ef9695eea8e-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>{STATUS_LABELS['INACTIVE']}</SelectItem>
              </SelectContent>
            </Select>
            <Select value={sortBy} onValueChange={handleSortChange} data-api-unique-id='testimonialmanagementview-skeleton-with-logic-r8bae2b8fbae10699-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>
              <SelectTrigger data-api-unique-id='testimonialmanagementview-skeleton-with-logic-ree63efd2dd383bba-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>
                <SelectValue placeholder="Sort By" data-api-unique-id='testimonialmanagementview-skeleton-with-logic-r780ac499d95698a9-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic' />
              </SelectTrigger>
              <SelectContent data-api-unique-id='testimonialmanagementview-skeleton-with-logic-r9b136e8830076cf6-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>
                {Object.entries(SORT_LABELS).map(([key, label], index) => <SelectItem key={key} value={key} data-api-unique-id='testimonialmanagementview-skeleton-with-logic-r7d2d397e7f530ac9-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic' data-api-in-loop='1'>{label}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>

          {/* Data Table */}
          <div data-api-unique-id='testimonialmanagementview-skeleton-with-logic-recf5384ab255ea2a-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>
            <Table data-api-unique-id='testimonialmanagementview-skeleton-with-logic-r488418b23566f032-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>
              <TableHeader data-api-unique-id='testimonialmanagementview-skeleton-with-logic-r923ce90deeac6c01-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>
                <TableRow data-api-unique-id='testimonialmanagementview-skeleton-with-logic-r51529d2a33cba86f-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>
                  <TableHead data-api-unique-id='testimonialmanagementview-skeleton-with-logic-r15ad9a8fc49f214b-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>Customer</TableHead>
                  <TableHead data-api-unique-id='testimonialmanagementview-skeleton-with-logic-r7ca505d8540ce5dd-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>Traveler Type</TableHead>
                  <TableHead data-api-unique-id='testimonialmanagementview-skeleton-with-logic-rad2c0f727476937c-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>Rating</TableHead>
                  <TableHead data-api-unique-id='testimonialmanagementview-skeleton-with-logic-r803e060693f8c1a4-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>Status</TableHead>
                  <TableHead data-api-unique-id='testimonialmanagementview-skeleton-with-logic-r8cbd9ff0cf59d6cd-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody data-api-unique-id='testimonialmanagementview-skeleton-with-logic-rf6ddb7ab7e7bf0a9-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>
                {isLoadingList ? <TableRow data-api-unique-id='testimonialmanagementview-skeleton-with-logic-r00b925c66a7943fb-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>
                    <TableCell colSpan={5} data-api-unique-id='testimonialmanagementview-skeleton-with-logic-rfd069a10d28380fa-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>Loading testimonials...</TableCell>
                  </TableRow> : list.length === 0 ? <TableRow data-api-unique-id='testimonialmanagementview-skeleton-with-logic-r93ef108733be085d-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>
                    <TableCell colSpan={5} data-api-unique-id='testimonialmanagementview-skeleton-with-logic-rf48798470bb3f77f-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>
                      <div data-api-unique-id='testimonialmanagementview-skeleton-with-logic-rbf3a1d94679cfdf8-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>
                        <Search data-api-unique-id='testimonialmanagementview-skeleton-with-logic-r1e4044349b611f67-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic' />
                        <p data-api-unique-id='testimonialmanagementview-skeleton-with-logic-r2d4fae350654585c-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>No testimonials found</p>
                      </div>
                    </TableCell>
                  </TableRow> : list.map((item, index) => <TableRow key={item.id} data-api-unique-id='testimonialmanagementview-skeleton-with-logic-r45ea351c4b0f1ef5-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic' data-api-in-loop='1'>
                      <TableCell data-api-unique-id='testimonialmanagementview-skeleton-with-logic-r9b5c488aea13208c-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic' data-api-in-loop='1'>
                        <div data-api-unique-id='testimonialmanagementview-skeleton-with-logic-r30165d24672abd72-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic' data-api-in-loop='1'>
                          {item.photoUrl ? <img src={item.photoUrl} alt={item.customerName} data-api-unique-id='testimonialmanagementview-skeleton-with-logic-r7c1335a0235f01ce-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic' data-api-in-loop='1' /> : <User data-api-unique-id='testimonialmanagementview-skeleton-with-logic-rc5392e652d809f74-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic' data-api-in-loop='1' />}
                          <span data-api-unique-id='testimonialmanagementview-skeleton-with-logic-r3adab4f1e5c2d90e-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-customerName`} data-api-map-var-name='item'>{item.customerName}</span>
                        </div>
                      </TableCell>
                      <TableCell data-api-unique-id='testimonialmanagementview-skeleton-with-logic-r5762cb887d9a757a-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-travelerType`} data-api-map-var-name='item'>{item.travelerType}</TableCell>
                      <TableCell data-api-unique-id='testimonialmanagementview-skeleton-with-logic-rc5aa6ab6d02b80f6-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic' data-api-in-loop='1'>
                        <div data-api-unique-id='testimonialmanagementview-skeleton-with-logic-r7866441cdc599b8c-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic' data-api-in-loop='1'>
                          {_items.map((star, index1) => <Star key={star} fill={item.rating >= star ? 'currentColor' : 'none'} data-api-unique-id='testimonialmanagementview-skeleton-with-logic-r454f3c4264bc5b24-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic' data-api-in-loop='1' />)}
                        </div>
                      </TableCell>
                      <TableCell data-api-unique-id='testimonialmanagementview-skeleton-with-logic-r02433dd2ee401db4-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic' data-api-in-loop='1'>
                        <Badge variant={item.status === 'ACTIVE' ? 'default' : 'secondary'} data-api-unique-id='testimonialmanagementview-skeleton-with-logic-r8395c2f58fa5c3e1-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic' data-api-in-loop='1'>
                          {STATUS_LABELS[item.status]}
                        </Badge>
                      </TableCell>
                      <TableCell data-api-unique-id='testimonialmanagementview-skeleton-with-logic-r1d25054e2dd3f24a-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic' data-api-in-loop='1'>
                        <Button variant="ghost" size="icon" onClick={() => TestimonialManagement.navigateToEdit(router, {
                    testimonialId: item.id
                  })} data-api-unique-id='testimonialmanagementview-skeleton-with-logic-rd93afde9869d7341-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic' data-api-in-loop='1'>
                          <Pencil data-api-unique-id='testimonialmanagementview-skeleton-with-logic-r3cc40f8effd9fbcd-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic' data-api-in-loop='1' />
                        </Button>
                      </TableCell>
                    </TableRow>)}
              </TableBody>
            </Table>
          </div>

          {/* Pagination */}
          <div data-api-unique-id='testimonialmanagementview-skeleton-with-logic-r170c39bca9aca7ac-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>
            <Button variant="outline" disabled={page === 1 || isLoadingList} onClick={() => setPage(p => Math.max(1, p - 1))} data-api-unique-id='testimonialmanagementview-skeleton-with-logic-r6371b5ce7bb6d6cd-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>
              Previous
            </Button>
            <span data-api-unique-id='testimonialmanagementview-skeleton-with-logic-rec0315884aa491b8-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>Page {page} of {totalPages}</span>
            <Button variant="outline" disabled={page >= totalPages || isLoadingList} onClick={() => setPage(p => Math.min(totalPages, p + 1))} data-api-unique-id='testimonialmanagementview-skeleton-with-logic-r3295a832a5cd01d9-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>
              Next
            </Button>
          </div>
        </div>

        {/* Column B: Right Pane - Inspector & Form Panel */}
        <Sheet open={isFormOpen} onOpenChange={open => !open && handleCloseForm()} data-api-unique-id='testimonialmanagementview-skeleton-with-logic-rbbcd92d7cd9adc1a-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>
          <SheetContent side="right" data-api-unique-id='testimonialmanagementview-skeleton-with-logic-r5e652f118bddfd3c-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>
            <SheetHeader data-api-unique-id='testimonialmanagementview-skeleton-with-logic-r6e518321c6dd3d69-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>
              <SheetTitle data-api-unique-id='testimonialmanagementview-skeleton-with-logic-rfafc78fd56d81d07-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>{isEditing ? 'Edit Testimonial' : 'New Testimonial'}</SheetTitle>
            </SheetHeader>
            
            {isLoadingForm ? <div data-api-unique-id='testimonialmanagementview-skeleton-with-logic-rf56d5650286fd806-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>Loading details...</div> : <div data-api-unique-id='testimonialmanagementview-skeleton-with-logic-r82ac3603d69f5e21-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>
                {/* Media Section */}
                <div data-api-unique-id='testimonialmanagementview-skeleton-with-logic-r7f21b12214f0fb92-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>
                  <Label data-api-unique-id='testimonialmanagementview-skeleton-with-logic-r9bf2e0db8ae1ed28-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>Customer Photo (Avatar)</Label>
                  <div data-api-unique-id='testimonialmanagementview-skeleton-with-logic-r62022214e16bbac7-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>
                    {formFields.photoUrl ? <div data-api-unique-id='testimonialmanagementview-skeleton-with-logic-r9b3c7bb6c7ff418e-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>
                        <img src={formFields.photoUrl} alt="Avatar Preview" data-api-unique-id='testimonialmanagementview-skeleton-with-logic-r6fe8c677c6b1699f-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic' />
                        <Button variant="ghost" size="icon" onClick={() => handleFormFieldChange('photoUrl', null)} data-api-unique-id='testimonialmanagementview-skeleton-with-logic-rc2530ab3aaba62a4-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>
                          <X data-api-unique-id='testimonialmanagementview-skeleton-with-logic-r33a0dbdf066a1ce0-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic' />
                        </Button>
                      </div> : <User data-api-unique-id='testimonialmanagementview-skeleton-with-logic-r3f66245e3bd13301-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic' />}
                    <Input type="file" accept="image/*" onChange={handleImageUpload} disabled={isSubmitting} data-api-unique-id='testimonialmanagementview-skeleton-with-logic-r4a184a11b522180f-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic' />
                  </div>
                </div>

                {/* Customer Details Group */}
                <div data-api-unique-id='testimonialmanagementview-skeleton-with-logic-rda874e16b673ccc4-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>
                  <Label data-api-unique-id='testimonialmanagementview-skeleton-with-logic-raa6a3cefe042c709-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>Customer Name</Label>
                  <Input value={formFields.customerName} onChange={e => handleTextInputChange('customerName', e.target.value)} disabled={isSubmitting} placeholder="e.g. John Doe" data-api-unique-id='testimonialmanagementview-skeleton-with-logic-rdd3ccb3a83fbbfaa-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic' />
                </div>
                <div data-api-unique-id='testimonialmanagementview-skeleton-with-logic-r0d5eb70b9fe32fb1-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>
                  <Label data-api-unique-id='testimonialmanagementview-skeleton-with-logic-r3e71309abb320c0f-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>Traveler Type</Label>
                  <Input value={formFields.travelerType} onChange={e => handleTextInputChange('travelerType', e.target.value)} disabled={isSubmitting} placeholder="e.g. Solo, Family, Business" data-api-unique-id='testimonialmanagementview-skeleton-with-logic-rfc31ca10f5ef656e-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic' />
                </div>

                {/* Feedback & Rating Group */}
                <div data-api-unique-id='testimonialmanagementview-skeleton-with-logic-r91aedd63e324d1fb-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>
                  <Label data-api-unique-id='testimonialmanagementview-skeleton-with-logic-rc2a4dabbd0d1868c-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>Rating (1-5)</Label>
                  <div data-api-unique-id='testimonialmanagementview-skeleton-with-logic-rf8bfad3f56dfeac0-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>
                    {_items2.map((star, index) => <Button key={star} variant="ghost" size="icon" onClick={() => handleFormFieldChange('rating', star)} disabled={isSubmitting} data-api-unique-id='testimonialmanagementview-skeleton-with-logic-rdd740d0d4676f481-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic' data-api-in-loop='1'>
                        <Star fill={formFields.rating >= star ? 'currentColor' : 'none'} data-api-unique-id='testimonialmanagementview-skeleton-with-logic-r120d24e1555bf8bf-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic' data-api-in-loop='1' />
                      </Button>)}
                  </div>
                </div>
                <div data-api-unique-id='testimonialmanagementview-skeleton-with-logic-r402f4d504f387c77-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>
                  <Label data-api-unique-id='testimonialmanagementview-skeleton-with-logic-rd8938ca6510767fb-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>Review Quote</Label>
                  <Textarea value={formFields.quote} onChange={e => handleTextInputChange('quote', e.target.value)} disabled={isSubmitting} placeholder="Enter customer review text..." data-api-unique-id='testimonialmanagementview-skeleton-with-logic-r0d5a8f93caed2ecb-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic' />
                </div>

                {/* Control & Visibility Group */}
                <div data-api-unique-id='testimonialmanagementview-skeleton-with-logic-ra6e50134066cd62a-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>
                  <Label data-api-unique-id='testimonialmanagementview-skeleton-with-logic-r40331911ada89e6a-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>Display Order (Lower is first)</Label>
                  <Input type="number" value={formFields.displayOrder.toString()} onChange={e => handleFormFieldChange('displayOrder', parseInt(e.target.value) || 0)} disabled={isSubmitting} data-api-unique-id='testimonialmanagementview-skeleton-with-logic-rcb65bbccba7a52bf-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic' />
                </div>
                <div data-api-unique-id='testimonialmanagementview-skeleton-with-logic-r56855c60ea1ecce6-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>
                  <Label data-api-unique-id='testimonialmanagementview-skeleton-with-logic-r198b62b8855d781c-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>Visibility Status</Label>
                  <div data-api-unique-id='testimonialmanagementview-skeleton-with-logic-rc8034634f08bfa8e-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>
                    <Switch checked={formFields.status === 'ACTIVE'} onCheckedChange={checked => handleFormFieldChange('status', checked ? 'ACTIVE' : 'INACTIVE')} disabled={isSubmitting} data-api-unique-id='testimonialmanagementview-skeleton-with-logic-r35b89477cc4aea06-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic' />
                    <span data-api-unique-id='testimonialmanagementview-skeleton-with-logic-re405111112450149-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>{formFields.status === 'ACTIVE' ? 'Active (Live)' : 'Inactive (Hidden)'}</span>
                  </div>
                </div>
              </div>}

            <SheetFooter data-api-unique-id='testimonialmanagementview-skeleton-with-logic-r4118d9822506fa7e-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>
              <div data-api-unique-id='testimonialmanagementview-skeleton-with-logic-r89dfe9d822f5035c-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>
                {isEditing && <Button variant="destructive" onClick={handleDelete} disabled={isSubmitting || isLoadingForm} data-api-unique-id='testimonialmanagementview-skeleton-with-logic-ra9e5828d2c0bad89-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>
                    <Trash data-api-unique-id='testimonialmanagementview-skeleton-with-logic-r0b8467f88d3ce405-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic' />
                    Delete
                  </Button>}
                <div data-api-unique-id='testimonialmanagementview-skeleton-with-logic-r878bb6aa4218af03-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>
                  <Button variant="outline" onClick={handleCloseForm} disabled={isSubmitting} data-api-unique-id='testimonialmanagementview-skeleton-with-logic-r2f62015a37f7e1d5-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>
                    Cancel
                  </Button>
                  <Button onClick={handleSave} disabled={isSubmitting || isLoadingForm} data-api-unique-id='testimonialmanagementview-skeleton-with-logic-r1c28b7cbb576cfe1-s3564895956' data-api-unique-page-name='src/backend/components/TestimonialManagementView_skeleton_with_logic'>
                    {isSubmitting ? 'Saving...' : 'Save Testimonial'}
                  </Button>
                </div>
              </div>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </main>
    </div>;
}