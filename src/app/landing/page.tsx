import localFont from 'next/font/local';
import { getAuthIdentity } from '@/lib/auth-session';
import HomeClient from '@/components/HomeClient';

const jersey = localFont({
  src: '../fonts/jersey-10-latin-400-normal.woff2',
  variable: '--font-jersey',
  display: 'swap',
});
export const metadata = {
  title: 'Stacklyst — Programe. Suba de nível.',
  description:
    'Pratique programação, desafie outros devs em duelos de código e compartilhe suas soluções com a comunidade.',
};
export const dynamic = 'force-dynamic';

export default async function LandingPage() {
  const user = await getAuthIdentity();
  return <HomeClient signedIn={!!user} fontClass={jersey.variable} />;
}
