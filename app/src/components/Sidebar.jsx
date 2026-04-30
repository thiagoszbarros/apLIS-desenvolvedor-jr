import { FaHome, FaUserMd, FaUserNurse } from 'react-icons/fa';

export function Sidebar({ active, onNavigate }) {
  const menuItems = [
    { id: 'home', label: 'Home', icon: FaHome },
    { id: 'medicos', label: 'Médicos', icon: FaUserMd },
    { id: 'pacientes', label: 'Pacientes', icon: FaUserNurse },
  ];

  return (
    <aside className="w-64 bg-blue-600 text-white h-screen fixed left-0 top-0">
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-8">APLIS</h1>
        
        <nav className="flex flex-col gap-4">
          {menuItems.map(item => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`
                  w-full flex items-center gap-3 px-4 py-3 rounded-lg
                  transition-colors duration-200
                  ${active === item.id 
                    ? 'bg-blue-800 text-white' 
                    : 'text-blue-100 hover:bg-blue-700'}
                `}
              >
                <Icon size={20} />
                <span className="text-lg">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
