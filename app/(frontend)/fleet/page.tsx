// {"router": "/fleet", "id": "f03", "en_name": "Fleet"}
'use client';

import { useFleet } from '@/frontend/hooks/useFleet';
import { FleetView } from '@/frontend/components/FleetView';
export default function FleetPage() {
  const {
    state,
    handlers
  } = useFleet();
  return <FleetView state={state} handlers={handlers} />;
}
