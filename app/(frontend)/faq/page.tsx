// {"router": "/faq", "id": "f07", "en_name": "Faq"}
'use client';

import { useFaq } from '@/frontend/hooks/useFaq';
import { FaqView } from '@/frontend/components/FaqView';
export default function FaqPage() {
  const {
    state,
    handlers
  } = useFaq();
  return <FaqView state={state} handlers={handlers} />;
}
