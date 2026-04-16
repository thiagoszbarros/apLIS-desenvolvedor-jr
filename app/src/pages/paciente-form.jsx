import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useNavigate, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'
import { createPaciente, getPaciente, updatePaciente } from '../services'
import { pacienteSchema } from '../schemas'

function resolveMessage(raw, t) {
  if (!raw) return ''
  const candidate = t(`validation.${raw}`, { defaultValue: '' })
  return candidate || raw
}

export default function PacienteForm({ mode = 'create' }) {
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
    resolver: zodResolver(pacienteSchema),
    defaultValues: { nome: '', dataNascimento: '', carteirinha: '', cpf: '' },
  })

  const { data: existing } = useQuery({
    queryKey: ['pacientes', id],
    queryFn: () => getPaciente(id),
    enabled: mode === 'edit' && Number.isFinite(id),
  })

  useEffect(() => {
    if (existing) {
      reset({
        nome: existing.nome ?? '',
        dataNascimento: existing.dataNascimento ?? '',
        carteirinha: existing.carteirinha ?? '',
        cpf: existing.cpf ?? '',
      })
    }
  }, [existing, reset])

  const mutation = useMutation({
    mutationFn: (data) => {
      const payload = { ...data, dataNascimento: data.dataNascimento || null }
      return mode === 'edit' ? updatePaciente(id, payload) : createPaciente(payload)
    },
    onSuccess: (res) => {
      if (res?.message) toast.success(res.message)
      queryClient.invalidateQueries({ queryKey: ['pacientes'] })
      if (id) queryClient.invalidateQueries({ queryKey: ['pacientes', id] })
      navigate('/pacientes')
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
        {mode === 'edit' ? t('pacientes.edit') : t('pacientes.new')}
      </h1>
      <form
        className="form"
        onSubmit={handleSubmit((data) => mutation.mutateAsync(data).catch(() => {}))}
        noValidate
      >
        <Field label={t('fields.nome')} error={resolveMessage(errors.nome?.message, t)}>
          <input id="nome" className="form-input" {...register('nome')} />
        </Field>
        <Field label={t('fields.cpf')} error={resolveMessage(errors.cpf?.message, t)}>
          <input id="cpf" className="form-input" maxLength={11} {...register('cpf')} />
        </Field>
        <Field label={t('fields.carteirinha')} error={resolveMessage(errors.carteirinha?.message, t)}>
          <input id="carteirinha" className="form-input" {...register('carteirinha')} />
        </Field>
        <Field label={t('fields.dataNascimento')} error={resolveMessage(errors.dataNascimento?.message, t)}>
          <input
            id="dataNascimento"
            type="date"
            className="form-input"
            {...register('dataNascimento')}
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
            onClick={() => navigate('/pacientes')}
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
