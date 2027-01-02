'use client';
import { RecoveryScreen } from '@/components/RecoveryScreen';
import { useLocalizedText } from '@/i18n/useLocalizedText';

export default function CertificatesError({
  reset,
  retry,
}: {
  reset: () => void;
  retry?: () => void;
}) {
  const { text } = useLocalizedText();
  return (
    <RecoveryScreen
      title={text('Não foi possível carregar os certificados', 'Couldn’t load certificates')}
      description={text('Seus registros continuam salvos.', 'Your records are still saved.')}
      primary={retry ?? reset}
      secondary={{ href: '/trails', label: text('Voltar para as trilhas', 'Back to trails') }}
    />
  );
}
