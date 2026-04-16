import { useState } from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Sidebar from './components/Sidebar';
import MedicosPage from './pages/MedicosPage';
import PacientesPage from './pages/PacientesPage';
import './i18n';
import './App.css';

export default function App() {
  const [active, setActive] = useState('medicos');
  return (
    <div className="app-layout">
      <Sidebar active={active} setActive={setActive} />
      <main className="app-main">
        {active === 'medicos' ? <MedicosPage /> : <PacientesPage />}
      </main>
      <ToastContainer
        position="top-right"
        autoClose={3500}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </div>
  );
}
