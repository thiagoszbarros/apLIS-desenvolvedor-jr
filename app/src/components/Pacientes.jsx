import { card, input, btn, lista, item, btnEdit, btnDelete } from '../styles/appStyles';

function Pacientes({
  pacientes,
  novoPaciente,
  setNovoPaciente,
  cadastrarPaciente,
  editarPaciente,
  deletarPaciente
}) {
  return (
    <div>
      <h2>Pacientes</h2>

      <div style={card}>
        <h3>Cadastrar Paciente</h3>

        <input
  style={input}
  placeholder="Nome"
  value={novoPaciente.nome}
  onChange={e => setNovoPaciente({ ...novoPaciente, nome: e.target.value })}
/>

        <input
        style={input}
        placeholder="Data Nascimento"
        value={novoPaciente.dataNascimento}
        onChange={e => setNovoPaciente({ ...novoPaciente, dataNascimento: e.target.value })}
        />

        <input
        style={input}
        placeholder="Carteirinha"
        value={novoPaciente.carteirinha}
        onChange={e => setNovoPaciente({ ...novoPaciente, carteirinha: e.target.value })}
        />

        <input
        style={input}
        placeholder="CPF"
        value={novoPaciente.cpf}
        onChange={e => setNovoPaciente({ ...novoPaciente, cpf: e.target.value })}
        />

        <button style={btn} onClick={cadastrarPaciente}>
            {novoPaciente.id ? 'Atualizar' : 'Salvar'}
        </button>
      </div>

      <ul style={lista}>
        {pacientes.map(p => (
            <li key={p.id} style={item}>
            {p.nome} - {p.cpf}
            <div>
                <button style={btnEdit} onClick={() => editarPaciente(p)}>Editar</button>
                <button style={btnDelete} onClick={() => deletarPaciente(p.id)}>Excluir</button>
            </div>
            </li>
        ))}
        </ul>
    </div>
  );
}

export default Pacientes;