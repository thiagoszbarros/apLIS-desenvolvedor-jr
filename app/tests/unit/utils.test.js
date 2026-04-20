import { describe, it, expect } from 'vitest'
import { formatCpf, validateCrm } from '../../src/utils'

describe('formatCpf', () => {
  it('formata 11 dígitos como 000.000.000-00', () => {
    expect(formatCpf('12345678909')).toBe('123.456.789-09')
  })

  it('devolve entrada curta sem máscara', () => {
    expect(formatCpf('123')).toBe('123')
  })

  it('devolve string vazia inalterada', () => {
    expect(formatCpf('')).toBe('')
  })

  it('remove caracteres não numéricos antes de mascarar', () => {
    expect(formatCpf('123.456.789-09')).toBe('123.456.789-09')
  })
})

describe('validateCrm', () => {
  it('aceita CRM com 4-20 dígitos e UF com 2 letras maiúsculas', () => {
    expect(validateCrm({ crm: '12345', ufCrm: 'CE' })).toBe(true)
  })

  it('rejeita CRM não numérico', () => {
    expect(validateCrm({ crm: 'abc', ufCrm: 'CE' })).toBe(false)
  })

  it('rejeita UF com menos de 2 letras', () => {
    expect(validateCrm({ crm: '12345', ufCrm: 'C' })).toBe(false)
  })

  it('rejeita UF em minúscula', () => {
    expect(validateCrm({ crm: '12345', ufCrm: 'ce' })).toBe(false)
  })

  it('rejeita quando entrada é nula ou undefined', () => {
    expect(validateCrm(null)).toBe(false)
    expect(validateCrm(undefined)).toBe(false)
    expect(validateCrm({})).toBe(false)
  })
})
