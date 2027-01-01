'use client';

import { Reading } from '@/components/home/Reading';
import { useLanguage } from '@/contexts/LanguageContext';

type LegalPageKind = 'privacy' | 'terms';

const content = {
  privacy: {
    pt: {
      title: 'Política de Privacidade',
      intro:
        'Esta página explica, de forma simples, quais dados o Stacklyst usa para oferecer uma comunidade segura e útil para desenvolvedores.',
      sections: [
        {
          id: 'dados',
          title: 'Dados que usamos',
          body: 'Usamos os dados da sua conta, como nome de usuário, e-mail, perfil e atividade na plataforma, para autenticar você, exibir seu progresso e manter a comunidade funcionando.',
        },
        {
          id: 'protecao',
          title: 'Como protegemos seus dados',
          body: 'Aplicamos controles de acesso e boas práticas de segurança para proteger as informações armazenadas. Nunca vendemos seus dados pessoais.',
        },
        {
          id: 'compartilhamento',
          title: 'Compartilhamento',
          body: 'Só compartilhamos informações quando isso é necessário para operar o serviço, cumprir uma obrigação legal ou proteger a segurança da comunidade.',
        },
        {
          id: 'direitos',
          title: 'Seus direitos',
          body: 'Você pode revisar e atualizar os dados do seu perfil pelas configurações da conta. Para solicitar suporte sobre privacidade, entre em contato com a equipe do Stacklyst.',
        },
      ],
    },
    en: {
      title: 'Privacy Policy',
      intro:
        'This page explains, in simple terms, which data Stacklyst uses to provide a useful and safe community for developers.',
      sections: [
        {
          id: 'dados',
          title: 'Data we use',
          body: 'We use account data such as your username, email, profile, and activity to authenticate you, show your progress, and keep the community working.',
        },
        {
          id: 'protecao',
          title: 'How we protect your data',
          body: 'We apply access controls and security practices to protect stored information. We never sell your personal data.',
        },
        {
          id: 'compartilhamento',
          title: 'Sharing',
          body: 'We only share information when needed to operate the service, comply with a legal obligation, or protect the community’s safety.',
        },
        {
          id: 'direitos',
          title: 'Your rights',
          body: 'You can review and update your profile data in account settings. For privacy support, contact the Stacklyst team.',
        },
      ],
    },
  },
  terms: {
    pt: {
      title: 'Termos de Uso',
      intro:
        'Estes termos definem as regras básicas para usar o Stacklyst e participar da comunidade com respeito e responsabilidade.',
      sections: [
        {
          id: 'uso',
          title: 'Uso da plataforma',
          body: 'Use o Stacklyst para aprender, compartilhar projetos e participar de discussões técnicas. Você é responsável pelas informações e pelo código que publica.',
        },
        {
          id: 'convivencia',
          title: 'Boa convivência',
          body: 'Não publique conteúdo ilegal, abusivo, discriminatório, enganoso ou que viole direitos de outras pessoas. Podemos remover conteúdo que ameace a segurança da comunidade.',
        },
        {
          id: 'conta',
          title: 'Conta e acesso',
          body: 'Mantenha suas credenciais protegidas e não use a conta de outra pessoa. Podemos limitar ou suspender contas que violem estes termos.',
        },
        {
          id: 'atualizacoes',
          title: 'Atualizações',
          body: 'Podemos ajustar estes termos quando o produto evoluir. A versão mais recente estará sempre disponível nesta página.',
        },
      ],
    },
    en: {
      title: 'Terms of Use',
      intro:
        'These terms define the basic rules for using Stacklyst and participating in the community with respect and responsibility.',
      sections: [
        {
          id: 'uso',
          title: 'Using the platform',
          body: 'Use Stacklyst to learn, share projects, and join technical discussions. You are responsible for the information and code you publish.',
        },
        {
          id: 'convivencia',
          title: 'Community conduct',
          body: 'Do not publish illegal, abusive, discriminatory, misleading, or rights-infringing content. We may remove content that puts the community at risk.',
        },
        {
          id: 'conta',
          title: 'Account and access',
          body: 'Keep your credentials safe and do not use someone else’s account. We may limit or suspend accounts that violate these terms.',
        },
        {
          id: 'atualizacoes',
          title: 'Updates',
          body: 'We may update these terms as the product evolves. The latest version will always be available on this page.',
        },
      ],
    },
  },
} as const;

export default function LegalPage({
  kind,
  initialUser,
}: {
  kind: LegalPageKind;
  initialUser: unknown;
}) {
  const { isEnglish } = useLanguage();
  const page = content[kind][isEnglish ? 'en' : 'pt'];
  const other =
    kind === 'terms'
      ? { href: '/privacy', label: isEnglish ? 'Read the Privacy Policy' : 'Ler a Privacidade' }
      : { href: '/terms', label: isEnglish ? 'Read the Terms of Use' : 'Ler os Termos de Uso' };

  return (
    <Reading
      {...page}
      initialUser={initialUser}
      close={isEnglish ? 'Short enough to read.' : 'Curto, para você ler mesmo.'}
      action={other}
      // On the privacy page it keeps its eyes shut.
      mood={kind === 'privacy' ? 'sleep' : 'idle'}
    />
  );
}
