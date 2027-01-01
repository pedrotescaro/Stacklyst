import { getAuthIdentity } from '@/lib/auth-session';
import HomeClient from '@/components/HomeClient';
import { onest } from '@/components/home/font';

export const dynamic = 'force-dynamic';

export default async function LandingPage() {
  const user = await getAuthIdentity();
  return (
    <div className={onest.variable}>
      <HomeClient initialUser={user} />
    </div>
  );
}
