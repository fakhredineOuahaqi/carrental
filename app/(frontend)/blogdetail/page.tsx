// {"router": "/blogdetail", "id": "f09", "en_name": "BlogDetail"}
'use client';

import { useBlogDetail } from '@/frontend/hooks/useBlogDetail';
import { BlogDetailView } from '@/frontend/components/BlogDetailView';
export default function BlogDetailPage() {
  const {
    state,
    handlers
  } = useBlogDetail();
  return <BlogDetailView state={state} handlers={handlers} />;
}
