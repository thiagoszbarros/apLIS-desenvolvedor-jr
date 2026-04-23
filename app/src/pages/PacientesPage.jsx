import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'react-toastify';
import { nodeApi } from '../services/api';
import { validatePaciente, getBackendErrors } from '../utils/validations';
import './CrudPage.css';

export default function PacientesPage() {
  const { t } = useTranslation();
  const [pacientes, setPacientes] = useState([]);
  const [form, setForm] = useState({ nome: '', dataNascimento: '', carteirinha: '', cpf: '' });
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const fetchPacientes = async () => {
    try {
      const res = await nodeApi.get('/pacientes');
      setPacientes(res.data);
    } catch (err) {
      toast.error(t('common.errorSave'));
    }
  };

  useEffect(() => { fetchPacientes(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});

    // Validação frontend
    const frontErrors = validatePaciente(form);
    if (Object.keys(frontErrors).length > 0) {
      setErrors(frontErrors);
      Object.values(frontErrors).forEach(msg => toast.error(msg));
      return;
    }

    try {
      setLoading(true);
      if (editing) {
        await nodeApi.put(`/pacientes/${editing}`, form);
        toast.success(t('pacientes.updated'));
      } else {
        await nodeApi.post('/pacientes', form);
        toast.success(t('pacientes.created'));
      }
      setForm({ nome: '', dataNascimento: '', carteirinha: '', cpf: '' });
      setEditing(null);
      await fetchPacientes();
    } catch (err) {
      const backendErrors = getBackendErrors(err);
      if (backendErrors.server) {
        toast.error(backendErrors.server);
      } else {
        setErrors(backendErrors);
        Object.values(backendErrors).forEach(msg => toast.error(msg));
      }
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm(t('common.confirmDelete'))) return;
    try {
      setLoading(true);
      await nodeApi.delete(`/pacientes/${id}`);
      toast.success(t('pacientes.deleted'));
      await fetchPacientes();
    } catch (err) {
      const backendErrors = getBackendErrors(err);
      toast.error(backendErrors.server || t('common.errorDelete'));
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (p) => {
    setForm({ nome: p.nome, dataNascimento: p.dataNascimento, carteirinha: p.carteirinha, cpf: p.cpf });
    setEditing(p.id);
    setErrors({});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCpfChange = (e) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 11) value = value.slice(0, 11);

    if (value.length > 9) {
      value = value.replace(/(\d{3})(\d{3})(\d{3})(\d{1,2})/, '$1.$2.$3-$4');
    } else if (value.length > 6) {
      value = value.replace(/(\d{3})(\d{3})(\d{1,3})/, '$1.$2.$3');
    } else if (value.length > 3) {
      value = value.replace(/(\d{3})(\d{1,3})/, '$1.$2');
    }

    setForm({ ...form, cpf: value });
  };

  return (
    <div className="crud-page">
      <div className="crud-header">
        <h2 className="crud-title">👤 {t('pacientes.title')}</h2>
        <p className="crud-subtitle">{t('pacientes.subtitle')}</p>
      </div>

      <form onSubmit={handleSubmit} className="crud-form">
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="pac-nome">{t('pacientes.nome')}</label>
            <input
              id="pac-nome"
              placeholder="Ex: Maria da Silva"
              value={form.nome}
              onChange={e => setForm({ ...form, nome: e.target.value.replace(/[^A-Za-zÀ-ÿ\s]/g, '') })}
              className={errors.nome ? 'input-error' : ''}
              required
              disabled={loading}
            />
            {errors.nome && <span className="error-text">{errors.nome}</span>}
          </div>
          <div className="form-group">
            <label htmlFor="pac-nasc">{t('pacientes.dataNascimento')}</label>
            <input
              id="pac-nasc"
              type="date"
              value={form.dataNascimento}
              onChange={e => setForm({ ...form, dataNascimento: e.target.value })}
              className={errors.dataNascimento ? 'input-error' : ''}
              disabled={loading}
            />
            {errors.dataNascimento && <span className="error-text">{errors.dataNascimento}</span>}
          </div>
          <div className="form-group">
            <label htmlFor="pac-cart">{t('pacientes.carteirinha')}</label>
            <input
              id="pac-cart"
              placeholder="Ex: 00 1234 5678 9012"
              value={form.carteirinha}
              onChange={e => setForm({ ...form, carteirinha: e.target.value })}
              className={errors.carteirinha ? 'input-error' : ''}
              disabled={loading}
            />
            {errors.carteirinha && <span className="error-text">{errors.carteirinha}</span>}
          </div>
          <div className="form-group">
            <label htmlFor="pac-cpf">{t('pacientes.cpf')}</label>
            <input
              id="pac-cpf"
              placeholder="Ex: 123.456.789-00"
              value={form.cpf}
              onChange={handleCpfChange}
              className={errors.cpf ? 'input-error' : ''}
              maxLength={14}
              required
              disabled={loading}
            />
            {errors.cpf && <span className="error-text">{errors.cpf}</span>}
          </div>
        </div>
        <div className="form-actions">
          {editing && (
            <button type="button" className="btn btn-secondary" onClick={() => { setForm({ nome: '', dataNascimento: '', carteirinha: '', cpf: '' }); setErrors({}); setEditing(null); }} disabled={loading}>
              {t('common.cancel')}
            </button>
          )}
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? `⏳ ${t('common.saving')}` : (editing ? t('common.update') : t('common.create'))}
          </button>
        </div>
      </form>

      <div className="crud-list">
        <h3 className="list-title">{t('pacientes.listTitle', { count: pacientes.length })}</h3>
        {pacientes.length === 0 ? (
          <div className="empty-state">
            <div style={{ fontSize: '2.5rem', marginBottom: '10px', opacity: 0.6 }}>👥</div>
            <p>{t('pacientes.emptyStateText')}</p>
            <p style={{ fontSize: '13px', opacity: 0.7, marginTop: '5px' }}>{t('pacientes.emptyStateHelper')}</p>
          </div>
        ) : (
          pacientes.map(p => (
            <div key={p.id} className="crud-item">
              <div className="item-info">
                <div className="item-info-header">
                  <div className="item-avatar">
                    {p.nome.charAt(0).toUpperCase()}
                  </div>
                  <span className="item-name">{p.nome}</span>
                </div>
                <div className="item-info-badges">
                  <span className="item-badge">CPF {p.cpf}</span>
                  {p.carteirinha && <span className="item-badge">Cart. {p.carteirinha}</span>}
                  {p.dataNascimento && <span className="item-badge">Nasc. {formatDate(p.dataNascimento)}</span>}
                </div>
              </div>
              <div className="item-actions">
                <button className="btn-icon btn-edit" onClick={() => handleEdit(p)} title={t('common.edit')}>✏️</button>
                <button className="btn-icon btn-delete" onClick={() => handleDelete(p.id)} title={t('common.delete')} disabled={loading}>🗑️</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function formatDate(dateStr) {
  if (!dateStr) return '';
  const [y, m, d] = dateStr.split('-');
  return `${d}/${m}/${y}`;
}
