import React, { useState, useEffect } from 'react';
import { apiNode } from '../services/api';
import DataTable from '../components/DataTable';
import ConfirmModal from '../components/ConfirmModal';
import { Plus, SortAsc, SortDesc } from 'lucide-react';
import { useLanguage } from '../App';
import { motion, AnimatePresence } from 'framer-motion';

const Patients = () => {
  const { t, showToast, language } = useLanguage();
  const [data, setData] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [sort, setSort] = useState({ field: 'created_at', order: 'DESC' });
  const [formData, setFormData] = useState({ nome: '', dataNascimento: '', carteirinha: '', cpf: '' });

  const fetchPatients = async (page = 1, currentSort = sort) => {
    setLoading(true);
    try {
      const response = await apiNode.get(`/pacientes`, {
        params: {
          page,
          limit: 10,
          sort: currentSort.field,
          order: currentSort.order
        }
      });
      setData(response.data.data);
      setPagination(response.data.pagination);
    } catch (error) {
      console.error('Erro ao buscar pacientes:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      let response;
      if (editingId) {
        response = await apiNode.put(`/pacientes/${editingId}`, formData);
      } else {
        response = await apiNode.post('/pacientes', formData);
      }
      showToast(response.data.message);
      setShowModal(false);
      setEditingId(null);
      setFormData({ nome: '', dataNascimento: '', carteirinha: '', cpf: '' });
      fetchPatients();
    } catch (error) {
      showToast(error.response?.data?.error || 'Erro ao processar solicitação');
    }
  };

  const handleEdit = (patient) => {
    setEditingId(patient.id);
    setFormData({ 
      nome: patient.nome, 
      dataNascimento: patient.dataNascimento, 
      carteirinha: patient.carteirinha, 
      cpf: patient.cpf 
    });
    setShowModal(true);
  };

  const confirmDelete = (id) => {
    setDeleteId(id);
    setShowDeleteModal(true);
  };

  const handleDelete = async () => {
    try {
      const response = await apiNode.delete(`/pacientes/${deleteId}`);
      showToast(response.data.message);
      setShowDeleteModal(false);
      fetchPatients();
    } catch (error) {
      showToast('Erro ao excluir paciente');
    }
  };

  const handleSort = (field) => {
    const newOrder = sort.field === field && sort.order === 'ASC' ? 'DESC' : 'ASC';
    const newSort = { field, order: newOrder };
    setSort(newSort);
    fetchPatients(1, newSort);
  };

  const columns = [
    { 
      header: (
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }} onClick={() => handleSort('nome')}>
          {t.name} 
          {sort.field === 'nome' ? (sort.order === 'ASC' ? <SortAsc size={14} /> : <SortDesc size={14} />) : <SortAsc size={14} style={{ opacity: 0.2 }} />}
        </div>
      ), 
      accessor: 'nome' 
    },
    { 
      header: (
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }} onClick={() => handleSort('dataNascimento')}>
          {t.birth} 
          {sort.field === 'dataNascimento' ? (sort.order === 'ASC' ? <SortAsc size={14} /> : <SortDesc size={14} />) : <SortAsc size={14} style={{ opacity: 0.2 }} />}
        </div>
      ), 
      accessor: 'dataNascimento',
      render: (row) => row.dataNascimento ? new Date(row.dataNascimento).toLocaleDateString(language === 'pt' ? 'pt-BR' : 'en-US', { timeZone: 'UTC' }) : '-'
    },
    { header: t.card, accessor: 'carteirinha' },
    { header: t.cpf, accessor: 'cpf' }
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
        <div>
          <h2 style={{ fontSize: '1.875rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>{t.patients}</h2>
          <p style={{ color: 'var(--text-muted)' }}>{t.manage_patients}</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button 
            onClick={() => {
              setEditingId(null);
              setFormData({ nome: '', dataNascimento: '', carteirinha: '', cpf: '' });
              setShowModal(true);
            }}
            style={{
              display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1.25rem',
              borderRadius: '12px', backgroundColor: 'var(--accent)', color: '#000', fontWeight: 'bold'
            }}
          >
            <Plus size={20} /> {t.add_patient}
          </button>
        </div>
      </header>

      <DataTable 
        columns={columns} 
        data={data} 
        pagination={pagination} 
        onPageChange={fetchPatients} 
        onEdit={handleEdit}
        onDelete={confirmDelete}
        loading={loading} 
      />

      <ConfirmModal 
        isOpen={showDeleteModal} 
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleDelete}
      />

      <AnimatePresence>
        {showModal && (
          <div style={{
            position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.7)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100,
            backdropFilter: 'blur(4px)'
          }}>
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              className="glass"
              style={{ padding: '2.5rem', borderRadius: '24px', width: '100%', maxWidth: '450px' }}
            >
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>{editingId ? t.edit_patient : t.add_patient}</h3>
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <label style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>{t.name}</label>
                  <input 
                    required 
                    type="text" 
                    value={formData.nome}
                    onChange={(e) => setFormData({...formData, nome: e.target.value})}
                    style={{ padding: '0.75rem 1rem', borderRadius: '12px', backgroundColor: 'var(--bg-main)', border: '1px solid var(--border)', color: '#fff' }}
                  />
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>{t.birth}</label>
                    <input 
                      type="date" 
                      value={formData.dataNascimento}
                      onChange={(e) => setFormData({...formData, dataNascimento: e.target.value})}
                      style={{ padding: '0.75rem 1rem', borderRadius: '12px', backgroundColor: 'var(--bg-main)', border: '1px solid var(--border)', color: '#fff' }}
                    />
                  </div>
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>{t.card}</label>
                    <input 
                      type="text" 
                      value={formData.carteirinha}
                      onChange={(e) => setFormData({...formData, carteirinha: e.target.value})}
                      style={{ padding: '0.75rem 1rem', borderRadius: '12px', backgroundColor: 'var(--bg-main)', border: '1px solid var(--border)', color: '#fff' }}
                    />
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <label style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>{t.cpf}</label>
                  <input 
                    required 
                    type="text" 
                    maxLength="11"
                    value={formData.cpf}
                    onChange={(e) => setFormData({...formData, cpf: e.target.value.replace(/\D/g, '')})}
                    style={{ padding: '0.75rem 1rem', borderRadius: '12px', backgroundColor: 'var(--bg-main)', border: '1px solid var(--border)', color: '#fff' }}
                  />
                </div>
                <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                  <button type="button" onClick={() => setShowModal(false)} style={{ flex: 1, padding: '0.75rem', borderRadius: '12px', backgroundColor: 'transparent', color: 'var(--text-muted)' }}>{t.cancel}</button>
                  <button type="submit" style={{ flex: 2, padding: '0.75rem', borderRadius: '12px', backgroundColor: 'var(--accent)', color: '#000', fontWeight: 'bold' }}>{t.save}</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Patients;
