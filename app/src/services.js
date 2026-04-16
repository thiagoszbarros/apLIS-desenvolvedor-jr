import { apiPhp, apiNode } from './api'

function toMedicoWire(data) {
  return { nome: data.nome, CRM: data.crm, UFCRM: data.ufCrm }
}

function fromMedicoWire(row) {
  return {
    id: row.id,
    nome: row.nome,
    crm: row.CRM ?? row.crm ?? '',
    ufCrm: row.UFCRM ?? row.ufCrm ?? '',
  }
}

export async function listMedicos() {
  const res = await apiPhp.get('/medicos')
  const rows = Array.isArray(res.data) ? res.data : res.data?.data || []
  return rows.map(fromMedicoWire)
}

export async function getMedico(id) {
  const res = await apiPhp.get(`/medicos/${id}`)
  return fromMedicoWire(res.data?.data || res.data)
}

export async function createMedico(data) {
  const res = await apiPhp.post('/medicos', toMedicoWire(data))
  return { message: res.data?.message, data: fromMedicoWire(res.data?.data || res.data) }
}

export async function updateMedico(id, data) {
  const res = await apiPhp.put(`/medicos/${id}`, toMedicoWire(data))
  return { message: res.data?.message, data: fromMedicoWire(res.data?.data || res.data) }
}

export async function deleteMedico(id) {
  const res = await apiPhp.delete(`/medicos/${id}`)
  return { message: res.data?.message }
}

export async function listPacientes() {
  const res = await apiNode.get('/pacientes')
  return Array.isArray(res.data) ? res.data : res.data?.data || []
}

export async function getPaciente(id) {
  const res = await apiNode.get(`/pacientes/${id}`)
  return res.data?.data || res.data
}

export async function createPaciente(data) {
  const res = await apiNode.post('/pacientes', data)
  return { message: res.data?.message, data: res.data?.data || res.data }
}

export async function updatePaciente(id, data) {
  const res = await apiNode.put(`/pacientes/${id}`, data)
  return { message: res.data?.message, data: res.data?.data || res.data }
}

export async function deletePaciente(id) {
  const res = await apiNode.delete(`/pacientes/${id}`)
  return { message: res.data?.message }
}
