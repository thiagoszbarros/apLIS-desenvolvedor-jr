/**
 * @fileoverview Ponto de entrada principal da aplicação React — Clínica Saúde.
 *
 * Este arquivo é o primeiro a ser executado pelo Vite ao carregar a aplicação.
 * Suas responsabilidades são:
 *   1. Montar a árvore de componentes React no elemento <div id="root"> do index.html.
 *   2. Importar o CSS global (index.css) que define o design system completo.
 *   3. Envolver a aplicação em <StrictMode> para detectar problemas em desenvolvimento.
 *
 * O <StrictMode> não afeta o comportamento em produção — ele apenas ativa
 * verificações adicionais e avisos durante o desenvolvimento, como detectar
 * efeitos colaterais inesperados e uso de APIs obsoletas.
 */
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// CSS global do sistema de design — define todas as variáveis CSS,
// estilos do layout, tabelas, modais, formulários e utilitários
import './index.css'

// Componente raiz da aplicação — configura o roteamento e a estrutura principal
import App from './App.jsx'

/**
 * Monta a aplicação React no elemento HTML com id="root".
 * createRoot é a API moderna do React 18+ para renderização concorrente.
 */
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
