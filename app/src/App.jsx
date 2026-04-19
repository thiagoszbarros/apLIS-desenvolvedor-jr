import { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Medicos from './components/Medicos';
import Pacientes from './components/Pacientes';
import { layout, content } from './styles/appStyles';
import { listarMedicos, salvarMedico, excluirMedico } from './services/medicoService';
import { listarPacientes, salvarPaciente, excluirPaciente } from './services/pacienteService';

function App() {
  const [medicos, setMedicos] = useState([]);
  const [pacientes, setPacientes] = useState([]);
  const [view, setView] = useState('medicos');

  const [novoMedico, setNovoMedico] = useState({
    id: null,
    nome: '',
    CRM: '',
    UFCRM: ''
  });

  const [novoPaciente, setNovoPaciente] = useState({
    id: null,
    nome: '',
    dataNascimento: '',
    carteirinha: '',
    cpf: ''
  });

  const carregarMedicos = async () => {
    const data = await listarMedicos();
    setMedicos(data);
  };

  const carregarPacientes = async () => {
    const data = await listarPacientes();
    setPacientes(data);
  };

  const cadastrarMedico = async () => {
    await salvarMedico(novoMedico);
    setNovoMedico({ id: null, nome: '', CRM: '', UFCRM: '' });
    carregarMedicos();
  };

  const cadastrarPaciente = async () => {
    if (novoPaciente.id) {
      await fetch(`http://localhost:3001/api/v1/pacientes/${novoPaciente.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(novoPaciente)
      });
    } else {
      await fetch('http://localhost:3001/api/v1/pacientes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(novoPaciente)
      });
    }

    setNovoPaciente({
      id: null,
      nome: '',
      dataNascimento: '',
      carteirinha: '',
      cpf: ''
    });

    carregarPacientes();
  };

  const deletarMedico = async (id) => {
    await excluirMedico(id);
    carregarMedicos();
  };

  const deletarPaciente = async (id) => {
    await excluirPaciente(id);
    carregarPacientes();
  };

  const editarMedico = (medico) => {
    setNovoMedico(medico);
  };

  const editarPaciente = (paciente) => {
    setNovoPaciente(paciente);
  };

  const limparFormularioMedico = () => {
  setNovoMedico({
    id: null,
    nome: '',
    CRM: '',
    UFCRM: ''
  });
};

const limparFormularioPaciente = () => {
  setNovoPaciente({
    id: null,
    nome: '',
    dataNascimento: '',
    carteirinha: '',
    cpf: ''
  });
};

const abrirMedicos = () => {
  limparFormularioPaciente();
  limparFormularioMedico();
  setView('medicos');
};

const abrirPacientes = () => {
  limparFormularioMedico();
  limparFormularioPaciente();
  setView('pacientes');
};

  useEffect(() => {
    carregarMedicos();
    carregarPacientes();
  }, []);

  return (
    <div style={layout}>
      <Sidebar abrirMedicos={abrirMedicos} abrirPacientes={abrirPacientes} />

      <div style={content}>
        {view === 'medicos' && (
          <Medicos
            medicos={medicos}
            novoMedico={novoMedico}
            setNovoMedico={setNovoMedico}
            cadastrarMedico={cadastrarMedico}
            editarMedico={editarMedico}
            deletarMedico={deletarMedico}
          />
        )}

        {view === 'pacientes' && (
          <Pacientes
            pacientes={pacientes}
            novoPaciente={novoPaciente}
            setNovoPaciente={setNovoPaciente}
            cadastrarPaciente={cadastrarPaciente}
            editarPaciente={editarPaciente}
            deletarPaciente={deletarPaciente}
          />
        )}
      </div>
    </div>
  );
}

export default App;