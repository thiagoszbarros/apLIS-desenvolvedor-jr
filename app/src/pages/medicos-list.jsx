import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'
import { deleteMedico, listMedicos } from '../services'

export default function MedicosList() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [confirming, setConfirming] = useState(null)

  const { data, isLoading, isError } = useQuery({ queryKey: ['medicos'], queryFn: listMedicos })

  const remove = useMutation({
    mutationFn: (id) => deleteMedico(id),
    onSuccess: (res) => {
      if (res?.message) toast.success(res.message)
      queryClient.invalidateQueries({ queryKey: ['medicos'] })
      setConfirming(null)
    },
  })

  if (isLoading) return <p>{t('loading')}</p>
  if (isError) return <p role="alert" className="error-banner">{t('errors.loadFailed')}</p>

  const rows = data ?? []

  return (
    <section>
      <header className="page-header">
        <h1 className="page-title">{t('medicos.title')}</h1>
        <button type="button" className="btn btn-primary" onClick={() => navigate('/medicos/novo')}>
          {t('medicos.new')}
        </button>
      </header>

      {rows.length === 0 ? (
        <p className="empty-state">{t('medicos.emptyList')}</p>
      ) : (
        <div className="table-wrap">
        <table className="data-table" aria-label={t('medicos.title')}>
          <caption>{t('medicos.title')}</caption>
          <thead>
            <tr>
              <th>{t('fields.nome')}</th>
              <th>{t('fields.crm')}</th>
              <th>{t('fields.ufCrm')}</th>
              <th aria-hidden="true" />
            </tr>
          </thead>
          <tbody>
            {rows.map((m) => (
              <tr key={m.id}>
                <td data-label={t('fields.nome')}>{m.nome}</td>
                <td data-label={t('fields.crm')}>{m.crm}</td>
                <td data-label={t('fields.ufCrm')}>{m.ufCrm}</td>
                <td className="actions">
                  <Link to={`/medicos/${m.id}/editar`} className="btn-link">
                    {t('actions.edit')}
                  </Link>
                  <button
                    type="button"
                    className="btn-link btn-link-danger"
                    onClick={() => setConfirming(m)}
                  >
                    {t('actions.delete')}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      )}

      {confirming && (
        <div
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="delete-medico-title"
          className="dialog-backdrop"
          onClick={() => setConfirming(null)}
        >
          <div className="dialog" onClick={(e) => e.stopPropagation()}>
            <h2 id="delete-medico-title" className="dialog-title">
              {t('medicos.deleteTitle')}
            </h2>
            <p className="dialog-message">{t('medicos.deleteConfirm')}</p>
            <div className="dialog-actions">
              <button type="button" className="btn btn-secondary" onClick={() => setConfirming(null)}>
                {t('actions.cancel')}
              </button>
              <button
                type="button"
                className="btn btn-danger"
                disabled={remove.isPending}
                onClick={() => remove.mutate(confirming.id)}
              >
                {t('actions.confirm')}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
