'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { FaqManagement } from '@/backend/route-params';
import { getFaqList, createFaq, updateFaq, deleteFaq, updateFaqOrders } from '@/backend/actions/FaqManagement';
import type { FaqItem, FaqStatus, FaqCategory, GetFaqListInput } from '@/backend/actions/FaqManagement';
import { toast } from 'sonner';

// shadcn UI components (Assumed standard exports)
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetFooter } from "@/components/ui/sheet";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";

// ===== 枚举映射 =====
const STATUS_LABELS: Record<FaqStatus, string> = {
  ACTIVE: 'Active',
  INACTIVE: 'Inactive'
};
const CATEGORY_LABELS: Record<FaqCategory, string> = {
  BOOKING: 'Booking',
  DOCUMENTS: 'Documents',
  PAYMENT: 'Payment',
  INSURANCE: 'Insurance',
  AIRPORT_PICKUP: 'Airport Pickup'
};

// Form Data Type
interface FormData {
  faq_question: string;
  faq_answer: string;
  faq_category: FaqCategory | '';
  faq_displayOrder: number;
  faq_status: FaqStatus;
}
const DEFAULT_FORM_DATA: FormData = {
  faq_question: '',
  faq_answer: '',
  faq_category: '',
  faq_displayOrder: 0,
  faq_status: 'ACTIVE'
};
export default function FaqManagementPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const routeParams = useMemo(() => FaqManagement.getParams(searchParams), [searchParams]);

  // ===== State =====
  const [list, setList] = useState<FaqItem[]>([]);
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  // Filters State
  const [keywordFilter, setKeywordFilter] = useState('');
  const [appliedKeyword, setAppliedKeyword] = useState('');
  const [page, setPage] = useState(1);
  const pageSize = 20;

  // Drawer / Form State
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<FormData>(DEFAULT_FORM_DATA);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Delete Dialog State
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // ===== Fetch Data =====
  const fetchList = useCallback(async () => {
    setIsLoading(true);
    try {
      const input: GetFaqListInput = {
        keyword: appliedKeyword || undefined,
        category: routeParams.category || undefined,
        status: routeParams.status || undefined,
        page,
        page_size: pageSize
      };
      const result = await getFaqList(input);
      setList(result.list);
      setTotal(result.total);
    } catch (error) {
      // Error handled by framework
    } finally {
      setIsLoading(false);
    }
  }, [appliedKeyword, routeParams.category, routeParams.status, page, pageSize]);
  useEffect(() => {
    fetchList();
  }, [fetchList]);

  // ===== Handlers =====
  const handleSearch = () => {
    setAppliedKeyword(keywordFilter);
    setPage(1);
  };
  const handleCategoryFilter = (val: string) => {
    setPage(1);
    if (val === 'ALL') {
      FaqManagement.navigateToDefault(router);
    } else {
      FaqManagement.navigateToByCategory(router, {
        category: val
      });
    }
  };
  const handleStatusFilter = (val: string) => {
    setPage(1);
    if (val === 'ALL') {
      FaqManagement.navigateToDefault(router);
    } else {
      FaqManagement.navigateToByStatus(router, {
        status: val
      });
    }
  };
  const handleClearFilters = () => {
    setKeywordFilter('');
    setAppliedKeyword('');
    setPage(1);
    FaqManagement.navigateToDefault(router);
  };

  // Form Interactions
  const handleFormChange = <K extends keyof FormData,>(field: K, value: FormData[K]) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };
  const openCreateDrawer = () => {
    setEditingId(null);
    setFormData(DEFAULT_FORM_DATA);
    setIsDrawerOpen(true);
  };
  const openEditDrawer = (item: FaqItem) => {
    setEditingId(item.faq_id);
    setFormData({
      faq_question: item.faq_question,
      faq_answer: item.faq_answer,
      faq_category: item.faq_category,
      faq_displayOrder: item.faq_displayOrder,
      faq_status: item.faq_status
    });
    setIsDrawerOpen(true);
  };
  const handleSaveFaq = async () => {
    if (!formData.faq_question || !formData.faq_answer || !formData.faq_category) {
      toast.error('Please fill in all required fields');
      return;
    }
    setIsSubmitting(true);
    try {
      if (editingId) {
        await updateFaq({
          faq_id: editingId,
          faq_question: formData.faq_question,
          faq_answer: formData.faq_answer,
          faq_category: formData.faq_category,
          faq_displayOrder: formData.faq_displayOrder,
          faq_status: formData.faq_status
        });
        toast.success('FAQ updated successfully');
      } else {
        await createFaq({
          faq_question: formData.faq_question,
          faq_answer: formData.faq_answer,
          faq_category: formData.faq_category,
          faq_displayOrder: formData.faq_displayOrder,
          faq_status: formData.faq_status
        });
        toast.success('FAQ created successfully');
      }
      setIsDrawerOpen(false);
      fetchList();
    } catch (error) {
      // Framework handles toast
    } finally {
      setIsSubmitting(false);
    }
  };

  // Delete Interactions
  const confirmDelete = async () => {
    if (!deleteConfirmId) return;
    setIsDeleting(true);
    try {
      await deleteFaq({
        faq_id: deleteConfirmId
      });
      toast.success('FAQ deleted successfully');
      setDeleteConfirmId(null);
      fetchList();
    } catch (error) {
      // Framework handles toast
    } finally {
      setIsDeleting(false);
    }
  };

  // Reorder Interactions (Up/Down)
  const handleMoveOrder = async (index: number, direction: 'UP' | 'DOWN') => {
    if (direction === 'UP' && index === 0) return;
    if (direction === 'DOWN' && index === list.length - 1) return;
    const targetIndex = direction === 'UP' ? index - 1 : index + 1;
    const currentItem = list[index];
    const targetItem = list[targetIndex];
    try {
      await updateFaqOrders({
        items: [{
          faq_id: currentItem.faq_id,
          faq_displayOrder: targetItem.faq_displayOrder
        }, {
          faq_id: targetItem.faq_id,
          faq_displayOrder: currentItem.faq_displayOrder
        }]
      });
      fetchList();
    } catch (error) {
      // Framework handles toast
    }
  };

  // ===== Render =====
  return <div data-api-unique-id='faqmanagementview-skeleton-with-logic-rd3ae44a98e65bdc5-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>
      <header data-api-unique-id='faqmanagementview-skeleton-with-logic-rfd9bf0246cc0a4ae-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>
        <div data-api-unique-id='faqmanagementview-skeleton-with-logic-rde228d2cba0650d8-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>
          <h2 data-api-unique-id='faqmanagementview-skeleton-with-logic-r41214f5b54b2dcef-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>FAQ Management</h2>
        </div>
        <div data-api-unique-id='faqmanagementview-skeleton-with-logic-r49b26ff5b4939205-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>
          <Button onClick={openCreateDrawer} data-api-unique-id='faqmanagementview-skeleton-with-logic-r4dd916fe1ee5a741-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>Add New FAQ</Button>
        </div>
      </header>

      <section data-api-unique-id='faqmanagementview-skeleton-with-logic-r89999f7a745aef8b-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>
        <div data-api-unique-id='faqmanagementview-skeleton-with-logic-rcf9ff1dbebb701df-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>
          <Input placeholder="Search questions or answers..." value={keywordFilter} onChange={e => setKeywordFilter(e.target.value)} data-api-unique-id='faqmanagementview-skeleton-with-logic-r73712f44ff55a006-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic' />
          <Button onClick={handleSearch} data-api-unique-id='faqmanagementview-skeleton-with-logic-r5d1636de781302c9-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>Search</Button>
        </div>

        <div data-api-unique-id='faqmanagementview-skeleton-with-logic-rd9de18676d6ed927-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>
          <Select value={routeParams.category || 'ALL'} onValueChange={handleCategoryFilter} data-api-unique-id='faqmanagementview-skeleton-with-logic-rf488674cb0872ec8-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>
            <SelectTrigger data-api-unique-id='faqmanagementview-skeleton-with-logic-r72ff613e17496291-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>
              <SelectValue placeholder="All Categories" data-api-unique-id='faqmanagementview-skeleton-with-logic-r23710c39e88719ea-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic' />
            </SelectTrigger>
            <SelectContent data-api-unique-id='faqmanagementview-skeleton-with-logic-r5e5c912f6b43f7f4-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>
              <SelectItem value="ALL" data-api-unique-id='faqmanagementview-skeleton-with-logic-rf54e13e13f04ef60-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>All Categories</SelectItem>
              {Object.entries(CATEGORY_LABELS).map(([key, label], index) => <SelectItem key={key} value={key} data-api-unique-id='faqmanagementview-skeleton-with-logic-r4dc056e2de3628c1-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic' data-api-in-loop='1'>{label}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>

        <div data-api-unique-id='faqmanagementview-skeleton-with-logic-r9e8b297f9ddb92ca-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>
          <Select value={routeParams.status || 'ALL'} onValueChange={handleStatusFilter} data-api-unique-id='faqmanagementview-skeleton-with-logic-rbea2b74ba62cc287-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>
            <SelectTrigger data-api-unique-id='faqmanagementview-skeleton-with-logic-rd6573cdd8cf076b4-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>
              <SelectValue placeholder="All Status" data-api-unique-id='faqmanagementview-skeleton-with-logic-r8950be9c08619181-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic' />
            </SelectTrigger>
            <SelectContent data-api-unique-id='faqmanagementview-skeleton-with-logic-r363085776cec0d40-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>
              <SelectItem value="ALL" data-api-unique-id='faqmanagementview-skeleton-with-logic-r378200a3d5cbcbd8-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>All Status</SelectItem>
              {Object.entries(STATUS_LABELS).map(([key, label], index) => <SelectItem key={key} value={key} data-api-unique-id='faqmanagementview-skeleton-with-logic-r700149b4072c2328-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic' data-api-in-loop='1'>{label}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>

        <div data-api-unique-id='faqmanagementview-skeleton-with-logic-r00eebfb8917e2fa6-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>
          <Button variant="secondary" onClick={handleClearFilters} data-api-unique-id='faqmanagementview-skeleton-with-logic-r3e9f74460364c69d-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>
            Clear Filters
          </Button>
        </div>
      </section>

      <section data-api-unique-id='faqmanagementview-skeleton-with-logic-r8c73086d7d071eb4-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>
        <Table data-api-unique-id='faqmanagementview-skeleton-with-logic-rc9c4b10547e3751b-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>
          <TableHeader data-api-unique-id='faqmanagementview-skeleton-with-logic-re944edd086fc2617-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>
            <TableRow data-api-unique-id='faqmanagementview-skeleton-with-logic-rb9a14c72dd8f07b0-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>
              <TableHead data-api-unique-id='faqmanagementview-skeleton-with-logic-rf6a6ecb4666204e6-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>Order</TableHead>
              <TableHead data-api-unique-id='faqmanagementview-skeleton-with-logic-r26ae975a214ecb28-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>Question</TableHead>
              <TableHead data-api-unique-id='faqmanagementview-skeleton-with-logic-r227db522b53b5e58-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>Category</TableHead>
              <TableHead data-api-unique-id='faqmanagementview-skeleton-with-logic-rcf3ca477d5a3e69e-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>Status</TableHead>
              <TableHead data-api-unique-id='faqmanagementview-skeleton-with-logic-rdbdf2614b9994ccc-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody data-api-unique-id='faqmanagementview-skeleton-with-logic-r188e17db6265dcba-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>
            {isLoading ? <TableRow data-api-unique-id='faqmanagementview-skeleton-with-logic-r44cabb79972f3dae-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>
                <TableCell colSpan={5} data-api-unique-id='faqmanagementview-skeleton-with-logic-rb0a657c92fb4acf7-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>Loading FAQs...</TableCell>
              </TableRow> : list.length === 0 ? <TableRow data-api-unique-id='faqmanagementview-skeleton-with-logic-r28eb301acba6a4a8-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>
                <TableCell colSpan={5} data-api-unique-id='faqmanagementview-skeleton-with-logic-rb2ab44441314f4d4-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>No FAQs found matching your criteria.</TableCell>
              </TableRow> : list.map((item, index) => <TableRow key={item.faq_id} data-api-unique-id='faqmanagementview-skeleton-with-logic-rbf57eb031d77c93e-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic' data-api-in-loop='1'>
                  <TableCell data-api-unique-id='faqmanagementview-skeleton-with-logic-r335146e423e0857c-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic' data-api-in-loop='1'>
                    <div data-api-unique-id='faqmanagementview-skeleton-with-logic-r314db3038167fea0-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic' data-api-in-loop='1'>
                      <span data-api-unique-id='faqmanagementview-skeleton-with-logic-rbb6af0e89aa9ef79-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-faq_displayOrder`} data-api-map-var-name='item'>{item.faq_displayOrder}</span>
                      <Button variant="ghost" size="sm" disabled={index === 0} onClick={() => handleMoveOrder(index, 'UP')} data-api-unique-id='faqmanagementview-skeleton-with-logic-r07b6a7c27bc8d1b2-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic' data-api-in-loop='1'>
                        Up
                      </Button>
                      <Button variant="ghost" size="sm" disabled={index === list.length - 1} onClick={() => handleMoveOrder(index, 'DOWN')} data-api-unique-id='faqmanagementview-skeleton-with-logic-r1fe3da5658015e52-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic' data-api-in-loop='1'>
                        Down
                      </Button>
                    </div>
                  </TableCell>
                  <TableCell data-api-unique-id='faqmanagementview-skeleton-with-logic-r29a13f68205cbb7b-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic' data-api-in-loop='1'>
                    <span data-api-unique-id='faqmanagementview-skeleton-with-logic-r03dbce1bb0e80d24-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic' data-api-in-loop='1'>{item.faq_question.length > 50 ? `${item.faq_question.substring(0, 50)}...` : item.faq_question}</span>
                  </TableCell>
                  <TableCell data-api-unique-id='faqmanagementview-skeleton-with-logic-rae2679f83cf302e6-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic' data-api-in-loop='1'>
                    <Badge variant="outline" data-api-unique-id='faqmanagementview-skeleton-with-logic-r5e2341a67b7263fe-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic' data-api-in-loop='1'>{CATEGORY_LABELS[item.faq_category]}</Badge>
                  </TableCell>
                  <TableCell data-api-unique-id='faqmanagementview-skeleton-with-logic-r4c7eb8e07297db65-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic' data-api-in-loop='1'>
                    <Badge variant={item.faq_status === 'ACTIVE' ? 'default' : 'secondary'} data-api-unique-id='faqmanagementview-skeleton-with-logic-ref643f5008858057-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic' data-api-in-loop='1'>
                      {STATUS_LABELS[item.faq_status]}
                    </Badge>
                  </TableCell>
                  <TableCell data-api-unique-id='faqmanagementview-skeleton-with-logic-rae9ed613983efc9d-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic' data-api-in-loop='1'>
                    <div data-api-unique-id='faqmanagementview-skeleton-with-logic-r65345876d0c38f11-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic' data-api-in-loop='1'>
                      <Button variant="outline" size="sm" onClick={() => openEditDrawer(item)} data-api-unique-id='faqmanagementview-skeleton-with-logic-rd999eb7477f316cf-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic' data-api-in-loop='1'>
                        Edit
                      </Button>
                      <Button variant="destructive" size="sm" onClick={() => setDeleteConfirmId(item.faq_id)} data-api-unique-id='faqmanagementview-skeleton-with-logic-rc1a64f4ef50c6c89-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic' data-api-in-loop='1'>
                        Delete
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>)}
          </TableBody>
        </Table>

        <div data-api-unique-id='faqmanagementview-skeleton-with-logic-r02ba070dddf9e3d1-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>
          <div data-api-unique-id='faqmanagementview-skeleton-with-logic-r8303497b7a1018ff-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>
            <span data-api-unique-id='faqmanagementview-skeleton-with-logic-rc7c9d120baf063d6-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>Total Records: {total}</span>
          </div>
          <div data-api-unique-id='faqmanagementview-skeleton-with-logic-r21db3d3cf37eee6a-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>
            <Button variant="outline" disabled={page <= 1 || isLoading} onClick={() => setPage(page - 1)} data-api-unique-id='faqmanagementview-skeleton-with-logic-ra5ee4732be44f60e-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>
              Previous
            </Button>
            <span data-api-unique-id='faqmanagementview-skeleton-with-logic-r3ca27be2907accc2-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>Page {page}</span>
            <Button variant="outline" disabled={page * pageSize >= total || isLoading} onClick={() => setPage(page + 1)} data-api-unique-id='faqmanagementview-skeleton-with-logic-r28e385ef41f9d13b-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>
              Next
            </Button>
          </div>
        </div>
      </section>

      {/* Add / Edit Drawer */}
      <Sheet open={isDrawerOpen} onOpenChange={setIsDrawerOpen} data-api-unique-id='faqmanagementview-skeleton-with-logic-r33a65f9b1ba474f9-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>
        <SheetContent data-api-unique-id='faqmanagementview-skeleton-with-logic-r824f34913fddae4c-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>
          <SheetHeader data-api-unique-id='faqmanagementview-skeleton-with-logic-rd74a128bd06cabf8-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>
            <SheetTitle data-api-unique-id='faqmanagementview-skeleton-with-logic-r25483ba3285c39f4-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>{editingId ? 'Edit FAQ' : 'Create New FAQ'}</SheetTitle>
          </SheetHeader>
          
          <div data-api-unique-id='faqmanagementview-skeleton-with-logic-r1cdaf894c80085c2-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>
            <div data-api-unique-id='faqmanagementview-skeleton-with-logic-rcca83cdfc2e8b611-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>
              <Label data-api-unique-id='faqmanagementview-skeleton-with-logic-r87c4670dd14089fe-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>Question</Label>
              <Input value={formData.faq_question} onChange={e => handleFormChange('faq_question', e.target.value)} placeholder="Enter question" data-api-unique-id='faqmanagementview-skeleton-with-logic-rf8c006084c574a0a-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic' />
            </div>

            <div data-api-unique-id='faqmanagementview-skeleton-with-logic-r3b4fd68a0319685e-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>
              <Label data-api-unique-id='faqmanagementview-skeleton-with-logic-r485a7a26131d6bff-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>Category</Label>
              <Select value={formData.faq_category} onValueChange={(val: FaqCategory) => handleFormChange('faq_category', val)} data-api-unique-id='faqmanagementview-skeleton-with-logic-r00ae77222e7f36ce-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>
                <SelectTrigger data-api-unique-id='faqmanagementview-skeleton-with-logic-r8eea53af65e553a5-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>
                  <SelectValue placeholder="Select category" data-api-unique-id='faqmanagementview-skeleton-with-logic-rb66ff0ec559711f6-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic' />
                </SelectTrigger>
                <SelectContent data-api-unique-id='faqmanagementview-skeleton-with-logic-recc050294bab9c00-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>
                  {Object.entries(CATEGORY_LABELS).map(([key, label], index) => <SelectItem key={key} value={key} data-api-unique-id='faqmanagementview-skeleton-with-logic-r87df01e23eff9f1f-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic' data-api-in-loop='1'>{label}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            <div data-api-unique-id='faqmanagementview-skeleton-with-logic-rc791e12a20b4ec52-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>
              <Label data-api-unique-id='faqmanagementview-skeleton-with-logic-rd59646deaf3c8357-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>Answer</Label>
              <Textarea value={formData.faq_answer} onChange={e => handleFormChange('faq_answer', e.target.value)} placeholder="Enter answer details" rows={5} data-api-unique-id='faqmanagementview-skeleton-with-logic-r23d45b620b7bbba2-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic' />
            </div>

            <div data-api-unique-id='faqmanagementview-skeleton-with-logic-raec809f5f01f65f0-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>
              <Label data-api-unique-id='faqmanagementview-skeleton-with-logic-r20df0db8c3c8fe83-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>Display Order</Label>
              <Input type="number" value={formData.faq_displayOrder} onChange={e => handleFormChange('faq_displayOrder', Number(e.target.value))} data-api-unique-id='faqmanagementview-skeleton-with-logic-r1681e538b5747e85-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic' />
            </div>

            <div data-api-unique-id='faqmanagementview-skeleton-with-logic-r8d328519e6b4be9b-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>
              <Label data-api-unique-id='faqmanagementview-skeleton-with-logic-rbdcf903e5d3ddcbe-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>Status</Label>
              <div data-api-unique-id='faqmanagementview-skeleton-with-logic-r9e30bb3b8b65ce3e-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>
                <span data-api-unique-id='faqmanagementview-skeleton-with-logic-r4b32a6e6d8036a3e-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>{formData.faq_status === 'ACTIVE' ? 'Active' : 'Inactive'}</span>
                <Switch checked={formData.faq_status === 'ACTIVE'} onCheckedChange={checked => handleFormChange('faq_status', checked ? 'ACTIVE' : 'INACTIVE')} data-api-unique-id='faqmanagementview-skeleton-with-logic-r43e59d65319b2029-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic' />
              </div>
            </div>
          </div>

          <SheetFooter data-api-unique-id='faqmanagementview-skeleton-with-logic-r06644abd0d1bf996-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>
            <Button variant="secondary" onClick={() => setIsDrawerOpen(false)} disabled={isSubmitting} data-api-unique-id='faqmanagementview-skeleton-with-logic-r702de1d0f99d5277-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>
              Cancel
            </Button>
            <Button onClick={handleSaveFaq} disabled={isSubmitting} data-api-unique-id='faqmanagementview-skeleton-with-logic-ra01b2f2b285c5088-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>
              {isSubmitting ? 'Saving...' : 'Save FAQ'}
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={!!deleteConfirmId} onOpenChange={open => !open && !isDeleting && setDeleteConfirmId(null)} data-api-unique-id='faqmanagementview-skeleton-with-logic-r5da024a3e2a2f231-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>
        <AlertDialogContent data-api-unique-id='faqmanagementview-skeleton-with-logic-rea18eb444449fd86-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>
          <AlertDialogHeader data-api-unique-id='faqmanagementview-skeleton-with-logic-rc698f56eee502b90-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>
            <AlertDialogTitle data-api-unique-id='faqmanagementview-skeleton-with-logic-r5ebcd7eb104f3e9f-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription data-api-unique-id='faqmanagementview-skeleton-with-logic-r17ce92dcde0ec5fb-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>
              This action cannot be undone. This will permanently delete the FAQ record.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter data-api-unique-id='faqmanagementview-skeleton-with-logic-rdbb3686fdea7017c-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>
            <AlertDialogCancel disabled={isDeleting} data-api-unique-id='faqmanagementview-skeleton-with-logic-r018950887e58cccc-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} disabled={isDeleting} data-api-unique-id='faqmanagementview-skeleton-with-logic-rd2815ac1ef30e9c4-s1539120820' data-api-unique-page-name='src/backend/components/FaqManagementView_skeleton_with_logic'>
              {isDeleting ? 'Deleting...' : 'Continue'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>;
}