'use client';
import { RecoveryScreen } from '@/components/RecoveryScreen';
import { useLocalizedText } from '@/i18n/useLocalizedText';

export default function NotFound() {
  const { text } = useLocalizedText();
  return (
    <RecoveryScreen
      title={text('Página não encontrada', 'Page not found')}
      description={text(
        'O link pode ter mudado ou a página foi removida.',
        'The link may have changed or the page may have been removed.'
      )}
      primary={{ href: '/', label: text('Voltar ao início', 'Back home') }}
      secondary={{ href: '/feed', label: text('Ir para o feed', 'Go to feed') }}
    />
  );
}
