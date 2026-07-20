import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Calculator } from './Calculator';

function renderCalculator() {
  const user = userEvent.setup();
  render(<Calculator />);
  return { user };
}

async function pressButtons(user: ReturnType<typeof userEvent.setup>, keys: string[]) {
  for (const key of keys) {
    await user.click(screen.getByTestId(`btn-${key}`));
  }
}

describe('Calculator', () => {
  it('renderiza com 0 no display inicialmente', () => {
    render(<Calculator />);
    expect(screen.getByTestId('display')).toHaveTextContent('0');
  });

  it('digita números e mostra no display', async () => {
    const { user } = renderCalculator();
    await pressButtons(user, ['1', '2', '3']);
    expect(screen.getByTestId('display')).toHaveTextContent('123');
  });

  it('realiza uma soma simples: 5 + 3 = 8', async () => {
    const { user } = renderCalculator();
    await pressButtons(user, ['5', '+', '3', '=']);
    expect(screen.getByTestId('display')).toHaveTextContent('8');
  });

  it('realiza uma sequência de operações: 10 - 2 × 3 = 24', async () => {
    const { user } = renderCalculator();
    // Calculadora simples (sem precedência de operadores): (10 - 2) * 3
    await pressButtons(user, ['1', '0', '-', '2', '×', '3', '=']);
    expect(screen.getByTestId('display')).toHaveTextContent('24');
  });

  it('mostra "Erro" ao dividir por zero', async () => {
    const { user } = renderCalculator();
    await pressButtons(user, ['5', '÷', '0', '=']);
    expect(screen.getByTestId('display')).toHaveTextContent('Erro');
  });

  it('o botão C limpa o display e o estado', async () => {
    const { user } = renderCalculator();
    await pressButtons(user, ['9', '9']);
    await user.click(screen.getByTestId('btn-clear'));
    expect(screen.getByTestId('display')).toHaveTextContent('0');
  });

  it('não permite dois pontos decimais no mesmo número', async () => {
    const { user } = renderCalculator();
    await pressButtons(user, ['1', '.', '2', '.', '5']);
    expect(screen.getByTestId('display')).toHaveTextContent('1.25');
  });

  it('recupera de um erro ao digitar um novo número', async () => {
    const { user } = renderCalculator();
    await pressButtons(user, ['5', '÷', '0', '=']);
    expect(screen.getByTestId('display')).toHaveTextContent('Erro');
    await pressButtons(user, ['7']);
    expect(screen.getByTestId('display')).toHaveTextContent('7');
  });
});
