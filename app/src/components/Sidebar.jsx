import { btnMenu, sidebar } from '../styles/appStyles';

function Sidebar({ abrirMedicos, abrirPacientes }) {
  return (
    <div style={sidebar}>
      <h2 style={{ color: '#fff' }}>Menu</h2>
      <button onClick={abrirMedicos} style={btnMenu}>Médicos</button>
      <button onClick={abrirPacientes} style={btnMenu}>Pacientes</button>
    </div>
  );
}

export default Sidebar;