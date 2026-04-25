// {"router": "/adminprofile", "id": "b15", "en_name": "AdminProfile"}
'use client';

import { useAdminProfile } from '@/backend/hooks/useAdminProfile';
import { AdminProfileView } from '@/backend/components/AdminProfileView';
export default function AdminProfilePage() {
  const {
    state,
    handlers
  } = useAdminProfile();
  return <AdminProfileView state={state} handlers={handlers} />;
}
