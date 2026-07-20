export type Operator = '+' | '-' | '×' | '÷';

export function compute(a: number, b: number, operator: Operator): number {
  switch (operator) {
    case '+': return a + b;
    case '-': return a - b;
    case '×': return a * b;
    case '÷':
      if (b === 0) throw new Error('Não é possível dividir por zero');
      return a / b;
  }
}

export function formatResult(value: number): string {
  if (!Number.isFinite(value)) return 'Erro';
  const rounded = Math.round(value * 1e10) / 1e10;
  return String(rounded);
}
