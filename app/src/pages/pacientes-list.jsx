import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'
import { deletePaciente, listPacientes } from '../services'
import { formatCpf } from '../utils'

export default function PacientesList() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [confirming, setConfirming] = useState(null)

  const { data, isLoading, isError } = useQuery({ queryKey: ['pacientes'], queryFn: listPacientes })

  const remove = useMutation({
    mutationFn: (id) => deletePaciente(id),
    onSuccess: (res) => {
      if (res?.message) toast.success(res.message)
      queryClient.invalidateQueries({ queryKey: ['pacientes'] })
      setConfirming(null)
    },
  })

  if (isLoading) return <p>{t('loading')}</p>
  if (isError) return <p role="alert" className="error-banner">{t('errors.loadFailed')}</p>

  const rows = data ?? []

  return (
    <section>
      <header className="page-header">
        <h1 className="page-title">{t('pacientes.title')}</h1>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => navigate('/pacientes/novo')}
        >
          {t('pacientes.new')}
        </button>
      </header>

      {rows.length === 0 ? (
        <p className="empty-state">{t('pacientes.emptyList')}</p>
      ) : (
        <div className="table-wrap">
        <table className="data-table" aria-label={t('pacientes.title')}>
          <caption>{t('pacientes.title')}</caption>
          <thead>
            <tr>
              <th>{t('fields.nome')}</th>
              <th>{t('fields.cpf')}</th>
              <th>{t('fields.carteirinha')}</th>
              <th>{t('fields.dataNascimento')}</th>
              <th aria-hidden="true" />
            </tr>
          </thead>
          <tbody>
            {rows.map((p) => (
              <tr key={p.id}>
                <td data-label={t('fields.nome')}>{p.nome}</td>
                <td data-label={t('fields.cpf')}>{formatCpf(p.cpf)}</td>
                <td data-label={t('fields.carteirinha')}>{p.carteirinha}</td>
                <td data-label={t('fields.dataNascimento')}>{p.dataNascimento ?? ''}</td>
                <td className="actions">
                  <Link to={`/pacientes/${p.id}/editar`} className="btn-link">
                    {t('actions.edit')}
                  </Link>
                  <button
                    type="button"
                    className="btn-link btn-link-danger"
                    onClick={() => setConfirming(p)}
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
          aria-labelledby="delete-paciente-title"
          className="dialog-backdrop"
          onClick={() => setConfirming(null)}
        >
          <div className="dialog" onClick={(e) => e.stopPropagation()}>
            <h2 id="delete-paciente-title" className="dialog-title">
              {t('pacientes.deleteTitle')}
            </h2>
            <p className="dialog-message">{t('pacientes.deleteConfirm')}</p>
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
