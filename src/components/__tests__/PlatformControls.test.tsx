import { useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it, vi } from 'vitest';
import { Pills, UnderlineTabs } from '../Pills';
import { PlatformButton } from '../PlatformButton';
import { PlatformDialog } from '../PlatformDialog';
import { ErrorState } from '../motion/EmptyState';

const options = ['a', 'b', 'c', 'd', 'e', 'f'].map((id) => ({
  id,
  panelId: 'panel-' + id,
  label: id,
}));

function Example({ long }: { long: boolean }) {
  const [value, set] = useState('b');
  return (
    <>
      {long ? (
        <UnderlineTabs label="Seções" value={value} options={options} onChange={set} />
      ) : (
        <Pills tabs label="Seções" value={value} options={options.slice(0, 3)} onChange={set} />
      )}
      <PlatformButton>Continuar</PlatformButton>
    </>
  );
}

it.each([true, false])(
  'keeps one tab stop and moves selection with focus (long=%s)',
  async (long) => {
    const user = userEvent.setup();
    render(<Example long={long} />);
    await user.tab();
    const last = long ? 'f' : 'c';
    for (const [key, label] of [
      ['', 'b'],
      ['{End}', last],
      ['{ArrowRight}', 'a'],
      ['{ArrowLeft}', last],
      ['{Home}', 'a'],
      ['{ArrowRight}', 'b'],
    ]) {
      if (key) await user.keyboard(key);
      const tab = screen.getByRole('tab', { selected: true, name: label });
      expect(tab).toHaveFocus();
      expect(tab).toHaveAttribute('aria-controls', 'panel-' + label);
      expect(screen.getAllByRole('tab').filter((el) => el.tabIndex === 0)).toEqual([tab]);
    }
    await user.tab();
    expect(screen.getByRole('button', { name: 'Continuar' })).toHaveFocus();
  }
);

it('leaves filter buttons independently tabbable and pressed', async () => {
  const user = userEvent.setup();
  const change = vi.fn();
  render(<Pills label="Filtro" options={options.slice(0, 3)} value="c" onChange={change} />);
  await user.tab();
  await user.keyboard('{End}{ArrowRight}');
  expect(screen.getByRole('button', { name: 'a' })).toHaveFocus();
  expect(change).not.toHaveBeenCalled();
  await user.tab();
  await user.keyboard('{Enter}');
  expect(change).toHaveBeenCalledWith('b');
  expect(screen.getByRole('button', { name: 'c', pressed: true })).toBeInTheDocument();
});

it('wraps through fields and skips disabled controls in a long dialog', async () => {
  const user = userEvent.setup();
  const close = vi.fn();
  render(
    <PlatformDialog titleId="form-title" onClose={close} longForm>
      <h2 id="form-title">Editar</h2>
      <input data-dialog-initial-focus aria-label="Título" />
      <textarea aria-label="Corpo" />
      <PlatformButton disabled>Salvar</PlatformButton>
    </PlatformDialog>
  );
  await user.tab({ shift: true });
  expect(screen.getByLabelText('Corpo')).toHaveFocus();
  await user.tab();
  expect(screen.getByLabelText('Título')).toHaveFocus();
  await user.keyboard('{Escape}');
  expect(close).toHaveBeenCalledTimes(1);
});

it('offers one explicit retry and never submits an enclosing form', async () => {
  const retry = vi.fn();
  const user = userEvent.setup();
  render(<ErrorState title="Falha" description="Tente mais tarde." onRetry={retry} />);
  const button = screen.getByRole('button', { name: 'Tentar novamente' });
  expect(button).toHaveAttribute('type', 'button');
  await user.click(button);
  expect(retry).toHaveBeenCalledTimes(1);
});
