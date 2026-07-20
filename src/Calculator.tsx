import { useState } from 'react';
import { compute, formatResult } from './calculatorLogic';
import type { Operator } from './calculatorLogic';
import './Calculator.css';

const BUTTONS: (string | Operator)[] = [
  '7', '8', '9', '÷',
  '4', '5', '6', '×',
  '1', '2', '3', '-',
  '0', '.', '=', '+',
];

export function Calculator() {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [operator, setOperator] = useState<Operator | null>(null);
  const [waitingForNewValue, setWaitingForNewValue] = useState(false);
  const [error, setError] = useState(false);

  function inputDigit(digit: string) {
    if (error) {
      setDisplay(digit);
      setError(false);
      setWaitingForNewValue(false);
      return;
    }
    if (waitingForNewValue) {
      setDisplay(digit === '.' ? '0.' : digit);
      setWaitingForNewValue(false);
      return;
    }
    if (digit === '.' && display.includes('.')) return;
    setDisplay(display === '0' && digit !== '.' ? digit : display + digit);
  }

  function handleOperator(nextOperator: Operator) {
    const inputValue = Number(display);

    if (previousValue === null) {
      setPreviousValue(inputValue);
    } else if (operator && !waitingForNewValue) {
      try {
        const result = compute(previousValue, inputValue, operator);
        setDisplay(formatResult(result));
        setPreviousValue(result);
      } catch {
        setDisplay('Erro');
        setError(true);
      }
    }

    setOperator(nextOperator);
    setWaitingForNewValue(true);
  }

  function handleEquals() {
    if (operator === null || previousValue === null) return;
    const inputValue = Number(display);
    try {
      const result = compute(previousValue, inputValue, operator);
      setDisplay(formatResult(result));
      setPreviousValue(null);
      setOperator(null);
      setWaitingForNewValue(true);
    } catch {
      setDisplay('Erro');
      setError(true);
    }
  }

  function handleClear() {
    setDisplay('0');
    setPreviousValue(null);
    setOperator(null);
    setWaitingForNewValue(false);
    setError(false);
  }

  function handleButtonClick(value: string) {
    if (value === '=') return handleEquals();
    if (['+', '-', '×', '÷'].includes(value)) return handleOperator(value as Operator);
    return inputDigit(value);
  }

  return (
    <div className="calculator" data-testid="calculator">
      <div className="display" data-testid="display">{display}</div>
      <div className="buttons">
        <button className="btn btn-clear" onClick={handleClear} data-testid="btn-clear">C</button>
        {BUTTONS.map(value => (
          <button
            key={value}
            className={['+', '-', '×', '÷', '='].includes(value) ? 'btn btn-op' : 'btn'}
            onClick={() => handleButtonClick(value)}
            data-testid={`btn-${value}`}
          >
            {value}
          </button>
        ))}
      </div>
    </div>
  );
}
