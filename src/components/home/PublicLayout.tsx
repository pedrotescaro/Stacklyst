import type { ReactNode } from 'react';
import { onest } from './font';

/** Route layout for the public pages that share the landing page's look. */
export default function PublicLayout({ children }: { children: ReactNode }) {
  return <div className={onest.variable}>{children}</div>;
}
