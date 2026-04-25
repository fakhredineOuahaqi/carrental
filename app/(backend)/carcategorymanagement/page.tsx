// {"router": "/carcategorymanagement", "id": "b05", "en_name": "CarCategoryManagement"}
'use client';

import { useCarCategoryManagement } from '@/backend/hooks/useCarCategoryManagement';
import { CarCategoryManagementView } from '@/backend/components/CarCategoryManagementView';
export default function CarCategoryManagementPage() {
  const {
    state,
    handlers
  } = useCarCategoryManagement();
  return <CarCategoryManagementView state={state} handlers={handlers} />;
}
