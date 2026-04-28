import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { apiNode } from '../services/api';
import { Plus, Edit2, Trash2, AlertTriangle, Users, CalendarDays, Search } from 'lucide-react';
import DatePicker, { registerLocale } from 'react-datepicker';
import { ptBR, enUS } from 'date-fns/locale';
import 'react-datepicker/dist/react-datepicker.css';

registerLocale('pt', ptBR);
registerLocale('en', enUS);

/**
 * Converte data de YYYY-MM-DD para DD/MM/YYYY para exibição na tabela.
 */
const formatToDDMMYYYY = (dateStr) => {
  if (!dateStr) return '';
  const parts = dateStr.split('-');
  if (parts.length !== 3) return dateStr;
  const [y, m, d] = parts;
  return `${d}/${m}/${y}`;
};

/**
 * Componente de visualização e gestão de Pacientes.
 * Consome a API desenvolvida em Node.js.
 */
const Pacientes = () => {
  const { t, i18n } = useTranslation();
  const [pacientes, setPacientes] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [networkError, setNetworkError] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  const [formData, setFormData] = useState({ nome: '', dataNascimento: '', carteirinha: '', cpf: '' });

  const loadPacientes = async () => {
    try {
      const data = await apiNode('/pacientes');
      setPacientes(data);
      setNetworkError(false);
    } catch (e) {
      console.error(e);
      setNetworkError(true);
    }
  };

  useEffect(() => { loadPacientes(); }, []);

  const handleOpenModal = (paciente = null) => {
    if (paciente) {
      setEditingId(paciente.id);
      setFormData({ nome: paciente.nome, dataNascimento: paciente.dataNascimento, carteirinha: paciente.carteirinha, cpf: paciente.cpf });
    } else {
      setEditingId(null);
      setFormData({ nome: '', dataNascimento: '', carteirinha: '', cpf: '' });
    }
    setErrorMsg('');
    setIsModalOpen(true);
  };

  const handleCloseModal = () => setIsModalOpen(false);
  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleDateChange = (date) => {
    if (date) {
      const yyyy = date.getFullYear();
      const mm = String(date.getMonth() + 1).padStart(2, '0');
      const dd = String(date.getDate()).padStart(2, '0');
      setFormData({ ...formData, dataNascimento: `${yyyy}-${mm}-${dd}` });
    } else {
      setFormData({ ...formData, dataNascimento: '' });
    }
  };

  const getSelectedDate = (dateStr) => {
    if (!dateStr) return null;
    const parts = dateStr.split('-');
    if (parts.length !== 3) return null;
    return new Date(parts[0], parts[1] - 1, parts[2]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    if (!formData.nome || formData.nome.trim().length < 3) { setErrorMsg(t('error_nome_min')); return; }
    if (!formData.dataNascimento) { setErrorMsg(t('error_date_required')); return; }
    else {
      const parts = formData.dataNascimento.split('-');
      if (parts.length !== 3) { setErrorMsg(t('error_date_invalid')); return; }
      const birthDate = new Date(parts[0], parts[1] - 1, parts[2]);
      const now = new Date();
      if (isNaN(birthDate.getTime()) || birthDate > now || birthDate.getFullYear() < 1900) {
        setErrorMsg(t('error_date_invalid')); return;
      }
    }
    if (!formData.carteirinha || !/^\d+$/.test(formData.carteirinha)) { setErrorMsg(t('error_carteirinha_numbers')); return; }
    if (!formData.cpf || !/^\d{11}$/.test(formData.cpf)) { setErrorMsg(t('error_cpf_digits')); return; }

    try {
      if (editingId) {
        await apiNode(`/pacientes/${editingId}`, { method: 'PUT', body: JSON.stringify(formData) });
      } else {
        await apiNode('/pacientes', { method: 'POST', body: JSON.stringify(formData) });
      }
      loadPacientes();
      handleCloseModal();
    } catch (e) {
      setErrorMsg(e.message || t('invalid_data'));
    }
  };

  const handleDelete = (id) => setConfirmDeleteId(id);

  const confirmDelete = async () => {
    try {
      await apiNode(`/pacientes/${confirmDeleteId}`, { method: 'DELETE' });
      loadPacientes();
    } catch (e) {
      console.error(e);
      setNetworkError(true);
    } finally {
      setConfirmDeleteId(null);
    }
  };

  const filteredPacientes = pacientes.filter(p => {
    const query = searchQuery.toLowerCase();
    const formattedDate = formatToDDMMYYYY(p.dataNascimento);
    return String(p.id).includes(query) ||
           p.nome.toLowerCase().includes(query) ||
           formattedDate.includes(query) ||
           p.carteirinha.includes(query) ||
           p.cpf.includes(query);
  });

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
        <h1 className="page-title">{t('title_pacientes')}</h1>
        <button className="btn btn-primary" onClick={() => handleOpenModal()}>
          <Plus size={18} />
          {t('button_new')}
        </button>
      </div>



      {/* ── Barra de pesquisa + contador de resultados ───── */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
        <div style={{ display: 'flex', gap: '0.75rem', width: '100%', maxWidth: '560px' }}>
          <div style={{ position: 'relative', flex: 1 }}>
            <Search size={16} style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)', color: '#a0aec0', pointerEvents: 'none' }} />
            <input
              type="text"
              placeholder={t('search_pacientes')}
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
              <th>{t('table_dataNasc')}</th>
              <th>{t('table_carteirinha')}</th>
              <th>{t('table_cpf')}</th>
              <th>{t('table_actions')}</th>
            </tr>
          </thead>
          <tbody>
            {filteredPacientes.map(paciente => (
              <tr key={paciente.id}>
                <td style={{ color: '#a0aec0', fontWeight: 600, fontSize: '0.82rem' }}>#{paciente.id}</td>
                <td style={{ fontWeight: 500 }}>{paciente.nome}</td>
                <td>{formatToDDMMYYYY(paciente.dataNascimento)}</td>
                <td>
                  <span style={{
                    display: 'inline-block',
                    background: '#e8f3fd', color: '#1a6fb3',
                    border: '1px solid #bee3f8', borderRadius: '99px',
                    padding: '0.18rem 0.65rem', fontSize: '0.78rem', fontWeight: 700
                  }}>
                    {paciente.carteirinha}
                  </span>
                </td>
                <td style={{ fontFamily: 'monospace', fontSize: '0.875rem', letterSpacing: '0.03em' }}>{paciente.cpf}</td>
                <td>
                  <div className="actions">
                    <button
                      className="icon-btn edit"
                      onClick={() => handleOpenModal(paciente)}
                      title={t('button_edit')}
                      style={{ padding: '0.45rem 0.65rem', borderRadius: '0.45rem' }}
                    >
                      <Edit2 size={15} />
                      <span style={{ fontSize: '0.78rem', fontWeight: 600 }}>{t('button_edit')}</span>
                    </button>
                    <button
                      className="icon-btn delete"
                      onClick={() => handleDelete(paciente.id)}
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
            {filteredPacientes.length === 0 && (
              <tr>
                <td colSpan="6">
                  <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
                    <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>🔍</div>
                    <div style={{ fontWeight: 600, color: '#4a5568', marginBottom: '0.35rem' }}>
                      {searchQuery ? 'Nenhum paciente encontrado para esta busca' : t('no_records')}
                    </div>
                    {searchQuery && (
                      <div style={{ fontSize: '0.85rem', color: '#a0aec0' }}>
                        Tente buscar por outro nome, data, carteirinha ou CPF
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
            <h2 className="modal-title">{t('modal_title_paciente')}</h2>
            {errorMsg && <div className="error-message"><AlertTriangle size={16} />{errorMsg}</div>}
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>{t('table_nome')}</label>
                <input required type="text" name="nome" value={formData.nome} onChange={handleChange} className="form-control" />
              </div>
              <div className="form-group">
                <label>{t('table_dataNasc')}</label>
                <div style={{ width: '100%' }}>
                  <DatePicker
                    selected={getSelectedDate(formData.dataNascimento)}
                    onChange={handleDateChange}
                    dateFormat="dd/MM/yyyy"
                    locale={i18n.language === 'en' ? 'en' : 'pt'}
                    className="form-control"
                    placeholderText="Ex: 14/02/2001"
                    showYearDropdown
                    scrollableYearDropdown
                    yearDropdownItemNumber={100}
                    wrapperClassName="date-picker-wrapper"
                  />
                </div>
              </div>
              <div className="form-group">
                <label>{t('table_carteirinha')}</label>
                <input required type="text" name="carteirinha" value={formData.carteirinha} onChange={handleChange} className="form-control" />
              </div>
              <div className="form-group">
                <label>{t('table_cpf')}</label>
                <input required type="text" name="cpf" value={formData.cpf} onChange={handleChange} className="form-control" />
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

export default Pacientes;
