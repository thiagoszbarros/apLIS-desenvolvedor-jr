import { useState, useEffect } from 'react';
import { PacientesList } from '../components/PacientesList';
import { PacienteForm } from '../components/PacienteForm';
import { pacientesAPI } from '../services/pacientesAPI';

export function PacientesPage() {
  const [pacientes, setPacientes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingPaciente, setEditingPaciente] = useState(null);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    loadPacientes();
  }, []);

  const loadPacientes = async () => {
    setLoading(true);
    try {
      const data = await pacientesAPI.getAll();
      setPacientes(data);
    } catch (error) {
      setMessage({ type: 'error', text: error.message });
    } finally {
      setLoading(false);
    }
  };

  const handleAddNew = () => {
    setEditingPaciente(null);
    setShowForm(true);
  };

  const handleEdit = (paciente) => {
    setEditingPaciente(paciente);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Tem certeza que deseja deletar este paciente?')) {
      try {
        await pacientesAPI.delete(id);
        setMessage({ type: 'success', text: 'Paciente deletado com sucesso' });
        await loadPacientes();
      } catch (error) {
        setMessage({ type: 'error', text: error.message });
      }
    }
  };

  const handleSubmit = async (formData) => {
    setLoading(true);
    try {
      if (editingPaciente) {
        await pacientesAPI.update(editingPaciente.id, formData);
        setMessage({ type: 'success', text: 'Paciente atualizado com sucesso' });
      } else {
        await pacientesAPI.create(formData);
        setMessage({ type: 'success', text: 'Paciente criado com sucesso' });
      }
      setShowForm(false);
      setEditingPaciente(null);
      await loadPacientes();
    } catch (error) {
      setMessage({ type: 'error', text: error.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {message && (
        <div className={`mb-4 p-4 rounded-lg ${
          message.type === 'success' 
            ? 'bg-green-100 text-green-700' 
            : 'bg-red-100 text-red-700'
        }`}>
          {message.text}
        </div>
      )}

      <PacientesList
        pacientes={pacientes}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onAddNew={handleAddNew}
        loading={loading}
      />

      {showForm && (
        <PacienteForm
          paciente={editingPaciente}
          onSubmit={handleSubmit}
          onCancel={() => setShowForm(false)}
          loading={loading}
        />
      )}
    </div>
  );
}
