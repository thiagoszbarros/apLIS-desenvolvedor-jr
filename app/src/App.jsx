import { Routes, Route, Link } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Medicos from './pages/Medicos';
import Pacientes from './pages/Pacientes';
import Inicio from './pages/Inicio';
import { useTranslation } from 'react-i18next';

function App() {
  const { t, i18n } = useTranslation(); 

  const trocarIdioma = (idioma) => {
    i18n.changeLanguage(idioma);
    localStorage.setItem('i18nextLng', idioma);
  };

  const estiloBotao = (idioma) => ({
    padding: '8px 16px',
    backgroundColor: i18n.language === idioma ? '#2563eb' : 'white',
    color: i18n.language === idioma ? 'white' : '#1f2937',
    border: '1px solid #e5e7eb',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: i18n.language === idioma ? 'bold' : 'normal'
  });
  return (
    <div className="app-container">
      
      {/* Sidebar */}
      <nav className="sidebar">
        <h2>Painel ApLIS</h2>
        <ul className="nav-list">
          <li><Link to="/">{t('inicio')}</Link></li>
          <li><Link to="/medicos">{t('medicos')}</Link></li>
          <li><Link to="/pacientes">{t('pacientes')}</Link></li>
        </ul>

        {/* Botões de idioma */}
        <div style={{ marginTop: 'auto', paddingTop: '20px', display: 'flex', gap: '10px', justifyContent: 'center' }}>
          <button onClick={() => trocarIdioma('pt')} style={estiloBotao('pt')}>PT</button>
          <button onClick={() => trocarIdioma('en')} style={estiloBotao('en')}>EN</button>
        </div>
      </nav>

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/medicos" element={<Medicos />} />
          <Route path="/pacientes" element={<Pacientes />} />
        </Routes>
      </main>

      {/* Componente para os alertas */}
      <Toaster position="top-right" />
      
    </div>
  );
}

export default App;