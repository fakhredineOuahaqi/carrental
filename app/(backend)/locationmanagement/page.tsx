// {"router": "/locationmanagement", "id": "b06", "en_name": "LocationManagement"}
'use client';

import { useLocationManagement } from '@/backend/hooks/useLocationManagement';
import { LocationManagementView } from '@/backend/components/LocationManagementView';
export default function LocationManagementPage() {
  const {
    state,
    handlers
  } = useLocationManagement();
  return <LocationManagementView state={state} handlers={handlers} />;
}
