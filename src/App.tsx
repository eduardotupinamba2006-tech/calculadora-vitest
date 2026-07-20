import { Calculator } from './Calculator';
import './App.css';

function App() {
  return (
    <div className="page">
      <header>
        <h1>🧮 Calculadora com Testes Automatizados</h1>
        <p>Componente React coberto por testes unitários e de integração com <strong>Vitest</strong> + <strong>Testing Library</strong>.</p>
      </header>
      <Calculator />
    </div>
  );
}

export default App;
