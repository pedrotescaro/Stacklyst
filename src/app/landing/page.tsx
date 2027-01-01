import { cookies } from 'next/headers';
import { getAuthIdentity } from '@/lib/auth-session';
import HomeClient from '@/components/HomeClient';
import { onest } from '@/components/home/font';
import { SITE_ENTRY_COOKIE } from '@/lib/site-entry';

export const dynamic = 'force-dynamic';

export default async function LandingPage() {
  const user = await getAuthIdentity();
  const played = (await cookies()).has(SITE_ENTRY_COOKIE);
  return (
    <div className={onest.variable}>
      <HomeClient initialUser={user} playEntry={!played} />
    </div>
  );
}
