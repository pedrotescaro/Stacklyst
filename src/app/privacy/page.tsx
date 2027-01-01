import LegalPage from '@/components/legal/LegalPage';
import { getAuthIdentity } from '@/lib/auth-session';

export const dynamic = 'force-dynamic';

export default async function PrivacyPage() {
  // The text must open even when the session cannot be checked.
  const user = await getAuthIdentity().catch(() => null);
  return <LegalPage kind="privacy" initialUser={user} />;
}
