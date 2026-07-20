# Calculadora com Testes Automatizados — Vitest + Testing Library

Calculadora básica em React coberta por **18 testes automatizados** (unitários + de integração), usando **Vitest** como test runner e **React Testing Library** para simular interação real do usuário.

## Como funciona

- A lógica pura de cálculo vive separada da interface, em **`calculatorLogic.ts`** (`compute()`, `formatResult()`) — isso permite testar as regras de negócio (soma, subtração, divisão por zero, arredondamento de ponto flutuante) sem precisar renderizar nenhum componente React. Ver **`calculatorLogic.test.ts`**.
- **`Calculator.test.tsx`** testa o componente de verdade: renderiza `<Calculator />` com `render()` e simula cliques reais nos botões com `userEvent.click()` — diferente de chamar funções internas diretamente, isso testa exatamente o que o usuário faria no navegador.
- Cada botão tem um `data-testid` (`btn-1`, `btn-+`, `btn-clear`, etc.) — uma prática recomendada pela Testing Library para selecionar elementos nos testes sem depender de classes CSS (que podem mudar) ou texto visível (que pode ser traduzido).
- **`vite.config.ts`** configura o ambiente de teste (`environment: 'jsdom'`, que simula um DOM de navegador em Node.js) e carrega `setupTests.ts`, que importa os matchers extras do `@testing-library/jest-dom` (como `.toHaveTextContent()`).
- Os testes cobrem inclusive **casos de borda**: divisão por zero (deve mostrar "Erro"), recuperação de um estado de erro ao digitar um novo número, e impedir dois pontos decimais no mesmo número.

## Rodando os testes
```bash
npm install
npm test            # roda todos os testes uma vez
npm run test:watch  # roda em modo watch, re-executando ao salvar
```

## Funcionalidades da calculadora
- Quatro operações básicas (+, -, ×, ÷)
- Encadeamento de operações sem apertar "="
- Tratamento de divisão por zero
- Botão de limpar (C)

## Tecnologias
- React + TypeScript
- Vitest (test runner)
- React Testing Library + `@testing-library/user-event`

## Como rodar o app
```bash
npm install
npm run dev
```
