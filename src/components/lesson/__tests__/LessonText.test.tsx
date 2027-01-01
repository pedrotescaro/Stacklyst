import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { LessonText } from '../LessonText';

it('formats headings, bullets, code, bold and blanks line by line', () => {
  const { container } = render(
    <LessonText
      text={'### Variáveis\nUma **variável** guarda um valor.\n- use `let`\nComplete ____ aqui'}
    />
  );
  expect(screen.getByRole('heading', { name: 'Variáveis' })).toBeInTheDocument();
  expect(container.querySelector('strong')).toHaveTextContent('variável');
  expect(container.querySelector('code')).toHaveTextContent('let');
  expect(container.querySelector('[data-bullet]')).toHaveTextContent('use let');
  expect(container).not.toHaveTextContent('____');
});

it('leaves markup from the lesson as plain text', () => {
  const { container } = render(<LessonText text="Escreva `<b>oi</b>` na <i>página</i>" />);
  expect(container.querySelector('i, b')).toBeNull();
  expect(container).toHaveTextContent('Escreva <b>oi</b> na <i>página</i>');
});
