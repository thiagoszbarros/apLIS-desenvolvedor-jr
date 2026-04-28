import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { apiPhp } from '../services/api';
import { Plus, Edit2, Trash2, AlertTriangle, Stethoscope, MapPin, Search } from 'lucide-react';

/**
 * Componente de visualização e gestão de Médicos.
 * Consome a API desenvolvida em PHP.
 */
const Medicos = () => {
  const { t } = useTranslation();
  const [medicos, setMedicos] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [networkError, setNetworkError] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  const [formData, setFormData] = useState({ nome: '', CRM: '', UFCRM: '' });

  const loadMedicos = async () => {
    try {
      const data = await apiPhp('/medicos');
      setMedicos(data);
      setNetworkError(false);
    } catch (e) {
      console.error(e);
      setNetworkError(true);
    }
  };

  useEffect(() => { loadMedicos(); }, []);

  const handleOpenModal = (medico = null) => {
    if (medico) {
      setEditingId(medico.id);
      setFormData({ nome: medico.nome, CRM: medico.CRM, UFCRM: medico.UFCRM });
    } else {
      setEditingId(null);
      setFormData({ nome: '', CRM: '', UFCRM: '' });
    }
    setErrorMsg('');
    setIsModalOpen(true);
  };

  const handleCloseModal = () => setIsModalOpen(false);
  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    if (!formData.nome || formData.nome.trim().length < 3) { setErrorMsg(t('error_nome_min')); return; }
    if (!formData.CRM || !/^\d{6}$/.test(formData.CRM)) { setErrorMsg(t('error_crm_digits')); return; }
    if (!formData.UFCRM || formData.UFCRM.trim().length !== 2) { setErrorMsg(t('error_uf_chars')); return; }
    try {
      if (editingId) {
        await apiPhp(`/medicos/${editingId}`, { method: 'PUT', body: JSON.stringify(formData) });
      } else {
        await apiPhp('/medicos', { method: 'POST', body: JSON.stringify(formData) });
      }
      loadMedicos();
      handleCloseModal();
    } catch (e) {
      setErrorMsg(e.message || t('invalid_data'));
    }
  };

  const handleDelete = (id) => setConfirmDeleteId(id);

  const confirmDelete = async () => {
    try {
      await apiPhp(`/medicos/${confirmDeleteId}`, { method: 'DELETE' });
      loadMedicos();
    } catch (e) {
      console.error(e);
      setNetworkError(true);
    } finally {
      setConfirmDeleteId(null);
    }
  };

  const filteredMedicos = medicos.filter(m => {
    const query = searchQuery.toLowerCase();
    return String(m.id).includes(query) ||
           m.nome.toLowerCase().includes(query) ||
           m.CRM.toLowerCase().includes(query) ||
           m.UFCRM.toLowerCase().includes(query);
  });

  // Calcula UFs únicas para o card de métricas
  const ufsUnicas = [...new Set(medicos.map(m => m.UFCRM))].length;

  // Paleta de cores para badges de UF
  const ufColors = {
    SP:'#1a6fb3', RJ:'#0f9d6e', MG:'#7c3aed', RS:'#d97706', CE:'#dc2626',
    BA:'#0891b2', PR:'#059669', GO:'#9333ea', PE:'#ea580c', SC:'#0284c7',
  };
  const getUfColor = (uf) => ufColors[uf] || '#64748b';

  return (
    <div style={{ padding: '2rem 2.5rem' }}>

      {/* ── Banner de erro de rede ───────────────────────── */}
      {networkError && (
        <div style={{
          display: 'flex', alignItems: 'center', gap: '0.75rem',
          background: '#fff5f5', border: '1.5px solid #feb2b2',
          borderRadius: '0.75rem', padding: '1rem 1.25rem', marginBottom: '1.5rem',
          color: '#c53030', fontWeight: 500
        }}>
          <AlertTriangle size={20} />
          {t('network_error')}
        </div>
      )}

      {/* ── Logo centralizada ────────────────────────────── */}
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
        <img src="/Clinica_Saude_logo.png" alt="Clínica Saúde"
          style={{ height: '120px', objectFit: 'contain' }} />
      </div>

      {/* ── Título + botão Novo Registro ─────────────────── */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '1.5rem', gap: '0.75rem' }}>
        <h1 className="page-title">{t('title_medicos')}</h1>
        <button className="btn btn-primary" onClick={() => handleOpenModal()}>
          <Plus size={18} />
          {t('button_new')}
        </button>
      </div>



      {/* ── Barra de pesquisa + contador de resultados ───── */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
        <div style={{ display: 'flex', gap: '0.75rem', width: '100%', maxWidth: '560px' }}>
          <div style={{ position: 'relative', flex: 1 }}>
            <Search size={16} style={{ position:'absolute', left:'0.85rem', top:'50%', transform:'translateY(-50%)', color:'#a0aec0', pointerEvents:'none' }} />
            <input
              type="text"
              placeholder={t('search_medicos')}
              className="form-control"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && e.target.blur()}
              style={{ paddingLeft: '2.4rem' }}
            />
          </div>
          <button className="btn btn-primary" onClick={() => {}} style={{ whiteSpace: 'nowrap' }}>
            {t('button_search')}
          </button>
        </div>

      </div>

      {/* ── Tabela ───────────────────────────────────────── */}
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>{t('table_id')}</th>
              <th>{t('table_nome')}</th>
              <th>{t('table_crm')}</th>
              <th>{t('table_uf')}</th>
              <th>{t('table_actions')}</th>
            </tr>
          </thead>
          <tbody>
            {filteredMedicos.map(medico => (
              <tr key={medico.id}>
                <td style={{ color: '#a0aec0', fontWeight: 600, fontSize: '0.82rem' }}>#{medico.id}</td>
                <td style={{ fontWeight: 500 }}>{medico.nome}</td>
                <td style={{ fontFamily: 'monospace', letterSpacing: '0.05em' }}>{medico.CRM}</td>
                <td>
                  {/* Badge colorida para UF */}
                  <span style={{
                    display: 'inline-block',
                    background: getUfColor(medico.UFCRM) + '18',
                    color: getUfColor(medico.UFCRM),
                    border: `1px solid ${getUfColor(medico.UFCRM)}40`,
                    borderRadius: '99px',
                    padding: '0.18rem 0.65rem',
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    letterSpacing: '0.5px'
                  }}>
                    {medico.UFCRM}
                  </span>
                </td>
                <td>
                  <div className="actions">
                    <button
                      className="icon-btn edit"
                      onClick={() => handleOpenModal(medico)}
                      title={t('button_edit')}
                      style={{ padding: '0.45rem 0.65rem', borderRadius: '0.45rem' }}
                    >
                      <Edit2 size={15} />
                      <span style={{ fontSize: '0.78rem', fontWeight: 600 }}>{t('button_edit')}</span>
                    </button>
                    <button
                      className="icon-btn delete"
                      onClick={() => handleDelete(medico.id)}
                      title={t('button_delete')}
                      style={{ padding: '0.45rem 0.65rem', borderRadius: '0.45rem' }}
                    >
                      <Trash2 size={15} />
                      <span style={{ fontSize: '0.78rem', fontWeight: 600 }}>{t('button_delete')}</span>
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {/* Estado vazio ilustrado */}
            {filteredMedicos.length === 0 && (
              <tr>
                <td colSpan="5">
                  <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
                    <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>🔍</div>
                    <div style={{ fontWeight: 600, color: '#4a5568', marginBottom: '0.35rem' }}>
                      {searchQuery ? 'Nenhum médico encontrado para esta busca' : t('no_records')}
                    </div>
                    {searchQuery && (
                      <div style={{ fontSize: '0.85rem', color: '#a0aec0' }}>
                        Tente buscar por outro nome, CRM ou UF
                      </div>
                    )}
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* ── Modal de criação/edição ───────────────────────── */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2 className="modal-title">{t('modal_title_medico')}</h2>
            {errorMsg && <div className="error-message"><AlertTriangle size={16} />{errorMsg}</div>}
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>{t('table_nome')}</label>
                <input required type="text" name="nome" value={formData.nome} onChange={handleChange} className="form-control" />
              </div>
              <div className="form-group">
                <label>{t('table_crm')}</label>
                <input required type="text" maxLength={6} name="CRM" value={formData.CRM} onChange={handleChange} className="form-control" />
              </div>
              <div className="form-group">
                <label>{t('table_uf')}</label>
                <select required name="UFCRM" value={formData.UFCRM} onChange={handleChange} className="form-control">
                  <option value="">Selecione a UF...</option>
                  {['AC','AL','AP','AM','BA','CE','DF','ES','GO','MA','MT','MS','MG','PA','PB','PR','PE','PI','RJ','RN','RS','RO','RR','SC','SP','SE','TO'].map(uf => (
                    <option key={uf} value={uf}>{uf}</option>
                  ))}
                </select>
              </div>
              <div className="modal-actions">
                <button type="button" className="btn btn-danger" onClick={handleCloseModal}>{t('button_cancel')}</button>
                <button type="submit" className="btn btn-success">{t('button_save')}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ── Modal de confirmação de exclusão ─────────────── */}
      {confirmDeleteId && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: '420px', textAlign: 'center' }}>
            <div style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'center' }}>
              <span style={{
                background: '#fff5f5', borderRadius: '50%',
                width: '4rem', height: '4rem', display: 'flex', alignItems: 'center', justifyContent: 'center',
                border: '2px solid #fed7d7'
              }}>
                <Trash2 size={26} color="#e53e3e" />
              </span>
            </div>
            <h2 className="modal-title" style={{ marginBottom: '0.5rem' }}>{t('confirm_delete_title')}</h2>
            <p style={{ color: '#718096', marginBottom: '2rem', lineHeight: 1.6 }}>{t('confirm_delete_msg')}</p>
            <div className="modal-actions" style={{ justifyContent: 'center', borderTop: 'none', paddingTop: '0' }}>
              <button className="btn btn-danger" onClick={() => setConfirmDeleteId(null)} style={{ background: '#fff', color: '#4a5568', border: '1.5px solid #e2e8f0' }}>{t('button_cancel')}</button>
              <button className="btn btn-danger" onClick={confirmDelete}>{t('confirm_delete_yes')}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Medicos;
