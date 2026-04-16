import { useState } from 'react';
import { useTranslation } from 'react-i18next';

export default function Sidebar({ active, setActive }) {
  const { t, i18n } = useTranslation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const toggleLang = () => {
    const newLang = i18n.language === 'pt' ? 'en' : 'pt';
    i18n.changeLanguage(newLang);
    localStorage.setItem('lang', newLang);
  };

  const handleNav = (page) => {
    setActive(page);
    setMobileOpen(false);
  };

  return (
    <>
      {/* Mobile Header */}
      <header className="mobile-header">
        <button className="hamburger-btn" onClick={() => setMobileOpen(!mobileOpen)}>
          ☰
        </button>
        <h3>⚕️ {t('app.title')}</h3>
      </header>

      {/* Overlay */}
      {mobileOpen && <div className="sidebar-overlay" onClick={() => setMobileOpen(false)} />}

      {/* Sidebar */}
      <aside className={`sidebar ${mobileOpen ? 'sidebar-open' : ''}`}>
        <div className="sidebar-header">
          <div className="sidebar-logo">⚕️</div>
          <h3>{t('app.title')}</h3>
        </div>

        <nav className="sidebar-nav">
          <button
            className={`sidebar-btn ${active === 'medicos' ? 'sidebar-btn-active' : ''}`}
            onClick={() => handleNav('medicos')}
          >
            <span className="sidebar-icon">🩺</span>
            <span>{t('sidebar.medicos')}</span>
          </button>
          <button
            className={`sidebar-btn ${active === 'pacientes' ? 'sidebar-btn-active' : ''}`}
            onClick={() => handleNav('pacientes')}
          >
            <span className="sidebar-icon">👤</span>
            <span>{t('sidebar.pacientes')}</span>
          </button>
        </nav>

        <div className="sidebar-footer">
          <button className="lang-btn" onClick={toggleLang}>
            🌐 {i18n.language === 'pt' ? 'English' : 'Português'}
          </button>
        </div>
      </aside>
    </>
  );
}
