import type { Metadata } from 'next';
import { CommunityPage } from '@/components/community/CommunityPage';
import { getAuthIdentity } from '@/lib/auth-session';

export const metadata: Metadata = {
  title: 'Diretrizes da comunidade | Stacklyst',
  description:
    'Diretrizes para compartilhar conhecimento com respeito no Stacklyst. Saiba como publicar, denunciar e bloquear usuários.',
};

export const dynamic = 'force-dynamic';

export default async function GuidelinesPage() {
  // The text must open even when the session cannot be checked.
  const user = await getAuthIdentity().catch(() => null);
  return <CommunityPage kind="guidelines" initialUser={user} />;
}
