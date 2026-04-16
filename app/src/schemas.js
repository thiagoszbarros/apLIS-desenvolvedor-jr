import { z } from 'zod'

export const medicoSchema = z.object({
  nome: z.string().trim().min(1, 'required').max(120, 'maxLength'),
  crm: z.string().trim().regex(/^\d{4,20}$/, 'format'),
  ufCrm: z
    .string()
    .trim()
    .regex(/^[A-Za-z]{2}$/, 'format')
    .transform((v) => v.toUpperCase()),
})

export const pacienteSchema = z.object({
  nome: z.string().trim().min(1, 'required').max(120, 'maxLength'),
  dataNascimento: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'format')
    .optional()
    .or(z.literal('').transform(() => undefined)),
  carteirinha: z.string().trim().min(1, 'required').max(30, 'maxLength'),
  cpf: z.string().trim().regex(/^\d{11}$/, 'format'),
})
