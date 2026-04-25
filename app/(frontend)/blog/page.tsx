// {"router": "/blog", "id": "f08", "en_name": "Blog"}
'use client';

import { useBlog } from '@/frontend/hooks/useBlog';
import { BlogView } from '@/frontend/components/BlogView';
export default function BlogPage() {
  const {
    state,
    handlers
  } = useBlog();
  return <BlogView state={state} handlers={handlers} />;
}
