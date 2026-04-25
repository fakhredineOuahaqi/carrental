// {"router": "/servicemanagement", "id": "b10", "en_name": "ServiceManagement"}
'use client';

import { useServiceManagement } from '@/backend/hooks/useServiceManagement';
import { ServiceManagementView } from '@/backend/components/ServiceManagementView';
export default function ServiceManagementPage() {
  const {
    state,
    handlers
  } = useServiceManagement();
  return <ServiceManagementView state={state} handlers={handlers} />;
}
