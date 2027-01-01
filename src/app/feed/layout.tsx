import { cookies } from 'next/headers';
import { FeedEntryBoundary } from '@/components/FeedEntryBoundary';
import { SITE_ENTRY_COOKIE } from '@/lib/site-entry';

export default async function FeedLayout({ children }: { children: React.ReactNode }) {
  // Read on the server so a reload never paints the opening before hydration.
  const played = (await cookies()).has(SITE_ENTRY_COOKIE);
  return <FeedEntryBoundary playEntry={!played}>{children}</FeedEntryBoundary>;
}
