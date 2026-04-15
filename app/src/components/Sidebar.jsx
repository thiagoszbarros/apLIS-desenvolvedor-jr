import { NavLink } from 'react-router-dom';
import { Stethoscope, UserRound, Globe, Activity, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../App';
import { motion } from 'framer-motion';

const Sidebar = ({ isCollapsed, setIsCollapsed }) => {
  const { language, toggleLanguage, t } = useLanguage();

  return (
    <div style={{ position: 'relative', zIndex: 100 }}>
      <button 
        onClick={() => setIsCollapsed(!isCollapsed)}
        style={{
          position: 'absolute', 
          top: '2rem', 
          right: '0',
          transform: 'translateX(50%)',
          width: '28px', 
          height: '28px', 
          borderRadius: '8px',
          backgroundColor: 'var(--accent)', 
          color: '#000',
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          zIndex: 110, 
          cursor: 'pointer', 
          border: 'none',
          boxShadow: '0 4px 12px rgba(0,0,0,0.5)',
          transition: 'all 0.2s ease'
        }}
        onMouseOver={(e) => e.currentTarget.style.transform = 'translateX(50%) scale(1.1)'}
        onMouseOut={(e) => e.currentTarget.style.transform = 'translateX(50%) scale(1)'}
      >
        {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} /> }
      </button>

      <motion.aside 
        animate={{ width: isCollapsed ? '80px' : '260px' }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="glass" 
        style={{
          height: '100vh',
          padding: '2rem 1rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '2.5rem',
          backgroundColor: 'var(--bg-sidebar)',
          borderColor: 'transparent',
          borderRight: '1px solid var(--border)',
          overflow: 'hidden'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', overflow: 'hidden' }}>
          <div style={{
            backgroundColor: 'var(--accent)',
            padding: '0.5rem',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            minWidth: '40px'
          }}>
            <Activity size={24} color="#000" />
          </div>
          {!isCollapsed && (
            <motion.h1 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              className="gradient-text" style={{ fontSize: '1.5rem', fontWeight: 'bold', whiteSpace: 'nowrap' }}
            >
              apLIS
            </motion.h1>
          )}
        </div>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', flex: 1, overflow: 'hidden' }}>
          <NavLink 
            to="/doctors" 
            title={isCollapsed ? t.doctors : ''}
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              padding: '0.875rem 1rem',
              borderRadius: '12px',
              textDecoration: 'none',
              color: isActive ? 'var(--accent)' : 'var(--text-muted)',
              backgroundColor: isActive ? 'rgba(6, 182, 212, 0.1)' : 'transparent',
              transition: 'all 0.2s ease',
              whiteSpace: 'nowrap'
            })}
          >
            <Stethoscope size={20} style={{ minWidth: '20px' }} />
            {!isCollapsed && <span>{t.doctors}</span>}
          </NavLink>

          <NavLink 
            to="/patients" 
            title={isCollapsed ? t.patients : ''}
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              padding: '0.875rem 1rem',
              borderRadius: '12px',
              textDecoration: 'none',
              color: isActive ? 'var(--accent)' : 'var(--text-muted)',
              backgroundColor: isActive ? 'rgba(6, 182, 212, 0.1)' : 'transparent',
              transition: 'all 0.2s ease',
              whiteSpace: 'nowrap'
            })}
          >
            <UserRound size={20} style={{ minWidth: '20px' }} />
            {!isCollapsed && <span>{t.patients}</span>}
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
            fontWeight: '500',
            overflow: 'hidden'
          }}
          onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)'}
          onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)'}
        >
          <Globe size={18} style={{ minWidth: '18px' }} />
          {!isCollapsed && <span>{language.toUpperCase()}</span>}
        </button>
      </motion.aside>
    </div>
  );
};

export default Sidebar;
