import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useNavigate, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'
import { createMedico, getMedico, updateMedico } from '../services'
import { medicoSchema } from '../schemas'

function resolveMessage(raw, t) {
  if (!raw) return ''
  const candidate = t(`validation.${raw}`, { defaultValue: '' })
  return candidate || raw
}

export default function MedicoForm({ mode = 'create' }) {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const params = useParams()
  const id = mode === 'edit' ? Number(params.id) : null

  const {
    register,
    handleSubmit,
    setError,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(medicoSchema),
    defaultValues: { nome: '', crm: '', ufCrm: '' },
  })

  const { data: existing } = useQuery({
    queryKey: ['medicos', id],
    queryFn: () => getMedico(id),
    enabled: mode === 'edit' && Number.isFinite(id),
  })

  useEffect(() => {
    if (existing) reset({ nome: existing.nome, crm: existing.crm, ufCrm: existing.ufCrm })
  }, [existing, reset])

  const mutation = useMutation({
    mutationFn: (data) => (mode === 'edit' ? updateMedico(id, data) : createMedico(data)),
    onSuccess: (res) => {
      if (res?.message) toast.success(res.message)
      queryClient.invalidateQueries({ queryKey: ['medicos'] })
      if (id) queryClient.invalidateQueries({ queryKey: ['medicos', id] })
      navigate('/medicos')
    },
    onError: (err) => {
      toast.error(err.message || t('errors.unexpected'))
      if (Array.isArray(err.fieldErrors)) {
        for (const { field, message } of err.fieldErrors) {
          setError(field, { type: 'server', message })
        }
      }
    },
  })

  return (
    <section>
      <h1 className="page-title" style={{ marginBottom: '1rem' }}>
        {mode === 'edit' ? t('medicos.edit') : t('medicos.new')}
      </h1>
      <form
        className="form"
        onSubmit={handleSubmit((data) => mutation.mutateAsync(data).catch(() => {}))}
        noValidate
      >
        <Field label={t('fields.nome')} error={resolveMessage(errors.nome?.message, t)}>
          <input id="nome" className="form-input" {...register('nome')} />
        </Field>
        <Field label={t('fields.crm')} error={resolveMessage(errors.crm?.message, t)}>
          <input id="crm" className="form-input" {...register('crm')} />
        </Field>
        <Field label={t('fields.ufCrm')} error={resolveMessage(errors.ufCrm?.message, t)}>
          <input
            id="ufCrm"
            className="form-input uppercase-input"
            maxLength={2}
            {...register('ufCrm')}
          />
        </Field>
        <div className="form-actions">
          <button
            type="submit"
            className="btn btn-primary"
            disabled={isSubmitting || mutation.isPending}
          >
            {t('actions.save')}
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => navigate('/medicos')}
          >
            {t('actions.cancel')}
          </button>
        </div>
      </form>
    </section>
  )
}

function Field({ label, error, children }) {
  const child = children
  const id = child.props.id
  return (
    <div className="form-field">
      <label htmlFor={id} className="form-label">
        {label}
      </label>
      {child}
      {error && (
        <span role="alert" className="form-error">
          {error}
        </span>
      )}
    </div>
  )
}
