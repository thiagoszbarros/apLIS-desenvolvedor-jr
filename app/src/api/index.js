import axios from 'axios'

const nodeApi = axios.create({
  baseURL: 'http://localhost:3000/api/v1',
  headers: { 'Content-Type': 'application/json' },
})

const phpApi = axios.create({
  baseURL: '/api/v1',
  headers: { 'Content-Type': 'application/json' },
})

function extractError(err) {
  const message = err.response?.data?.error || err.message
  throw new Error(message)
}

nodeApi.interceptors.response.use((r) => r, extractError)
phpApi.interceptors.response.use((r) => r, extractError)

export function setApiLocale(locale) {
  nodeApi.defaults.headers.common['Accept-Language'] = locale
  phpApi.defaults.headers.common['Accept-Language'] = locale
}

// Pacientes — backend Node.js (porta 3000)
export const pacientesApi = {
  list: () => nodeApi.get('/pacientes').then((r) => r.data),
  get: (id) => nodeApi.get(`/pacientes/${id}`).then((r) => r.data),
  create: (data) => nodeApi.post('/pacientes', data).then((r) => r.data),
  update: (id, data) => nodeApi.put(`/pacientes/${id}`, data).then((r) => r.data),
  remove: (id) => nodeApi.delete(`/pacientes/${id}`).then((r) => r.data),
}

// Médicos — backend PHP (porta 8000)
export const medicosApi = {
  list: () => phpApi.get('/medicos').then((r) => r.data),
  get: (id) => phpApi.get(`/medicos/${id}`).then((r) => r.data),
  create: (data) => phpApi.post('/medicos', data).then((r) => r.data),
  update: (id, data) => phpApi.put(`/medicos/${id}`, data).then((r) => r.data),
  remove: (id) => phpApi.delete(`/medicos/${id}`).then((r) => r.data),
}
