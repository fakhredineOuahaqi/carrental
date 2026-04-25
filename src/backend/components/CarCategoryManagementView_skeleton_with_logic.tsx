'use client';

import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { CarCategoryManagement } from '@/backend/route-params';
import type { CarCategoryItem, GetCarCategoryListInput, SaveCarCategoryInput, CarCategorySortField } from '@/backend/actions/CarCategoryManagement';
import { getCarCategoryList, saveCarCategory, deleteCarCategory } from '@/backend/actions/CarCategoryManagement';
import { toast } from "sonner";
import { Button, Input, Textarea, Select, SelectTrigger, SelectValue, SelectContent, SelectItem, Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/backend/components/ui';

// ===== Enums Mapping =====
const SORT_LABELS: Record<CarCategorySortField, string> = {
  displayOrder: 'Sort by Display Order',
  name: 'Sort by Name'
};

// ===== Initial Form State =====
const INITIAL_FORM_STATE: SaveCarCategoryInput = {
  carcategory_name: '',
  carcategory_slug: '',
  carcategory_description: '',
  carcategory_imageUrl: '',
  carcategory_displayOrder: 0
};
export default function CarCategoryManagementPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    carcategoryId
  } = CarCategoryManagement.getParams(searchParams);

  // ===== List State =====
  const [list, setList] = useState<CarCategoryItem[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  // ===== Filter & Pagination State =====
  const [searchKeyword, setSearchKeyword] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [sortBy, setSortBy] = useState<CarCategorySortField>('displayOrder');
  const [page, setPage] = useState(1);
  const [pageSize] = useState(20);

  // ===== Editor Form State =====
  const [formState, setFormState] = useState<SaveCarCategoryInput | null>(null);
  const [initializedId, setInitializedId] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // ===== Refs for IME & Timers =====
  const isComposingSearch = useRef(false);
  const searchTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // ===== Load Data =====
  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const payload: GetCarCategoryListInput = {
        searchKeyword: debouncedSearch,
        sortBy,
        page,
        pageSize
      };
      const data = await getCarCategoryList(payload);
      setList(data.list);
      setTotal(data.total);
    } catch (error: any) {
      toast.error(error.message || 'Failed to load car categories');
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch, sortBy, page, pageSize]);
  useEffect(() => {
    loadData();
  }, [loadData]);

  // ===== Form Initialization (Sync with URL) =====
  useEffect(() => {
    if (!carcategoryId) {
      setFormState(null);
      setInitializedId(null);
      return;
    }
    if (carcategoryId === 'new' && initializedId !== 'new') {
      setFormState({
        ...INITIAL_FORM_STATE
      });
      setInitializedId('new');
    } else if (carcategoryId !== 'new' && initializedId !== carcategoryId) {
      const item = list.find(c => c.carcategory_id === carcategoryId);
      if (item) {
        setFormState({
          carcategory_id: item.carcategory_id,
          carcategory_name: item.carcategory_name,
          carcategory_slug: item.carcategory_slug,
          carcategory_description: item.carcategory_description || '',
          carcategory_imageUrl: item.carcategory_imageUrl || '',
          carcategory_displayOrder: item.carcategory_displayOrder
        });
        setInitializedId(carcategoryId);
      } else if (!loading) {
        // If not found after loading finishes, probably invalid ID
        toast.error('Category not found');
        CarCategoryManagement.navigateToDefault(router);
      }
    }
  }, [carcategoryId, list, initializedId, loading, router]);

  // ===== Search Input Handlers (Scenario A: With side effects) =====
  const triggerDebouncedSearch = useCallback((value: string) => {
    if (searchTimeoutRef.current) clearTimeout(searchTimeoutRef.current);
    searchTimeoutRef.current = setTimeout(() => {
      setDebouncedSearch(value);
      setPage(1); // Reset to first page on search
    }, 500);
  }, []);
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setSearchKeyword(val);
    if (!isComposingSearch.current) {
      triggerDebouncedSearch(val);
    }
  };
  const handleSearchCompositionStart = () => {
    isComposingSearch.current = true;
  };
  const handleSearchCompositionEnd = () => {
    isComposingSearch.current = false;
    triggerDebouncedSearch(searchKeyword);
  };

  // ===== Form Handlers (Scenario B: Pure local state) =====
  const handleFormChange = <K extends keyof SaveCarCategoryInput,>(field: K, value: SaveCarCategoryInput[K]) => {
    setFormState(prev => {
      if (!prev) return prev;
      return {
        ...prev,
        [field]: value
      };
    });
  };

  // ===== Action Handlers =====
  const handleAddNewClick = () => {
    CarCategoryManagement.navigateToEdit(router, {
      carcategoryId: 'new'
    });
  };
  const handleEditClick = (id: string) => {
    CarCategoryManagement.navigateToEdit(router, {
      carcategoryId: id
    });
  };
  const handleCancelEdit = () => {
    CarCategoryManagement.navigateToDefault(router);
  };
  const handleSave = async () => {
    if (!formState) return;
    setIsSaving(true);
    try {
      await saveCarCategory(formState);
      toast.success('Category saved successfully');
      loadData();
      CarCategoryManagement.navigateToDefault(router);
    } catch (error: any) {
      toast.error(error.message || 'Failed to save category');
    } finally {
      setIsSaving(false);
    }
  };
  const handleDelete = async (id: string, carCount: number) => {
    if (carCount > 0) {
      toast.error(`Cannot delete: ${carCount} cars currently assigned to this category.`);
      return;
    }
    setDeletingId(id);
    try {
      await deleteCarCategory({
        carcategory_id: id
      });
      toast.success('Category deleted successfully');
      // If the currently edited item is deleted, close the editor
      if (carcategoryId === id) {
        CarCategoryManagement.navigateToDefault(router);
      }
      loadData();
    } catch (error: any) {
      toast.error(error.message || 'Failed to delete category');
    } finally {
      setDeletingId(null);
    }
  };

  // ===== Render Helpers =====
  const currentEditingItem = useMemo(() => {
    if (carcategoryId === 'new') return null;
    return list.find(c => c.carcategory_id === carcategoryId);
  }, [carcategoryId, list]);
  return <div data-api-unique-id='carcategorymanagementview-skeleton-with-logic-r8dd92a244a885c5b-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic'>
      {/* Global Page Header */}
      <header data-api-unique-id='carcategorymanagementview-skeleton-with-logic-r63135c8a8fdb60df-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic'>
        <div data-api-unique-id='carcategorymanagementview-skeleton-with-logic-r75d9b09cf02ab9ae-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic'>
          <h2 data-api-unique-id='carcategorymanagementview-skeleton-with-logic-rac3fc5e7d706a05b-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic'>Car Categories</h2>
          <span data-api-unique-id='carcategorymanagementview-skeleton-with-logic-rd4c96a24a2c53b7a-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic'>Total categories: {total}</span>
        </div>
        <Button onClick={handleAddNewClick} data-api-unique-id='carcategorymanagementview-skeleton-with-logic-r637a632f818e48e0-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic'>
          Add New Category
        </Button>
      </header>

      <main data-api-unique-id='carcategorymanagementview-skeleton-with-logic-rf1a1f981c93868b4-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic'>
        {/* Zone A: Category Roster */}
        <section data-api-unique-id='carcategorymanagementview-skeleton-with-logic-r7eaf3c71ff9da3dd-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic'>
          {/* Utility Toolbar */}
          <div data-api-unique-id='carcategorymanagementview-skeleton-with-logic-r5fdb166c826d2d0c-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic'>
            <Input type="text" placeholder="Search by category name..." value={searchKeyword} onChange={handleSearchChange} onCompositionStart={handleSearchCompositionStart} onCompositionEnd={handleSearchCompositionEnd} data-api-unique-id='carcategorymanagementview-skeleton-with-logic-r4f6989132ed5e50b-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic' />
            <Select value={sortBy} onValueChange={(val: CarCategorySortField) => {
            setSortBy(val);
            setPage(1);
          }} data-api-unique-id='carcategorymanagementview-skeleton-with-logic-rc258a108391e3917-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic'>
              <SelectTrigger data-api-unique-id='carcategorymanagementview-skeleton-with-logic-r43c4e70a13619964-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic'>
                <SelectValue placeholder="Sort By" data-api-unique-id='carcategorymanagementview-skeleton-with-logic-r4d6e602671fced16-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic' />
              </SelectTrigger>
              <SelectContent data-api-unique-id='carcategorymanagementview-skeleton-with-logic-r25b14973739bf0b8-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic'>
                {(Object.keys(SORT_LABELS) as CarCategorySortField[]).map((key, index) => <SelectItem key={key} value={key} data-api-unique-id='carcategorymanagementview-skeleton-with-logic-r32fcccead62dc9b4-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic' data-api-in-loop='1'>
                    {SORT_LABELS[key]}
                  </SelectItem>)}
              </SelectContent>
            </Select>
          </div>

          {/* Data Grid / Table View */}
          <div data-api-unique-id='carcategorymanagementview-skeleton-with-logic-r1f83602185d747cc-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic'>
            {loading && list.length === 0 ? <p data-api-unique-id='carcategorymanagementview-skeleton-with-logic-r036eb118e89d908c-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic'>Loading categories...</p> : list.length === 0 ? <p data-api-unique-id='carcategorymanagementview-skeleton-with-logic-rccafc3e110d7afa5-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic'>No car categories found.</p> : <Table data-api-unique-id='carcategorymanagementview-skeleton-with-logic-rf8b1ed792fc079fb-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic'>
                <TableHeader data-api-unique-id='carcategorymanagementview-skeleton-with-logic-rec6e3d9eaab4c4b7-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic'>
                  <TableRow data-api-unique-id='carcategorymanagementview-skeleton-with-logic-rd4954b74d1c2c4fb-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic'>
                    <TableHead data-api-unique-id='carcategorymanagementview-skeleton-with-logic-rbe8f7b636de0c8ab-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic'>Thumbnail</TableHead>
                    <TableHead data-api-unique-id='carcategorymanagementview-skeleton-with-logic-r15c4d3ccd4926ae5-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic'>Identity</TableHead>
                    <TableHead data-api-unique-id='carcategorymanagementview-skeleton-with-logic-r2bb3202c06289148-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic'>Description</TableHead>
                    <TableHead data-api-unique-id='carcategorymanagementview-skeleton-with-logic-r051345a3cb6b0f1c-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic'>Assigned Cars</TableHead>
                    <TableHead data-api-unique-id='carcategorymanagementview-skeleton-with-logic-re188da6f7e17b8a4-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic'>Display Order</TableHead>
                    <TableHead data-api-unique-id='carcategorymanagementview-skeleton-with-logic-ra19587c63ba6491a-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic'>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody data-api-unique-id='carcategorymanagementview-skeleton-with-logic-r6b520cdb781f241f-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic'>
                  {list.map((item, index) => <TableRow key={item.carcategory_id} data-api-unique-id='carcategorymanagementview-skeleton-with-logic-r4e5827370ee33b2d-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic' data-api-in-loop='1'>
                      <TableCell data-api-unique-id='carcategorymanagementview-skeleton-with-logic-r7542f0c44c8dfa6d-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic' data-api-in-loop='1'>
                        {item.carcategory_imageUrl ? <img src={item.carcategory_imageUrl} alt={item.carcategory_name} data-api-unique-id='carcategorymanagementview-skeleton-with-logic-rb4d55118e69fd437-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic' data-api-in-loop='1' /> : <span data-api-unique-id='carcategorymanagementview-skeleton-with-logic-r50743d827b08ecda-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic' data-api-in-loop='1'>No Image</span>}
                      </TableCell>
                      <TableCell data-api-unique-id='carcategorymanagementview-skeleton-with-logic-r3c02a9f4e69e09dc-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic' data-api-in-loop='1'>
                        <strong data-api-unique-id='carcategorymanagementview-skeleton-with-logic-ra9c697d93f6383ff-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-carcategory_name`} data-api-map-var-name='item'>{item.carcategory_name}</strong>
                        <br data-api-unique-id='carcategorymanagementview-skeleton-with-logic-ra6bccabe0ffd0ff4-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic' data-api-in-loop='1' />
                        <small data-api-unique-id='carcategorymanagementview-skeleton-with-logic-r04ebac964f11e468-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-carcategory_slug`} data-api-map-var-name='item'>{item.carcategory_slug}</small>
                      </TableCell>
                      <TableCell data-api-unique-id='carcategorymanagementview-skeleton-with-logic-r36390d688344d606-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic' data-api-in-loop='1'>
                        {item.carcategory_description || 'No description'}
                      </TableCell>
                      <TableCell data-api-unique-id='carcategorymanagementview-skeleton-with-logic-rf54c65bdfdafa73e-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic' data-api-in-loop='1'>
                        <span data-api-unique-id='carcategorymanagementview-skeleton-with-logic-r6abc8c640552b233-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-car_count`} data-api-map-var-name='item'>{item.car_count}</span>
                      </TableCell>
                      <TableCell data-api-unique-id='carcategorymanagementview-skeleton-with-logic-ra4dff4128ad46d31-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic' data-api-in-loop='1'>
                        <span data-api-unique-id='carcategorymanagementview-skeleton-with-logic-r222926c5adf28a1a-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`list-${index}-carcategory_displayOrder`} data-api-map-var-name='item'>{item.carcategory_displayOrder}</span>
                      </TableCell>
                      <TableCell data-api-unique-id='carcategorymanagementview-skeleton-with-logic-r941f6a894dc5546c-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic' data-api-in-loop='1'>
                        <Button variant="secondary" onClick={() => handleEditClick(item.carcategory_id)} data-api-unique-id='carcategorymanagementview-skeleton-with-logic-r25ee24a88edf9439-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic' data-api-in-loop='1'>
                          Edit
                        </Button>
                        <Button variant="destructive" disabled={deletingId === item.carcategory_id} onClick={() => handleDelete(item.carcategory_id, item.car_count)} data-api-unique-id='carcategorymanagementview-skeleton-with-logic-r24a05e0898b0ca26-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic' data-api-in-loop='1'>
                          {deletingId === item.carcategory_id ? 'Deleting...' : 'Delete'}
                        </Button>
                      </TableCell>
                    </TableRow>)}
                </TableBody>
              </Table>}
          </div>

          {/* Pagination Controls */}
          {total > 0 && <div data-api-unique-id='carcategorymanagementview-skeleton-with-logic-r49c281c67c6bd436-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic'>
              <Button disabled={page <= 1 || loading} onClick={() => setPage(p => p - 1)} data-api-unique-id='carcategorymanagementview-skeleton-with-logic-r4633f01945189c34-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic'>
                Previous Page
              </Button>
              <span data-api-unique-id='carcategorymanagementview-skeleton-with-logic-ra826275924de5324-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic'>Page {page}</span>
              <Button disabled={page * pageSize >= total || loading} onClick={() => setPage(p => p + 1)} data-api-unique-id='carcategorymanagementview-skeleton-with-logic-rc459ecbfac6aab29-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic'>
                Next Page
              </Button>
            </div>}
        </section>

        {/* Zone B: Category Editor Panel */}
        {carcategoryId && formState && <aside data-api-unique-id='carcategorymanagementview-skeleton-with-logic-rbe68b3849f4debd1-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic'>
            <header data-api-unique-id='carcategorymanagementview-skeleton-with-logic-r2ffe18eb77854fe2-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic'>
              <h3 data-api-unique-id='carcategorymanagementview-skeleton-with-logic-ra788ea6eb70f8a05-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic'>
                {carcategoryId === 'new' ? 'Create New Category' : `Edit Category: ${formState.carcategory_name || 'Unnamed'}`}
              </h3>
              <Button variant="ghost" onClick={handleCancelEdit} data-api-unique-id='carcategorymanagementview-skeleton-with-logic-r11dccc7914084965-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic'>
                Close
              </Button>
            </header>

            <div data-api-unique-id='carcategorymanagementview-skeleton-with-logic-r8980777ee6665a3d-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic'>
              {/* Validation / Status Node */}
              {currentEditingItem && currentEditingItem.car_count > 0 && <div data-api-unique-id='carcategorymanagementview-skeleton-with-logic-rff4695e99bf104d4-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic'>
                  <p data-api-unique-id='carcategorymanagementview-skeleton-with-logic-r4825e7444701af8f-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic'>Warning: Cannot delete this category. {currentEditingItem.car_count} cars are currently assigned to it.</p>
                </div>}

              {/* Visual Management Section */}
              <div data-api-unique-id='carcategorymanagementview-skeleton-with-logic-r874d709a92186499-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic'>
                <label data-api-unique-id='carcategorymanagementview-skeleton-with-logic-rc535bcce5a146e23-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic'>Image URL</label>
                <Input type="text" placeholder="https://..." value={formState.carcategory_imageUrl || ''} onChange={e => handleFormChange('carcategory_imageUrl', e.target.value)} data-api-unique-id='carcategorymanagementview-skeleton-with-logic-r33d6d45baaba19ce-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic' />
                {formState.carcategory_imageUrl && <div data-api-unique-id='carcategorymanagementview-skeleton-with-logic-r19af6e547ddd3d70-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic'>
                    <p data-api-unique-id='carcategorymanagementview-skeleton-with-logic-r85e28f3679e62368-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic'>Preview:</p>
                    <img src={formState.carcategory_imageUrl} alt="Category Preview" data-api-unique-id='carcategorymanagementview-skeleton-with-logic-r6f5e8b2ee6f945a9-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic' />
                  </div>}
              </div>

              {/* Primary Details Section */}
              <div data-api-unique-id='carcategorymanagementview-skeleton-with-logic-r5bcb93c6071505ee-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic'>
                <label data-api-unique-id='carcategorymanagementview-skeleton-with-logic-r5e4e5fccf2864940-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic'>Category Name</label>
                <Input type="text" placeholder="e.g. Luxury SUV" value={formState.carcategory_name} onChange={e => handleFormChange('carcategory_name', e.target.value)} data-api-unique-id='carcategorymanagementview-skeleton-with-logic-r68918c1c0dcbe6fd-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic' />

                <label data-api-unique-id='carcategorymanagementview-skeleton-with-logic-rb1dbbe548daeb40f-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic'>Slug (URL Identifier)</label>
                <Input type="text" placeholder="e.g. luxury-suv" value={formState.carcategory_slug} onChange={e => handleFormChange('carcategory_slug', e.target.value)} data-api-unique-id='carcategorymanagementview-skeleton-with-logic-rcb43964f01c15327-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic' />
              </div>

              {/* Configuration Section */}
              <div data-api-unique-id='carcategorymanagementview-skeleton-with-logic-r9f3fbe359db6a7f7-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic'>
                <label data-api-unique-id='carcategorymanagementview-skeleton-with-logic-r1b22bb4078a1c2ab-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic'>Display Order</label>
                <Input type="number" placeholder="0" value={formState.carcategory_displayOrder} onChange={e => handleFormChange('carcategory_displayOrder', parseInt(e.target.value, 10) || 0)} data-api-unique-id='carcategorymanagementview-skeleton-with-logic-r8babc9ea1e4928a1-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic' />
              </div>

              {/* Content Section */}
              <div data-api-unique-id='carcategorymanagementview-skeleton-with-logic-rdd16c294ced70dee-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic'>
                <label data-api-unique-id='carcategorymanagementview-skeleton-with-logic-rdd6665fdb2739d6b-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic'>Description</label>
                <Textarea placeholder="Enter category description..." value={formState.carcategory_description || ''} onChange={e => handleFormChange('carcategory_description', e.target.value)} data-api-unique-id='carcategorymanagementview-skeleton-with-logic-r528f9269c46448a0-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic' />
              </div>
            </div>

            <footer data-api-unique-id='carcategorymanagementview-skeleton-with-logic-ra9a0d53091dccde3-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic'>
              <Button variant="secondary" onClick={handleCancelEdit} disabled={isSaving} data-api-unique-id='carcategorymanagementview-skeleton-with-logic-re0e4488076b3f057-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic'>
                Cancel
              </Button>
              <Button onClick={handleSave} disabled={isSaving} data-api-unique-id='carcategorymanagementview-skeleton-with-logic-r8b3d11a4d634507d-s937821245' data-api-unique-page-name='src/backend/components/CarCategoryManagementView_skeleton_with_logic'>
                {isSaving ? 'Saving...' : 'Save Changes'}
              </Button>
            </footer>
          </aside>}
      </main>
    </div>;
}