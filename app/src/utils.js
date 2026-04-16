export function formatCpf(value) {
  if (typeof value !== 'string') return ''
  const digits = value.replace(/\D/g, '')
  if (digits.length !== 11) return value
  return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9, 11)}`
}

export function validateCrm(input) {
  if (!input || typeof input !== 'object') return false
  const { crm, ufCrm } = input
  if (typeof crm !== 'string' || typeof ufCrm !== 'string') return false
  if (!/^\d{4,20}$/.test(crm)) return false
  if (!/^[A-Z]{2}$/.test(ufCrm)) return false
  return true
}
