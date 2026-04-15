import React from 'react';
import { NavLink } from 'react-router-dom';
import { Stethoscope, UserRound, Globe, Activity } from 'lucide-react';
import { useLanguage } from '../App';

const Sidebar = () => {
  const { language, toggleLanguage, t } = useLanguage();

  return (
    <aside className="glass" style={{
      width: '260px',
      height: '100vh',
      padding: '2rem 1.5rem',
      display: 'flex',
      flexDirection: 'column',
      gap: '2.5rem',
      backgroundColor: 'var(--bg-sidebar)',
      borderColor: 'transparent',
      borderRight: '1px solid var(--border)'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <div style={{
          backgroundColor: 'var(--accent)',
          padding: '0.5rem',
          borderRadius: '12px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <Activity size={24} color="#000" />
        </div>
        <h1 className="gradient-text" style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>apLIS</h1>
      </div>

      <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', flex: 1 }}>
        <NavLink 
          to="/doctors" 
          style={({ isActive }) => ({
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            padding: '0.875rem 1rem',
            borderRadius: '12px',
            textDecoration: 'none',
            color: isActive ? 'var(--accent)' : 'var(--text-muted)',
            backgroundColor: isActive ? 'rgba(6, 182, 212, 0.1)' : 'transparent',
            transition: 'all 0.2s ease'
          })}
        >
          <Stethoscope size={20} />
          <span style={{ fontWeight: '500' }}>{t.doctors}</span>
        </NavLink>

        <NavLink 
          to="/patients" 
          style={({ isActive }) => ({
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            padding: '0.875rem 1rem',
            borderRadius: '12px',
            textDecoration: 'none',
            color: isActive ? 'var(--accent)' : 'var(--text-muted)',
            backgroundColor: isActive ? 'rgba(6, 182, 212, 0.1)' : 'transparent',
            transition: 'all 0.2s ease'
          })}
        >
          <UserRound size={20} />
          <span style={{ fontWeight: '500' }}>{t.patients}</span>
        </NavLink>
      </nav>

      <button 
        onClick={toggleLanguage}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '1rem',
          padding: '0.875rem 1rem',
          borderRadius: '12px',
          backgroundColor: 'rgba(255, 255, 255, 0.05)',
          color: 'var(--text-main)',
          fontSize: '0.875rem',
          fontWeight: '500'
        }}
        onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)'}
        onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)'}
      >
        <Globe size={18} />
        <span>{language.toUpperCase()}</span>
      </button>
    </aside>
  );
};

export default Sidebar;
