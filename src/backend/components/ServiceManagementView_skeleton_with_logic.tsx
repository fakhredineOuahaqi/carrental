'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { ServiceManagement } from '@/backend/route-params';
import { toast } from "sonner";
import { getServiceList, getServiceDetail, createService, updateService, deleteService, duplicateService, generateServiceSlug } from '@/backend/actions/ServiceManagement';
import type { ServiceStatus, ServiceItem } from '@/backend/actions/ServiceManagement';

// shadcn mock imports - typical generic names
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";

// ===== Enums / Constants =====
const STATUS_LABELS: Record<ServiceStatus, string> = {
  ACTIVE: 'Active',
  INACTIVE: 'Inactive'
};

// ===== Types =====
interface FormFields {
  title: string;
  slug: string;
  description: string;
  iconUrl: string;
  imageUrl: string;
  benefits: string[];
  displayOrder: number;
  status: ServiceStatus;
}
const INITIAL_FORM: FormFields = {
  title: '',
  slug: '',
  description: '',
  iconUrl: '',
  imageUrl: '',
  benefits: [],
  displayOrder: 0,
  status: 'ACTIVE'
};
export default function ServiceManagementPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const routeParams = useMemo(() => ServiceManagement.getParams(searchParams), [searchParams]);

  // ===== State: List Context =====
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [totalItems, setTotalItems] = useState(0);
  const [page, setPage] = useState(1);
  const [pageSize] = useState(20);
  const [isListLoading, setIsListLoading] = useState(false);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [appliedSearchQuery, setAppliedSearchQuery] = useState('');

  // ===== State: Form Context =====
  const [formValues, setFormValues] = useState<FormFields>(INITIAL_FORM);
  const [isFormLoading, setIsFormLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // ===== State: Dialog / UI Context =====
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [isActionLoading, setIsActionLoading] = useState(false);

  // ===== Derived State =====
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const isEditing = Boolean(routeParams.serviceId);

  // ===== Data Fetching: List =====
  const fetchList = useCallback(async () => {
    setIsListLoading(true);
    try {
      const data = await getServiceList({
        page,
        pageSize,
        keyword: appliedSearchQuery,
        status: routeParams.status ? routeParams.status as ServiceStatus : undefined
      });
      setServices(data.list);
      setTotalItems(data.total);
    } catch (error) {
      // Error boundary or interceptor typically handles toast
      setServices([]);
      setTotalItems(0);
    } finally {
      setIsListLoading(false);
    }
  }, [page, pageSize, appliedSearchQuery, routeParams.status]);
  useEffect(() => {
    fetchList();
  }, [fetchList]);

  // ===== Data Fetching: Detail =====
  const fetchDetail = useCallback(async (id: string) => {
    setIsFormLoading(true);
    try {
      const data = await getServiceDetail({
        service_id: id
      });
      const item = data.service;
      setFormValues({
        title: item.service_title,
        slug: item.service_slug,
        description: item.service_description,
        iconUrl: item.service_iconUrl || '',
        imageUrl: item.service_imageUrl || '',
        benefits: item.service_benefitsJson?.items || [],
        displayOrder: item.service_displayOrder,
        status: item.service_status
      });
    } catch (error) {
      toast.error('Failed to load service details');
      ServiceManagement.navigateToDefault(router);
    } finally {
      setIsFormLoading(false);
    }
  }, [router]);
  useEffect(() => {
    if (routeParams.serviceId) {
      fetchDetail(routeParams.serviceId);
    } else {
      setFormValues(INITIAL_FORM);
    }
  }, [routeParams.serviceId, fetchDetail]);

  // ===== Handlers: List UI Actions =====
  const handleSearchSubmit = () => {
    setPage(1);
    setAppliedSearchQuery(searchKeyword);
  };
  const handleFilterChange = (val: string) => {
    setPage(1);
    if (val === 'ALL') {
      ServiceManagement.navigateToDefault(router);
    } else {
      ServiceManagement.navigateToByStatus(router, {
        status: val
      });
    }
  };
  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setPage(newPage);
    }
  };

  // ===== Handlers: Form Field Updates =====
  const handleFormFieldChange = useCallback(<K extends keyof FormFields,>(field: K, value: FormFields[K]) => {
    setFormValues(prev => ({
      ...prev,
      [field]: value
    }));
  }, []);
  const handleBenefitAdd = () => {
    setFormValues(prev => ({
      ...prev,
      benefits: [...prev.benefits, '']
    }));
  };
  const handleBenefitChange = (index: number, value: string) => {
    setFormValues(prev => {
      const newBenefits = [...prev.benefits];
      newBenefits[index] = value;
      return {
        ...prev,
        benefits: newBenefits
      };
    });
  };
  const handleBenefitRemove = (index: number) => {
    setFormValues(prev => ({
      ...prev,
      benefits: prev.benefits.filter((_, i) => i !== index)
    }));
  };
  const handleBenefitMoveUp = (index: number) => {
    if (index === 0) return;
    setFormValues(prev => {
      const list = [...prev.benefits];
      [list[index - 1], list[index]] = [list[index], list[index - 1]];
      return {
        ...prev,
        benefits: list
      };
    });
  };
  const handleBenefitMoveDown = (index: number) => {
    if (index === formValues.benefits.length - 1) return;
    setFormValues(prev => {
      const list = [...prev.benefits];
      [list[index], list[index + 1]] = [list[index + 1], list[index]];
      return {
        ...prev,
        benefits: list
      };
    });
  };

  // ===== Handlers: Remote Actions =====
  const handleGenerateSlug = async () => {
    if (!formValues.title) return;
    try {
      const data = await generateServiceSlug({
        service_title: formValues.title
      });
      handleFormFieldChange('slug', data.service_slug);
    } catch (e) {
      // standard throw handling
    }
  };
  const handleSave = async () => {
    if (!formValues.title || !formValues.slug) {
      toast.error('Title and Slug are required');
      return;
    }
    setIsSaving(true);
    try {
      const payload = {
        service_title: formValues.title,
        service_slug: formValues.slug,
        service_description: formValues.description,
        service_iconUrl: formValues.iconUrl || null,
        service_imageUrl: formValues.imageUrl || null,
        service_benefitsJson: formValues.benefits.length ? {
          items: formValues.benefits
        } : null,
        service_displayOrder: formValues.displayOrder,
        service_status: formValues.status
      };
      if (isEditing) {
        await updateService({
          ...payload,
          service_id: routeParams.serviceId
        });
        toast.success('Service updated successfully');
        fetchList();
      } else {
        await createService(payload);
        toast.success('Service created successfully');
        fetchList();
        ServiceManagement.navigateToDefault(router);
        setFormValues(INITIAL_FORM);
      }
    } catch (error) {
      // standard handling
    } finally {
      setIsSaving(false);
    }
  };
  const handleRevert = () => {
    if (isEditing) {
      fetchDetail(routeParams.serviceId);
    } else {
      setFormValues(INITIAL_FORM);
    }
  };
  const confirmDelete = async () => {
    if (!deletingId) return;
    setIsActionLoading(true);
    try {
      await deleteService({
        service_id: deletingId
      });
      toast.success('Service deleted successfully');
      if (deletingId === routeParams.serviceId) {
        ServiceManagement.navigateToDefault(router);
      }
      fetchList();
    } catch (error) {
      // standard handling
    } finally {
      setIsActionLoading(false);
      setDeletingId(null);
    }
  };
  const handleDuplicate = async (id: string) => {
    setIsActionLoading(true);
    try {
      await duplicateService({
        service_id: id
      });
      toast.success('Service duplicated successfully');
      fetchList();
    } catch (error) {
      // standard error handling
    } finally {
      setIsActionLoading(false);
    }
  };

  // ===== Render functions =====

  const renderServiceRows = () => {
    if (isListLoading && services.length === 0) {
      return <TableRow data-api-unique-id='servicemanagementview-skeleton-with-logic-r3b37a505a13e62de-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>
          <TableCell colSpan={4} data-api-unique-id='servicemanagementview-skeleton-with-logic-ra4c46ca85a0d720e-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>Loading services...</TableCell>
        </TableRow>;
    }
    if (!isListLoading && services.length === 0) {
      return <TableRow data-api-unique-id='servicemanagementview-skeleton-with-logic-rf287249a040fbbe4-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>
          <TableCell colSpan={4} data-api-unique-id='servicemanagementview-skeleton-with-logic-r99a063ce4796ee86-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>No services found.</TableCell>
        </TableRow>;
    }
    return services.map((service, index) => <TableRow key={service.service_id} data-api-unique-id='servicemanagementview-skeleton-with-logic-rf468dc92b49fb00d-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic' data-api-in-loop='1'>
        <TableCell data-api-unique-id='servicemanagementview-skeleton-with-logic-rceaa7578530fd87f-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic' data-api-in-loop='1'>
          <div data-api-unique-id='servicemanagementview-skeleton-with-logic-r74dc399289a616ce-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic' data-api-in-loop='1'>
            <strong data-api-unique-id='servicemanagementview-skeleton-with-logic-rb53875237ed5c751-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`services-${index}-service_title`} data-api-map-var-name='service'>{service.service_title}</strong>
            <div data-api-unique-id='servicemanagementview-skeleton-with-logic-r850b362525e0a130-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`services-${index}-service_slug`} data-api-map-var-name='service'>{service.service_slug}</div>
          </div>
        </TableCell>
        <TableCell data-api-unique-id='servicemanagementview-skeleton-with-logic-rc830a1c3c5af9168-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`services-${index}-service_displayOrder`} data-api-map-var-name='service'>{service.service_displayOrder}</TableCell>
        <TableCell data-api-unique-id='servicemanagementview-skeleton-with-logic-r599597670260e57b-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic' data-api-in-loop='1'>{STATUS_LABELS[service.service_status]}</TableCell>
        <TableCell data-api-unique-id='servicemanagementview-skeleton-with-logic-r2fdeae25c83f295c-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic' data-api-in-loop='1'>
          <Button variant="ghost" onClick={() => ServiceManagement.navigateToEdit(router, {
          serviceId: service.service_id
        })} data-api-unique-id='servicemanagementview-skeleton-with-logic-r94b04d36bc916398-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic' data-api-in-loop='1'>
            Edit
          </Button>
          <Button variant="ghost" onClick={() => handleDuplicate(service.service_id)} disabled={isActionLoading} data-api-unique-id='servicemanagementview-skeleton-with-logic-rce0071a66f909ec2-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic' data-api-in-loop='1'>
            Duplicate
          </Button>
          <Button variant="destructive" onClick={() => setDeletingId(service.service_id)} disabled={isActionLoading} data-api-unique-id='servicemanagementview-skeleton-with-logic-rd19fc00e212f64e2-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic' data-api-in-loop='1'>
            Delete
          </Button>
        </TableCell>
      </TableRow>);
  };
  return <main data-api-unique-id='servicemanagementview-skeleton-with-logic-r545cd6c10c4a27e2-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>
      <header data-api-unique-id='servicemanagementview-skeleton-with-logic-r89215dfba0d21913-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>
        {/* Placeholder for optional breadcrumb, actually App Shell handles top nav, but page internal headers go here if any */}
        <Button onClick={() => ServiceManagement.navigateToDefault(router)} data-api-unique-id='servicemanagementview-skeleton-with-logic-rb55bd6004d8200d0-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>
          Create New Service
        </Button>
      </header>

      <div data-api-unique-id='servicemanagementview-skeleton-with-logic-r99e7a71318cc00b7-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>
        {/* Left Pane: Service Directory Context */}
        <section data-api-unique-id='servicemanagementview-skeleton-with-logic-r1f75e05b6fb8859c-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>
          <div data-api-unique-id='servicemanagementview-skeleton-with-logic-r44911344cae3a4bc-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>
            <Input placeholder="Search by Title..." value={searchKeyword} onChange={e => setSearchKeyword(e.target.value)} data-api-unique-id='servicemanagementview-skeleton-with-logic-r679a01e2c6b176f7-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic' />
            <Button onClick={handleSearchSubmit} data-api-unique-id='servicemanagementview-skeleton-with-logic-r1c022453a27797a6-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>Search</Button>

            <Select value={routeParams.status || "ALL"} onValueChange={handleFilterChange} data-api-unique-id='servicemanagementview-skeleton-with-logic-rf45cede523b0463a-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>
              <SelectTrigger data-api-unique-id='servicemanagementview-skeleton-with-logic-r494bc058e0c1a921-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>
                <SelectValue placeholder="All Statuses" data-api-unique-id='servicemanagementview-skeleton-with-logic-r1aea8b5cf4fad169-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic' />
              </SelectTrigger>
              <SelectContent data-api-unique-id='servicemanagementview-skeleton-with-logic-r76900e22707d14ee-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>
                <SelectItem value="ALL" data-api-unique-id='servicemanagementview-skeleton-with-logic-r85a70d3dd41f4543-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>All Statuses</SelectItem>
                <SelectItem value="ACTIVE" data-api-unique-id='servicemanagementview-skeleton-with-logic-r86a0ac473244ac88-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>{STATUS_LABELS.ACTIVE}</SelectItem>
                <SelectItem value="INACTIVE" data-api-unique-id='servicemanagementview-skeleton-with-logic-rb1b1e0aadcee862b-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>{STATUS_LABELS.INACTIVE}</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Table data-api-unique-id='servicemanagementview-skeleton-with-logic-rfdb1967b92de5353-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>
            <TableHeader data-api-unique-id='servicemanagementview-skeleton-with-logic-r1db7f9a4248aefd8-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>
              <TableRow data-api-unique-id='servicemanagementview-skeleton-with-logic-r8a6e0e3f76f9e6e0-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>
                <TableHead data-api-unique-id='servicemanagementview-skeleton-with-logic-ra387600b81d5ee0f-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>Identity</TableHead>
                <TableHead data-api-unique-id='servicemanagementview-skeleton-with-logic-r24daabc282bb49de-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>Order</TableHead>
                <TableHead data-api-unique-id='servicemanagementview-skeleton-with-logic-r6ca8e735e723044d-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>Status</TableHead>
                <TableHead data-api-unique-id='servicemanagementview-skeleton-with-logic-r5e213f85778e432c-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody data-api-unique-id='servicemanagementview-skeleton-with-logic-rddb81c69d3b01a96-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>
              {renderServiceRows()}
            </TableBody>
          </Table>

          {/* Pagination Controls */}
          <div data-api-unique-id='servicemanagementview-skeleton-with-logic-rc87458fca8937bf6-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>
            <Button disabled={page <= 1 || isListLoading} onClick={() => handlePageChange(page - 1)} data-api-unique-id='servicemanagementview-skeleton-with-logic-r91c8450b813f7591-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>
              Previous
            </Button>
            <span data-api-unique-id='servicemanagementview-skeleton-with-logic-rb6f5463a36343473-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>Page {page} of {totalPages}</span>
            <Button disabled={page >= totalPages || isListLoading} onClick={() => handlePageChange(page + 1)} data-api-unique-id='servicemanagementview-skeleton-with-logic-r83efc1ff62f937f8-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>
              Next
            </Button>
          </div>
        </section>

        {/* Right Pane: Service Configuration Form */}
        <section data-api-unique-id='servicemanagementview-skeleton-with-logic-r5f23a9f14bba099e-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>
          <header data-api-unique-id='servicemanagementview-skeleton-with-logic-raa05201d34499efe-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>
            <h2 data-api-unique-id='servicemanagementview-skeleton-with-logic-r56871e2234af5405-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>{isEditing ? `Edit: ${formValues.title || 'Service'}` : 'Create New Service'}</h2>
          </header>

          {isFormLoading ? <div data-api-unique-id='servicemanagementview-skeleton-with-logic-r37e2175a8729f686-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>Loading Form Data...</div> : <form onSubmit={e => e.preventDefault()} data-api-unique-id='servicemanagementview-skeleton-with-logic-re03767be9bce147e-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>
              <fieldset data-api-unique-id='servicemanagementview-skeleton-with-logic-r5399134de7cc6ff6-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>
                <legend data-api-unique-id='servicemanagementview-skeleton-with-logic-r34de2379cc119bab-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>Core Information</legend>
                <label data-api-unique-id='servicemanagementview-skeleton-with-logic-r1b295106dfda5a8f-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>
                  <span data-api-unique-id='servicemanagementview-skeleton-with-logic-re6e6566355a4c1ed-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>Title</span>
                  <Input value={formValues.title} onChange={e => handleFormFieldChange('title', e.target.value)} placeholder="Enter service title" data-api-unique-id='servicemanagementview-skeleton-with-logic-r4871c849e00a2ca0-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic' />
                </label>
                <label data-api-unique-id='servicemanagementview-skeleton-with-logic-r6ab1c24f35535848-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>
                  <span data-api-unique-id='servicemanagementview-skeleton-with-logic-r78c7dd9fc8336161-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>Slug</span>
                  <Input value={formValues.slug} onChange={e => handleFormFieldChange('slug', e.target.value)} placeholder="example-slug-url" data-api-unique-id='servicemanagementview-skeleton-with-logic-r2235b653651583c5-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic' />
                  <Button type="button" onClick={handleGenerateSlug} data-api-unique-id='servicemanagementview-skeleton-with-logic-r7c2dcaa941c1371f-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>Generate Slug</Button>
                </label>
                <label data-api-unique-id='servicemanagementview-skeleton-with-logic-r4695b8e05485d277-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>
                  <span data-api-unique-id='servicemanagementview-skeleton-with-logic-r36bf94c3b4bce2de-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>Description</span>
                  <Textarea value={formValues.description} onChange={e => handleFormFieldChange('description', e.target.value)} data-api-unique-id='servicemanagementview-skeleton-with-logic-r85f473e5e768d8b6-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic' />
                </label>
              </fieldset>

              <fieldset data-api-unique-id='servicemanagementview-skeleton-with-logic-rfae3f146d1d99d63-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>
                <legend data-api-unique-id='servicemanagementview-skeleton-with-logic-r73e0892431388ccb-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>Visual Assets</legend>
                <label data-api-unique-id='servicemanagementview-skeleton-with-logic-r6c6537cdd2838b67-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>
                  <span data-api-unique-id='servicemanagementview-skeleton-with-logic-rfaff94b0f9207007-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>Icon URL</span>
                  <Input value={formValues.iconUrl} onChange={e => handleFormFieldChange('iconUrl', e.target.value)} data-api-unique-id='servicemanagementview-skeleton-with-logic-re8658b142a2a0cd0-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic' />
                  {formValues.iconUrl && <img src={formValues.iconUrl} alt="Icon Preview" data-api-unique-id='servicemanagementview-skeleton-with-logic-r0c742013de1431a4-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic' />}
                </label>
                <label data-api-unique-id='servicemanagementview-skeleton-with-logic-r16885a1566c9695f-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>
                  <span data-api-unique-id='servicemanagementview-skeleton-with-logic-r33fb4f5c3e70c67d-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>Image URL</span>
                  <Input value={formValues.imageUrl} onChange={e => handleFormFieldChange('imageUrl', e.target.value)} data-api-unique-id='servicemanagementview-skeleton-with-logic-r6cb48cfea44d21a5-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic' />
                  {formValues.imageUrl && <img src={formValues.imageUrl} alt="Image Preview" data-api-unique-id='servicemanagementview-skeleton-with-logic-r26a632ccefd33d0c-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic' />}
                </label>
              </fieldset>

              <fieldset data-api-unique-id='servicemanagementview-skeleton-with-logic-rc3526b20a0b20981-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>
                <legend data-api-unique-id='servicemanagementview-skeleton-with-logic-r58b756b4273b687a-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>Value Proposition / Benefits</legend>
                <div data-api-unique-id='servicemanagementview-skeleton-with-logic-r3bc18f0c12ca8485-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>
                  {formValues.benefits.map((benefit, index) => <div key={index} data-api-unique-id='servicemanagementview-skeleton-with-logic-r91485c1d7b6b1a96-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic' data-api-in-loop='1'>
                      <Input value={benefit} onChange={e => handleBenefitChange(index, e.target.value)} placeholder="e.g. Free Cancellation" data-api-unique-id='servicemanagementview-skeleton-with-logic-r808dd65b3a79ccfa-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic' data-api-in-loop='1' />
                      <Button variant="outline" size="icon" onClick={() => handleBenefitMoveUp(index)} disabled={index === 0} data-api-unique-id='servicemanagementview-skeleton-with-logic-r176070277cf5d013-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic' data-api-in-loop='1'>Up</Button>
                      <Button variant="outline" size="icon" onClick={() => handleBenefitMoveDown(index)} disabled={index === formValues.benefits.length - 1} data-api-unique-id='servicemanagementview-skeleton-with-logic-rabdb13742787fe87-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic' data-api-in-loop='1'>Down</Button>
                      <Button variant="destructive" onClick={() => handleBenefitRemove(index)} data-api-unique-id='servicemanagementview-skeleton-with-logic-r6f2eedd9557dc500-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic' data-api-in-loop='1'>Remove</Button>
                    </div>)}
                  <Button type="button" onClick={handleBenefitAdd} data-api-unique-id='servicemanagementview-skeleton-with-logic-rbc0ab114a27b6c90-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>Add Benefit</Button>
                </div>
              </fieldset>

              <fieldset data-api-unique-id='servicemanagementview-skeleton-with-logic-reb739d1dbf4177c2-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>
                <legend data-api-unique-id='servicemanagementview-skeleton-with-logic-r50bc2f73ffde27ed-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>Display Logic</legend>
                <label data-api-unique-id='servicemanagementview-skeleton-with-logic-rae8179e2ff562382-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>
                  <span data-api-unique-id='servicemanagementview-skeleton-with-logic-ra2e3de2ae5660f4b-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>Display Order</span>
                  <Input type="number" value={formValues.displayOrder} onChange={e => handleFormFieldChange('displayOrder', Number(e.target.value))} data-api-unique-id='servicemanagementview-skeleton-with-logic-r505b3bc3894dded3-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic' />
                </label>
                <label data-api-unique-id='servicemanagementview-skeleton-with-logic-r246d141a8eb20314-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>
                  <span data-api-unique-id='servicemanagementview-skeleton-with-logic-r1f56804be14f98cf-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>Visibility Status</span>
                  <Select value={formValues.status} onValueChange={(val: ServiceStatus) => handleFormFieldChange('status', val)} data-api-unique-id='servicemanagementview-skeleton-with-logic-r360b4e5a885fc0c4-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>
                    <SelectTrigger data-api-unique-id='servicemanagementview-skeleton-with-logic-r142510bdb753dcab-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>
                      <SelectValue data-api-unique-id='servicemanagementview-skeleton-with-logic-rd3fcc3896ae20c0d-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic' />
                    </SelectTrigger>
                    <SelectContent data-api-unique-id='servicemanagementview-skeleton-with-logic-r258dc98e9b636bc5-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>
                      <SelectItem value="ACTIVE" data-api-unique-id='servicemanagementview-skeleton-with-logic-r1a020a98539f75db-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>{STATUS_LABELS.ACTIVE}</SelectItem>
                      <SelectItem value="INACTIVE" data-api-unique-id='servicemanagementview-skeleton-with-logic-r2ae8a738d1de874c-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>{STATUS_LABELS.INACTIVE}</SelectItem>
                    </SelectContent>
                  </Select>
                </label>
              </fieldset>

              <footer data-api-unique-id='servicemanagementview-skeleton-with-logic-r67b5047535d8162e-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>
                <Button type="button" variant="outline" onClick={handleRevert} disabled={isSaving} data-api-unique-id='servicemanagementview-skeleton-with-logic-r83e2121e525d5228-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>
                  Revert Changes
                </Button>
                <Button type="button" onClick={handleSave} disabled={isSaving} data-api-unique-id='servicemanagementview-skeleton-with-logic-r50d3a128c8f206cc-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>
                  {isEditing ? 'Update Service' : 'Save Service'}
                </Button>
              </footer>
            </form>}
        </section>
      </div>

      {/* Implicit UI: Delete Dialog */}
      <Dialog open={!!deletingId} onOpenChange={isOpen => !isOpen && setDeletingId(null)} data-api-unique-id='servicemanagementview-skeleton-with-logic-r9c96b621786fbecf-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>
        <DialogContent data-api-unique-id='servicemanagementview-skeleton-with-logic-r1aaecaa6779811b0-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>
          <DialogHeader data-api-unique-id='servicemanagementview-skeleton-with-logic-r0a4b37f95f30f1e3-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>
            <DialogTitle data-api-unique-id='servicemanagementview-skeleton-with-logic-reda92e225631fe5e-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>Confirm Delete</DialogTitle>
            <DialogDescription data-api-unique-id='servicemanagementview-skeleton-with-logic-r174366e29029460f-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>
              Are you sure you want to permanently delete this service? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter data-api-unique-id='servicemanagementview-skeleton-with-logic-r6f6fce7cfe4756c4-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>
            <Button variant="outline" onClick={() => setDeletingId(null)} disabled={isActionLoading} data-api-unique-id='servicemanagementview-skeleton-with-logic-r2daa308d2defb726-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>
              Cancel
            </Button>
            <Button variant="destructive" onClick={confirmDelete} disabled={isActionLoading} data-api-unique-id='servicemanagementview-skeleton-with-logic-r357d03c6142e4334-s909811129' data-api-unique-page-name='src/backend/components/ServiceManagementView_skeleton_with_logic'>
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </main>;
}