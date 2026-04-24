import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { HomePage } from './pages/HomePage';
import { MedicosPage } from './pages/MedicosPage';
import { PacientesPage } from './pages/PacientesPage';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'medicos':
        return <MedicosPage />;
      case 'pacientes':
        return <PacientesPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar active={currentPage} onNavigate={setCurrentPage} />
      <main className="ml-64 flex-1 p-8">
        <div className="max-w-7xl mx-auto">
          {renderPage()}
        </div>
      </main>
    </div>
  );
}

export default App;
