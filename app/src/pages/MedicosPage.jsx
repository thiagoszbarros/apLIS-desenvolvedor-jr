import { useState, useEffect } from 'react';
import { MedicosList } from '../components/MedicosList';
import { MedicoForm } from '../components/MedicoForm';
import { medicosAPI } from '../services/medicosAPI';

export function MedicosPage() {
  const [medicos, setMedicos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingMedico, setEditingMedico] = useState(null);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    loadMedicos();
  }, []);

  const loadMedicos = async () => {
    setLoading(true);
    try {
      const data = await medicosAPI.getAll();
      setMedicos(data);
    } catch (error) {
      setMessage({ type: 'error', text: error.message });
    } finally {
      setLoading(false);
    }
  };

  const handleAddNew = () => {
    setEditingMedico(null);
    setShowForm(true);
  };

  const handleEdit = (medico) => {
    setEditingMedico(medico);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Tem certeza que deseja deletar este médico?')) {
      try {
        await medicosAPI.delete(id);
        setMessage({ type: 'success', text: 'Médico deletado com sucesso' });
        await loadMedicos();
      } catch (error) {
        setMessage({ type: 'error', text: error.message });
      }
    }
  };

  const handleSubmit = async (formData) => {
    setLoading(true);
    try {
      if (editingMedico) {
        await medicosAPI.update(editingMedico.id, formData);
        setMessage({ type: 'success', text: 'Médico atualizado com sucesso' });
      } else {
        await medicosAPI.create(formData);
        setMessage({ type: 'success', text: 'Médico criado com sucesso' });
      }
      setShowForm(false);
      setEditingMedico(null);
      await loadMedicos();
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

      <MedicosList
        medicos={medicos}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onAddNew={handleAddNew}
        loading={loading}
      />

      {showForm && (
        <MedicoForm
          medico={editingMedico}
          onSubmit={handleSubmit}
          onCancel={() => setShowForm(false)}
          loading={loading}
        />
      )}
    </div>
  );
}
