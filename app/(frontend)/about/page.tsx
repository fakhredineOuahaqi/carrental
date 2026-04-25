// {"router": "/about", "id": "f02", "en_name": "About"}
'use client';

import { useAbout } from '@/frontend/hooks/useAbout';
import { AboutView } from '@/frontend/components/AboutView';
export default function AboutPage() {
  const {
    state,
    handlers
  } = useAbout();
  return <AboutView state={state} handlers={handlers} />;
}
