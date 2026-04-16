import axios from 'axios'
import i18n from './i18n'

const PHP_BASE = (import.meta.env.VITE_PHP_API_URL || 'http://localhost:8080') + '/api/v1'
const NODE_BASE = (import.meta.env.VITE_NODE_API_URL || 'http://localhost:3000') + '/api/v1'

export const apiPhp = axios.create({ baseURL: PHP_BASE })
export const apiNode = axios.create({ baseURL: NODE_BASE })

function attachLanguage(config) {
  config.headers = config.headers || {}
  config.headers['Accept-Language'] = i18n.language || 'pt-BR'
  return config
}

function mapMedicoField(field) {
  if (field === 'CRM') return 'crm'
  if (field === 'UFCRM') return 'ufCrm'
  return field
}

function normalizeError(error) {
  const envelope = error.response?.data?.error
  if (envelope) {
    const message = envelope.message || 'errors.unexpected'
    const code = envelope.code || 'UNKNOWN'
    const fieldErrors = Array.isArray(envelope.details)
      ? envelope.details.map((d) => ({ field: mapMedicoField(d.field), message: d.message }))
      : []
    const normalized = new Error(message)
    normalized.code = code
    normalized.fieldErrors = fieldErrors
    normalized.status = error.response?.status
    return Promise.reject(normalized)
  }
  return Promise.reject(error)
}

apiPhp.interceptors.request.use(attachLanguage)
apiPhp.interceptors.response.use((r) => r, normalizeError)
apiNode.interceptors.request.use(attachLanguage)
apiNode.interceptors.response.use((r) => r, normalizeError)
