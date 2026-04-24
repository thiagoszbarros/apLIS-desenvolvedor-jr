import { FaEdit, FaTrash, FaPlus } from 'react-icons/fa';

export function PacientesList({ pacientes, onEdit, onDelete, onAddNew, loading }) {
  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-gray-500">Carregando...</div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Pacientes</h2>
        <button
          onClick={onAddNew}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          <FaPlus /> Novo Paciente
        </button>
      </div>

      {pacientes.length === 0 ? (
        <div className="bg-white rounded-lg shadow p-8 text-center text-gray-500">
          Nenhum paciente cadastrado. Clique no botão "Novo Paciente" para adicionar.
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-100 border-b">
                <th className="px-6 py-3 text-left font-semibold text-gray-700">ID</th>
                <th className="px-6 py-3 text-left font-semibold text-gray-700">Nome</th>
                <th className="px-6 py-3 text-left font-semibold text-gray-700">Data Nascimento</th>
                <th className="px-6 py-3 text-left font-semibold text-gray-700">Carteirinha</th>
                <th className="px-6 py-3 text-left font-semibold text-gray-700">CPF</th>
                <th className="px-6 py-3 text-center font-semibold text-gray-700">Ações</th>
              </tr>
            </thead>
            <tbody>
              {pacientes.map(paciente => (
                <tr key={paciente.id} className="border-b hover:bg-gray-50">
                  <td className="px-6 py-3 text-gray-800">{paciente.id}</td>
                  <td className="px-6 py-3 text-gray-800">{paciente.nome}</td>
                  <td className="px-6 py-3 text-gray-800">{paciente.dataNascimento}</td>
                  <td className="px-6 py-3 text-gray-800">{paciente.carteirinha}</td>
                  <td className="px-6 py-3 text-gray-800">{paciente.cpf}</td>
                  <td className="px-6 py-3 flex justify-center gap-2">
                    <button
                      onClick={() => onEdit(paciente)}
                      className="bg-yellow-500 text-white p-2 rounded hover:bg-yellow-600 transition-colors"
                      title="Editar"
                    >
                      <FaEdit />
                    </button>
                    <button
                      onClick={() => onDelete(paciente.id)}
                      className="bg-red-500 text-white p-2 rounded hover:bg-red-600 transition-colors"
                      title="Deletar"
                    >
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
