import { useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it } from 'vitest';
import { BotSheet } from '@/components/BotSheet';

function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button onClick={() => setOpen(true)}>Abrir</button>
      {open && (
        <BotSheet title="Sair do duelo?" onClose={() => setOpen(false)}>
          <button>Ficar</button>
          <button>Sair</button>
        </BotSheet>
      )}
    </>
  );
}

it('keeps the keyboard inside the question and gives the focus back', async () => {
  render(<Example />);
  await userEvent.click(screen.getByRole('button', { name: 'Abrir' }));
  expect(screen.getByRole('dialog', { name: 'Sair do duelo?' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Sair do duelo?' })).toHaveFocus();

  await userEvent.tab({ shift: true });
  expect(screen.getByRole('button', { name: 'Sair' })).toHaveFocus();
  await userEvent.tab();
  expect(screen.getByRole('button', { name: 'Ficar' })).toHaveFocus();

  await userEvent.keyboard('{Escape}');
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Abrir' })).toHaveFocus();
});
