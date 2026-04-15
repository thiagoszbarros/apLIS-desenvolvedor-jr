import React, { useState, useEffect } from 'react';
import { apiPHP } from '../services/api';
import DataTable from '../components/DataTable';
import { Plus, UserPlus } from 'lucide-react';
import { useLanguage } from '../App';
import { motion, AnimatePresence } from 'framer-motion';

const Doctors = () => {
  const { t, showToast } = useLanguage();
  const [data, setData] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ nome: '', CRM: '', UFCRM: '' });

  const fetchDoctors = async (page = 1) => {
    setLoading(true);
    try {
      const response = await apiPHP.get(`/medicos?page=${page}&limit=10`);
      setData(response.data.data);
      setPagination(response.data.pagination);
    } catch (error) {
      console.error('Erro ao buscar médicos:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await apiPHP.put(`/medicos/${editingId}`, formData);
        showToast(t.success_doctor);
      } else {
        await apiPHP.post('/medicos', formData);
        showToast(t.success_doctor);
      }
      setShowModal(false);
      setEditingId(null);
      setFormData({ nome: '', CRM: '', UFCRM: '' });
      fetchDoctors();
    } catch (error) {
      showToast('Erro ao processar solicitação');
    }
  };

  const handleEdit = (doctor) => {
    setEditingId(doctor.id);
    setFormData({ nome: doctor.nome, CRM: doctor.CRM, UFCRM: doctor.UFCRM });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Deseja realmente excluir este médico?')) {
      try {
        await apiPHP.delete(`/medicos/${id}`);
        showToast('Médico excluído com sucesso');
        fetchDoctors();
      } catch (error) {
        showToast('Erro ao excluir médico');
      }
    }
  };

  const columns = [
    { header: 'ID', accessor: 'id' },
    { header: t.name, accessor: 'nome' },
    { header: t.crm, accessor: 'CRM' },
    { header: t.uf, accessor: 'UFCRM' }
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
        <div>
          <h2 style={{ fontSize: '1.875rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>{t.doctors}</h2>
          <p style={{ color: 'var(--text-muted)' }}>{t.manage_doctors}</p>
        </div>
        <button 
          onClick={() => {
            setEditingId(null);
            setFormData({ nome: '', CRM: '', UFCRM: '' });
            setShowModal(true);
          }}
          style={{
            display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1.25rem',
            borderRadius: '12px', backgroundColor: 'var(--accent)', color: '#000', fontWeight: 'bold'
          }}
        >
          <Plus size={20} /> {t.add_doctor}
        </button>
      </header>

      <DataTable 
        columns={columns} 
        data={data} 
        pagination={pagination} 
        onPageChange={fetchDoctors} 
        onEdit={handleEdit}
        onDelete={handleDelete}
        loading={loading} 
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
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>{t.add_doctor}</h3>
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
                    <label style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>{t.crm}</label>
                    <input 
                      required 
                      type="text" 
                      value={formData.CRM}
                      onChange={(e) => setFormData({...formData, CRM: e.target.value})}
                      style={{ padding: '0.75rem 1rem', borderRadius: '12px', backgroundColor: 'var(--bg-main)', border: '1px solid var(--border)', color: '#fff' }}
                    />
                  </div>
                  <div style={{ width: '80px', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>{t.uf}</label>
                    <input 
                      required 
                      type="text" 
                      maxLength="2"
                      value={formData.UFCRM}
                      onChange={(e) => setFormData({...formData, UFCRM: e.target.value.toUpperCase()})}
                      style={{ padding: '0.75rem 1rem', borderRadius: '12px', backgroundColor: 'var(--bg-main)', border: '1px solid var(--border)', color: '#fff', textAlign: 'center' }}
                    />
                  </div>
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

export default Doctors;
