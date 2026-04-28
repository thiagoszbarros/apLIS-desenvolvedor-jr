/**
 * @fileoverview Componente raiz da aplicação — Clínica Saúde.
 *
 * Este componente é responsável por:
 *   1. Configurar o BrowserRouter (React Router DOM) para navegação SPA.
 *   2. Definir a estrutura de layout global: Sidebar fixa à esquerda + área de conteúdo principal.
 *   3. Mapear as rotas da aplicação para seus respectivos componentes de página.
 *
 * Rotas disponíveis:
 *   /           → Redireciona automaticamente para /medicos
 *   /medicos    → Página de gerenciamento de médicos (backend PHP)
 *   /pacientes  → Página de gerenciamento de pacientes (backend Node.js)
 *
 * O import de './i18n' inicializa a configuração de internacionalização
 * (react-i18next) antes que qualquer componente seja renderizado.
 */
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// Componente da barra de navegação lateral com links para as páginas
import Sidebar from './components/Sidebar';

// Páginas da aplicação
import Medicos from './pages/Medicos';       // Consome API PHP (localhost:8000)
import Pacientes from './pages/Pacientes';   // Consome API Node.js (localhost:3001)

// Inicializa o sistema de internacionalização (i18next) globalmente
import './i18n';

/**
 * Componente App — raiz da árvore de componentes.
 *
 * Utiliza o layout de duas colunas definido pela classe CSS `.app-container`:
 *   - Coluna esquerda fixa: <Sidebar> com navegação
 *   - Coluna direita scrollável: <main> com o conteúdo da rota ativa
 *
 * @returns {JSX.Element} Estrutura principal da aplicação com roteamento configurado.
 */
function App() {
  return (
    // BrowserRouter habilita navegação baseada na History API do browser (sem recarregar a página)
    <BrowserRouter>
      {/* Container principal do layout: sidebar + conteúdo */}
      <div className="app-container">

        {/* Barra lateral de navegação — sempre visível independente da rota */}
        <Sidebar />

        {/* Área de conteúdo principal — renderiza a página correspondente à URL atual */}
        <main className="main-content">
          <Routes>
            {/* Rota raiz: redireciona para /medicos como página inicial padrão */}
            <Route path="/" element={<Navigate to="/medicos" replace />} />

            {/* Página de listagem e gerenciamento de médicos */}
            <Route path="/medicos" element={<Medicos />} />

            {/* Página de listagem e gerenciamento de pacientes */}
            <Route path="/pacientes" element={<Pacientes />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
