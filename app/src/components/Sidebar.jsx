/**
 * Sidebar — barra de navegação lateral do sistema Clínica Saúde.
 * Exibe o logotipo, links de navegação, e o seletor de idioma.
 */
import React from 'react';
import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Stethoscope, Users, Heart } from 'lucide-react';

const Sidebar = () => {
  const { t, i18n } = useTranslation();

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  return (
    <div className="sidebar">

      {/* ── Cabeçalho / Logo ─────────────────────────────── */}
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <div className="sidebar-logo-icon">
            <Heart size={18} color="#ffffff" fill="#ffffff" />
          </div>
          <div>
            <div className="sidebar-title">Clínica Saúde</div>
            <div className="sidebar-subtitle">Sistema de Gestão</div>
          </div>
        </div>
      </div>

      {/* ── Navegação ────────────────────────────────────── */}
      <nav className="sidebar-nav">
        <div className="nav-section-label">Menu</div>

        <NavLink
          to="/medicos"
          className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
        >
          <Stethoscope size={18} />
          {t('menu_medicos')}
        </NavLink>

        <NavLink
          to="/pacientes"
          className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
        >
          <Users size={18} />
          {t('menu_pacientes')}
        </NavLink>
      </nav>

      {/* ── Rodapé: seletor de idioma ─────────────────────── */}
      <div className="sidebar-footer">
        <div className="language-switcher">
          <button
            className={`lang-btn ${i18n.language.startsWith('pt') ? 'active' : ''}`}
            onClick={() => changeLanguage('pt')}
            title="Português"
          >
            PT
          </button>
          <button
            className={`lang-btn ${i18n.language.startsWith('en') ? 'active' : ''}`}
            onClick={() => changeLanguage('en')}
            title="English"
          >
            EN
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
