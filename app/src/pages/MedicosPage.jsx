import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'react-toastify';
import { phpApi } from '../services/api';
import { validateMedico, getBackendErrors } from '../utils/validations';
import './CrudPage.css';

export default function MedicosPage() {
  const { t } = useTranslation();
  const [medicos, setMedicos] = useState([]);
  const [form, setForm] = useState({ nome: '', CRM: '', UFCRM: '' });
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const fetchMedicos = async () => {
    try {
      const res = await phpApi.get('/medicos');
      setMedicos(res.data);
    } catch (err) {
      toast.error(t('common.errorSave'));
    }
  };

  useEffect(() => { fetchMedicos(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});

    // Validação frontend
    const frontErrors = validateMedico(form);
    if (Object.keys(frontErrors).length > 0) {
      setErrors(frontErrors);
      Object.values(frontErrors).forEach(msg => toast.error(msg));
      return;
    }

    try {
      setLoading(true);
      if (editing) {
        await phpApi.put(`/medicos/${editing}`, form);
        toast.success(t('medicos.updated'));
      } else {
        await phpApi.post('/medicos', form);
        toast.success(t('medicos.created'));
      }
      setForm({ nome: '', CRM: '', UFCRM: '' });
      setEditing(null);
      await fetchMedicos();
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
      await phpApi.delete(`/medicos/${id}`);
      toast.success(t('medicos.deleted'));
      await fetchMedicos();
    } catch (err) {
      const backendErrors = getBackendErrors(err);
      toast.error(backendErrors.server || t('common.errorDelete'));
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (m) => {
    setForm({ nome: m.nome, CRM: m.CRM, UFCRM: m.UFCRM });
    setEditing(m.id);
    setErrors({});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="crud-page">
      <div className="crud-header">
        <h2 className="crud-title">🩺 {t('medicos.title')}</h2>
        <p className="crud-subtitle">{t('medicos.subtitle')}</p>
      </div>

      <form onSubmit={handleSubmit} className="crud-form">
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="med-nome">{t('medicos.nome')}</label>

            <input
              id="med-nome"
              placeholder="Ex: Dr. João Silva"
              value={form.nome}
              onChange={e =>
                setForm({
                  ...form,
                  nome: e.target.value.replace(/[^A-Za-zÀ-ÿ\s]/g, '')
                })
              }
              className={errors.nome ? 'input-error' : ''}
              required
              disabled={loading}
            />

            {errors.nome && (
              <span className="error-text">{errors.nome}</span>
            )}
          </div>
          <div className="form-group">
            <label htmlFor="med-crm">{t('medicos.crm')}</label>
            <input
              id="med-crm"
              placeholder="Ex: 123456"
              value={form.CRM}
              onChange={e => setForm({ ...form, CRM: e.target.value.replace(/\D/g, '') })}
              className={errors.CRM ? 'input-error' : ''}
              required
              disabled={loading}
            />
            {errors.CRM && <span className="error-text">{errors.CRM}</span>}
          </div>
          <div className="form-group form-group-sm">
            <label htmlFor="med-ufcrm">{t('medicos.ufcrm')}</label>
            <select
              id="med-ufcrm"
              value={form.UFCRM}
              onChange={(e) =>
                setForm({ ...form, UFCRM: e.target.value })
              }
              className={errors.UFCRM ? 'input-error' : ''}
              required
              disabled={loading}
            >
              <option value="">Selecione</option>
              {[
                'AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA',
                'MT', 'MS', 'MG', 'PA', 'PB', 'PR', 'PE', 'PI', 'RJ', 'RN',
                'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO'
              ].map((uf) => (
                <option key={uf} value={uf}>
                  {uf}
                </option>
              ))}
            </select>

            {errors.UFCRM && (
              <span className="error-text">{errors.UFCRM}</span>
            )}
          </div>
        </div>
        <div className="form-actions">
          {editing && (
            <button type="button" className="btn btn-secondary" onClick={() => { setForm({ nome: '', CRM: '', UFCRM: '' }); setErrors({}); setEditing(null); }} disabled={loading}>
              {t('common.cancel')}
            </button>
          )}
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? `⏳ ${t('common.saving')}` : (editing ? t('common.update') : t('common.create'))}
          </button>
        </div>
      </form>

      <div className="crud-list">
        <h3 className="list-title">{t('medicos.listTitle', { count: medicos.length })}</h3>

        {medicos.length === 0 ? (
          <div className="empty-state">
            <div style={{ fontSize: '2.5rem', marginBottom: '10px', opacity: 0.6 }}>👨‍⚕️</div>
            <p>{t('medicos.emptyStateText')}</p>
            <p style={{ fontSize: '13px', opacity: 0.7, marginTop: '5px' }}>{t('medicos.emptyStateHelper')}</p>
          </div>
        ) : (
          medicos.map(m => (
            <div key={m.id} className="crud-item">
              <div className="item-info">
                <div className="item-info-header">
                  <div className="item-avatar">
                    {m.nome.charAt(0).toUpperCase()}
                  </div>
                  <span className="item-name">{m.nome}</span>
                </div>
                <div className="item-info-badges">
                  <span className="item-badge">CRM {m.CRM}/{m.UFCRM}</span>
                </div>
              </div>
              <div className="item-actions">
                <button className="btn-icon btn-edit" onClick={() => handleEdit(m)} title={t('common.edit')}>✏️</button>
                <button className="btn-icon btn-delete" onClick={() => handleDelete(m.id)} title={t('common.delete')} disabled={loading}>🗑️</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
