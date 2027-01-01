import type { Metadata } from 'next';
import { CommunityPage } from '@/components/community/CommunityPage';
import { getAuthIdentity } from '@/lib/auth-session';

export const metadata: Metadata = {
  title: 'Sobre o Stacklyst',
  description:
    'Conheça o Stacklyst: comunidade, prática de programação e evolução compartilhada com trilhas, níveis e desafios.',
};

export const dynamic = 'force-dynamic';

export default async function AboutPage() {
  // The text must open even when the session cannot be checked.
  const user = await getAuthIdentity().catch(() => null);
  return <CommunityPage kind="about" initialUser={user} />;
}
