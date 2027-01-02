'use client';
import Link from 'next/link';
import { ArrowRight, Plus } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { usePlatformPresence } from '@/hooks/usePlatformPresence';
import AnimatedAvatarGroup from '@/components/smoothui/animated-avatar-group';
import { BrandLogo } from '../BrandLogo';
import s from './Landing.module.css';

function Community() {
  const { isEnglish: en } = useLanguage();
  const { summary } = usePlatformPresence();
  if (!summary) return null;
  const avatars = summary.avatars.map((user) => ({
    src: user.avatarUrl,
    alt: user.username,
    href: '/profile/' + encodeURIComponent(user.username),
  }));
  return (
    <div
      className={s.online}
      data-platform-presence
      title={en ? 'Active in the last 60 seconds' : 'Atividade nos últimos 60 segundos'}
    >
      {avatars.length > 0 && (
        <AnimatedAvatarGroup
          avatars={avatars}
          maxVisible={4}
          size={32}
          overlap={0.32}
          expandOnHover
        />
      )}
      {summary.activeCount} {en ? 'online now' : 'online agora'}
    </div>
  );
}
export default function LandingFooter({ signedIn }: { signedIn: boolean }) {
  const { isEnglish: en, t } = useLanguage();
  const faq = en
    ? [
        [
          'Can I start as a beginner?',
          'Yes. Pick a language and start with the fundamentals. Each topic shows the practice tasks and prerequisites.',
        ],
        [
          'Do I need to follow a fixed path?',
          'No. Explore available topics in any order. Progress on a shared topic counts across paths.',
        ],
        [
          'How do code duels work?',
          'You and another developer solve the same problem. Solutions are checked for correctness first, then estimated complexity and code length.',
        ],
      ]
    : [
        [
          'Posso começar do zero?',
          'Sim. Escolha uma linguagem e comece pelos fundamentos. Cada tópico mostra os exercícios e os conhecimentos necessários para praticar.',
        ],
        [
          'Preciso seguir uma trilha na ordem?',
          'Você pode explorar os tópicos disponíveis na ordem que preferir. Se um assunto aparecer em duas trilhas, seu progresso vale nas duas.',
        ],
        [
          'Como funcionam os duelos?',
          'Você e outro dev resolvem o mesmo problema. Primeiro, os testes verificam se a solução funciona. Em caso de empate, entram a complexidade estimada e a quantidade de linhas úteis.',
        ],
      ];
  return (
    <footer>
      <section data-landing-reveal id="faq" className={s.faq}>
        <h2>{en ? 'Questions' : 'Dúvidas frequentes'}</h2>
        <div>
          {faq.map(([q, a], i) => (
            <details key={i}>
              <summary>
                {q}
                <Plus size={20} />
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
      <div data-landing-reveal className={s.closing}>
        <h2>{en ? 'Ready to play?' : 'Bora jogar?'}</h2>
        <Link className={s.primary} href={signedIn ? '/feed' : '/register'}>
          {signedIn ? t.nav.goToFeed : t.nav.signUp}
          <ArrowRight size={18} />
        </Link>
        <Community />
      </div>
      <div className={s.foot}>
        <a href="#top">
          <BrandLogo size={23} className={s.brand} />
        </a>
        <a href="#platform">{en ? 'Demo' : 'Demonstração'}</a>
        <Link href="/privacy">{t.footer.privacy}</Link>
        <Link href="/terms">{t.footer.terms}</Link>
        <a href="https://github.com/pedrotescaro/Stacklyst">GitHub</a>
        <small>© {new Date().getFullYear()} Stacklyst</small>
      </div>
    </footer>
  );
}
