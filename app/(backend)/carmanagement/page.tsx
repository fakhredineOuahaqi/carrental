// {"router": "/carmanagement", "id": "b04", "en_name": "CarManagement"}
'use client';

import { useCarManagement } from '@/backend/hooks/useCarManagement';
import { CarManagementView } from '@/backend/components/CarManagementView';
export default function CarManagementPage() {
  const {
    state,
    handlers
  } = useCarManagement();
  return <CarManagementView state={state} handlers={handlers} />;
}
