import { describe, it, expect } from 'vitest';
import { compute, formatResult } from './calculatorLogic';

describe('compute', () => {
  it('soma dois números corretamente', () => {
    expect(compute(2, 3, '+')).toBe(5);
  });

  it('subtrai dois números corretamente', () => {
    expect(compute(10, 4, '-')).toBe(6);
  });

  it('multiplica dois números corretamente', () => {
    expect(compute(6, 7, '×')).toBe(42);
  });

  it('divide dois números corretamente', () => {
    expect(compute(20, 4, '÷')).toBe(5);
  });

  it('lança um erro ao dividir por zero', () => {
    expect(() => compute(10, 0, '÷')).toThrowError('Não é possível dividir por zero');
  });

  it('lida com números negativos', () => {
    expect(compute(-5, 3, '+')).toBe(-2);
  });

  it('lida com casas decimais', () => {
    expect(compute(0.1, 0.2, '+')).toBeCloseTo(0.3);
  });
});

describe('formatResult', () => {
  it('formata um número inteiro sem casas decimais extras', () => {
    expect(formatResult(5)).toBe('5');
  });

  it('arredonda erros de ponto flutuante', () => {
    expect(formatResult(0.1 + 0.2)).toBe('0.3');
  });

  it('retorna "Erro" para valores não finitos (Infinity/NaN)', () => {
    expect(formatResult(Infinity)).toBe('Erro');
    expect(formatResult(NaN)).toBe('Erro');
  });
});
