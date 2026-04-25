// {"router": "/services", "id": "f05", "en_name": "Services"}
'use client';

import { useServices } from '@/frontend/hooks/useServices';
import { ServicesView } from '@/frontend/components/ServicesView';
export default function ServicesPage() {
  const {
    state,
    handlers
  } = useServices();
  return <ServicesView state={state} handlers={handlers} />;
}
