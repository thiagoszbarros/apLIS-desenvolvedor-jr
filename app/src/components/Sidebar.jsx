import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
// Importando os ícones
import { Stethoscope, Users, Activity } from 'lucide-react'; 

const Sidebar = () => {
  const { t, i18n } = useTranslation();

  const mudarIdioma = (sigla) => {
    i18n.changeLanguage(sigla);
  };

  return (
    <aside className="w-64 bg-white shadow-lg flex flex-col h-full border-r border-gray-100">
      <div className="p-6 border-b border-gray-50 flex items-center gap-3">
        {/* Ícone da Clínica */}
        <div className="bg-blue-600 p-2 rounded-lg">
          <Activity className="text-white w-6 h-6" />
        </div>
        <h1 className="text-xl font-bold text-gray-800 tracking-tight">{t('clinica')}</h1>
      </div>
      
      <nav className="flex-1 p-4 space-y-2 mt-4">
        <NavLink
          to="/medicos"
          className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 font-medium ${
              isActive 
                ? 'bg-blue-50 text-blue-700 shadow-sm border border-blue-100' 
                : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
            }`
          }
        >
          <Stethoscope className="w-5 h-5" />
          {t('medicos')}
        </NavLink>
        
        <NavLink
          to="/pacientes"
          className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 font-medium ${
              isActive 
                ? 'bg-blue-50 text-blue-700 shadow-sm border border-blue-100' 
                : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
            }`
          }
        >
          <Users className="w-5 h-5" />
          {t('pacientes')}
        </NavLink>
      </nav>

      <div className="p-6 bg-gray-50/50 border-t border-gray-100">
        <p className="text-xs text-gray-400 mb-3 font-semibold uppercase tracking-wider">{t('mudar_idioma')}</p>
        <div className="flex gap-2">
          <button 
            onClick={() => mudarIdioma('pt')}
            className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all cursor-pointer ${
                i18n.language === 'pt' 
                ? 'bg-white text-blue-700 shadow-sm border border-gray-200' 
                : 'text-gray-500 hover:bg-gray-200 border border-transparent'
            }`}
          >
            PT
          </button>
          <button 
            onClick={() => mudarIdioma('en')}
            className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all cursor-pointer ${
                i18n.language === 'en' 
                ? 'bg-white text-blue-700 shadow-sm border border-gray-200' 
                : 'text-gray-500 hover:bg-gray-200 border border-transparent'
            }`}
          >
            EN
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;