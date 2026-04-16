import { NavLink, Outlet } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import LanguageToggle from './language-toggle'

export default function App() {
  const { t } = useTranslation()

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <header className="sidebar-header">
          <span className="sidebar-title">{t('app.title')}</span>
          <LanguageToggle />
        </header>
        <nav className="sidebar-nav" aria-label={t('app.title')}>
          <NavLink to="/medicos" className="nav-link">
            {t('nav.medicos')}
          </NavLink>
          <NavLink to="/pacientes" className="nav-link">
            {t('nav.pacientes')}
          </NavLink>
        </nav>
      </aside>
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  )
}
