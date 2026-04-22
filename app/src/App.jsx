import { useState } from 'react'
import Sidebar from './components/Sidebar';
import MedicoList from './components/MedicoList';
import PacienteList from './components/PacienteList';

function App() {
  const [page, setPage] = useState('medicos')

  return (
    <div className="flex">
      <Sidebar setPage={setPage} />
      <main className="flex-1 p-4">
        {page === 'medicos' && <MedicoList />}
        {page === 'pacientes' && <PacienteList />}
      </main>
    </div>
  )
}

export default App
