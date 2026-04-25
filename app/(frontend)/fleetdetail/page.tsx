// {"router": "/fleetdetail", "id": "f04", "en_name": "FleetDetail"}
'use client';

import { useFleetDetail } from '@/frontend/hooks/useFleetDetail';
import { FleetDetailView } from '@/frontend/components/FleetDetailView';
export default function FleetDetailPage() {
  const {
    state,
    handlers
  } = useFleetDetail();
  return <FleetDetailView state={state} handlers={handlers} />;
}
