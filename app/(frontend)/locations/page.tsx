// {"router": "/locations", "id": "f06", "en_name": "Locations"}
'use client';

import { useLocations } from '@/frontend/hooks/useLocations';
import { LocationsView } from '@/frontend/components/LocationsView';
export default function LocationsPage() {
  const {
    state,
    handlers
  } = useLocations();
  return <LocationsView state={state} handlers={handlers} />;
}
