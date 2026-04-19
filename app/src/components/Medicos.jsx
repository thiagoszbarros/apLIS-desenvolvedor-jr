import { card, input, btn, lista, item, btnEdit, btnDelete } from '../styles/appStyles';

function Medicos({
  medicos,
  novoMedico,
  setNovoMedico,
  cadastrarMedico,
  editarMedico,
  deletarMedico
}) {
  return (
    <div>
      <h2>Médicos</h2>

      <div style={card}>
        <h3>Cadastrar Médico</h3>

        <input
          style={input}
          placeholder="Nome"
          value={novoMedico.nome}
          onChange={e => setNovoMedico({ ...novoMedico, nome: e.target.value })}
        />

        <input
          style={input}
          placeholder="CRM"
          value={novoMedico.CRM}
          onChange={e => setNovoMedico({ ...novoMedico, CRM: e.target.value })}
        />

        <input
          style={input}
          placeholder="UF"
          value={novoMedico.UFCRM}
          onChange={e => setNovoMedico({ ...novoMedico, UFCRM: e.target.value })}
        />

        <button style={btn} onClick={cadastrarMedico}>
          {novoMedico.id ? 'Atualizar' : 'Salvar'}
        </button>
      </div>

      <ul style={lista}>
        {medicos.map(m => (
          <li key={m.id} style={item}>
            <span>{m.nome} - {m.CRM}/{m.UFCRM}</span>
            <div>
              <button style={btnEdit} onClick={() => editarMedico(m)}>Editar</button>
              <button style={btnDelete} onClick={() => deletarMedico(m.id)}>Excluir</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Medicos;