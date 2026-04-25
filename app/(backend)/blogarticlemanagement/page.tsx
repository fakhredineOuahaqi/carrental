// {"router": "/blogarticlemanagement", "id": "b13", "en_name": "BlogArticleManagement"}
'use client';

import { useBlogArticleManagement } from '@/backend/hooks/useBlogArticleManagement';
import { BlogArticleManagementView } from '@/backend/components/BlogArticleManagementView';
export default function BlogArticleManagementPage() {
  const {
    state,
    handlers
  } = useBlogArticleManagement();
  return <BlogArticleManagementView state={state} handlers={handlers} />;
}
