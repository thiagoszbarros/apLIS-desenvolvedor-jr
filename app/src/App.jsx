import { Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Medicos from './pages/Medicos';
import Pacientes from './pages/Pacientes';

function App() {
  return (
    <div className="flex h-screen bg-gray-50">
      {/* Menu Fixo na Esquerda */}
      <Sidebar />

      {/* Área de Conteúdo Dinâmico */}
      <main className="flex-1 p-8 overflow-y-auto">
        <Routes>
          {/* Redireciona a rota raiz direto para médicos */}
          <Route path="/" element={<Navigate to="/medicos" replace />} />
          <Route path="/medicos" element={<Medicos />} />
          <Route path="/pacientes" element={<Pacientes />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;