# Fase 4 — Frontend React (SPA) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Construir a SPA do apLIS em React 19 + Vite 8 (JavaScript puro, CSS puro) com CRUD completo de médicos (API PHP) e pacientes (API Node), sidebar persistente, toggle i18n PT/EN sincronizado com as APIs, e testes unitários/componente cobrindo os 3 casos mínimos da spec.

**Architecture:** SPA client-side com TanStack Query para estado de servidor, react-hook-form + Zod para forms, react-router-dom para rotas, react-i18next para idioma, axios para HTTP com interceptor que injeta `Accept-Language` e normaliza erros do envelope `{ error: { code, message, details } }`. Estilização em CSS puro via `src/index.css` (reset + classes globais do design system). A camada `services.js` traduz `crm`/`ufCrm` ↔ `CRM`/`UFCRM` para isolar o frontend da convenção maiúscula do backend PHP.

**Tech Stack:** React 19, Vite 8, CSS puro (sem Tailwind, sem shadcn, sem Radix), react-router-dom v6, @tanstack/react-query v5, axios, react-hook-form + @hookform/resolvers, zod, react-i18next + i18next, sonner, Vitest + @testing-library/react + happy-dom.

**Diretório de trabalho:** todas as operações acontecem em `app/` salvo quando explicitado.

---

## Task 1: Alias `@` e design system em CSS puro

**Files:**
- Create: `app/jsconfig.json`
- Modify: `app/vite.config.js`
- Modify: `app/src/index.css`

- [ ] **Step 1: Criar `app/jsconfig.json` com alias `@/*`**

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["src"]
}
```

- [ ] **Step 2: Atualizar `app/vite.config.js` para incluir o alias `@` e fixar host/porta**

Substitua o conteúdo de `app/vite.config.js` por:
```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    host: '0.0.0.0',
    port: 5173,
  },
})
```

- [ ] **Step 3: Substituir `app/src/index.css` pelo reset + design system**

```css
:root {
  --color-bg: #f8fafc;
  --color-surface: #ffffff;
  --color-text: #0f172a;
  --color-muted: #64748b;
  --color-primary: #0f172a;
  --color-primary-text: #ffffff;
  --color-danger: #dc2626;
  --color-border: #cbd5e1;
  --color-border-subtle: #e2e8f0;
  --color-sidebar-bg: #f1f5f9;
  --radius-sm: 0.25rem;
  --radius-md: 0.375rem;
  --radius-lg: 0.5rem;
  font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
}

*, *::before, *::after {
  box-sizing: border-box;
}

html, body, #root {
  height: 100%;
}

body {
  margin: 0;
  background: var(--color-bg);
  color: var(--color-text);
  line-height: 1.4;
}

h1, h2, h3, p {
  margin: 0;
}

a {
  color: inherit;
}

button {
  font: inherit;
}

.app-layout {
  min-height: 100vh;
  display: grid;
  grid-template-columns: 240px 1fr;
}

.sidebar {
  border-right: 1px solid var(--color-border-subtle);
  background: var(--color-sidebar-bg);
  display: flex;
  flex-direction: column;
}

.sidebar-header {
  padding: 1rem;
  border-bottom: 1px solid var(--color-border-subtle);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

.sidebar-title {
  font-weight: 600;
}

.sidebar-nav {
  padding: 0.75rem;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.nav-link {
  display: block;
  padding: 0.5rem 0.75rem;
  border-radius: var(--radius-md);
  text-decoration: none;
  color: inherit;
}

.nav-link:hover {
  background: var(--color-border-subtle);
}

.nav-link.active {
  background: var(--color-primary);
  color: var(--color-primary-text);
}

.main-content {
  padding: 1.5rem;
  overflow: auto;
}

.lang-toggle {
  display: flex;
  gap: 0.25rem;
}

.lang-toggle-btn {
  padding: 0.25rem 0.5rem;
  font-size: 0.75rem;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: transparent;
  color: inherit;
  cursor: pointer;
}

.lang-toggle-btn[aria-pressed="true"] {
  background: var(--color-primary);
  color: var(--color-primary-text);
  border-color: var(--color-primary);
}

.page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem;
}

.page-title {
  font-size: 1.5rem;
  font-weight: 600;
}

.btn {
  padding: 0.5rem 0.75rem;
  border-radius: var(--radius-md);
  border: 1px solid transparent;
  cursor: pointer;
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn-primary {
  background: var(--color-primary);
  color: var(--color-primary-text);
}

.btn-secondary {
  background: transparent;
  border-color: var(--color-border);
  color: inherit;
}

.btn-danger {
  background: var(--color-danger);
  color: var(--color-primary-text);
}

.btn-link {
  background: transparent;
  border: none;
  color: inherit;
  text-decoration: underline;
  cursor: pointer;
  padding: 0;
  margin-right: 0.5rem;
}

.btn-link-danger {
  color: var(--color-danger);
}

.form {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  max-width: 28rem;
}

.form-field {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.form-label {
  font-size: 0.875rem;
}

.form-input {
  padding: 0.375rem 0.5rem;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: var(--color-surface);
  font: inherit;
}

.form-error {
  font-size: 0.875rem;
  color: var(--color-danger);
}

.form-actions {
  display: flex;
  gap: 0.5rem;
  margin-top: 0.25rem;
}

.uppercase-input {
  text-transform: uppercase;
}

.data-table {
  width: 100%;
  border-collapse: collapse;
}

.data-table caption {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  clip-path: inset(50%);
}

.data-table th,
.data-table td {
  text-align: left;
  padding: 0.5rem 0;
  border-bottom: 1px solid var(--color-border-subtle);
}

.data-table td.actions {
  text-align: right;
}

.dialog-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  z-index: 50;
}

.dialog {
  background: var(--color-surface);
  border-radius: var(--radius-lg);
  padding: 1.5rem;
  max-width: 24rem;
  width: 100%;
  box-shadow: 0 10px 25px rgba(15, 23, 42, 0.15);
}

.dialog-title {
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.dialog-message {
  margin-bottom: 1rem;
}

.dialog-actions {
  display: flex;
  justify-content: flex-end;
  gap: 0.5rem;
}

.empty-state {
  color: var(--color-muted);
}

.error-banner {
  color: var(--color-danger);
}

.error-screen {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  padding: 2rem;
  text-align: center;
}
```

- [ ] **Step 4: Verificar build local**

Run (em `app/`):
```bash
npm run build
```
Expected: build conclui sem erro.

- [ ] **Step 5: Commit**

```bash
git add app/jsconfig.json app/vite.config.js app/src/index.css
git commit -m "feat(app): add jsconfig alias and plain-css design system"
```

---

## Task 2: Instalar deps de runtime da aplicação

**Files:**
- Modify: `app/package.json`
- Modify: `app/package-lock.json`

- [ ] **Step 1: Instalar router, TanStack Query, axios, react-hook-form, Zod, i18next, sonner**

Run (em `app/`):
```bash
npm install react-router-dom@^6 @tanstack/react-query@^5 axios@^1 react-hook-form@^7 @hookform/resolvers@^3 zod@^3 react-i18next@^14 i18next@^23 i18next-browser-languagedetector@^7 sonner@^1
```
Expected: `dependencies` ganha todas as libs. `package-lock.json` atualizado.

- [ ] **Step 2: Verificar `npm run dev` ainda sobe**

Run (em `app/`):
```bash
npm run dev
```
Abra `http://localhost:5173` — deve mostrar a página padrão do Vite (será substituída adiante). Ctrl+C pra parar.

- [ ] **Step 3: Commit**

```bash
git add app/package.json app/package-lock.json
git commit -m "feat(app): add runtime deps (router, tanstack query, axios, rhf, zod, i18next, sonner)"
```

---

## Task 3: Configurar Vitest e deps de teste

**Files:**
- Modify: `app/package.json`
- Modify: `app/vite.config.js`
- Create: `app/tests/setup.js`

- [ ] **Step 1: Instalar deps de teste**

Run (em `app/`):
```bash
npm install -D vitest@^2 @testing-library/react@^16 @testing-library/user-event@^14 @testing-library/jest-dom@^6 happy-dom@^15
```

- [ ] **Step 2: Adicionar script `test` em `app/package.json`**

Atualize a seção `scripts`:
```json
"scripts": {
  "dev": "vite",
  "build": "vite build",
  "lint": "eslint .",
  "preview": "vite preview",
  "test": "vitest run"
}
```

- [ ] **Step 3: Adicionar bloco `test` em `app/vite.config.js`**

Atualize o arquivo (acrescentando `test` dentro de `defineConfig`):
```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    host: '0.0.0.0',
    port: 5173,
  },
  test: {
    environment: 'happy-dom',
    globals: true,
    setupFiles: './tests/setup.js',
  },
})
```

- [ ] **Step 4: Criar `app/tests/setup.js`**

```js
import '@testing-library/jest-dom'
```

- [ ] **Step 5: Rodar vitest para verificar instalação (sem testes ainda)**

Run (em `app/`):
```bash
npm run test
```
Expected: output similar a "No test files found" (exit 1 aceito nesta etapa).

- [ ] **Step 6: Commit**

```bash
git add app/package.json app/package-lock.json app/vite.config.js app/tests/setup.js
git commit -m "chore(app): configure vitest with happy-dom and testing-library"
```

---

## Task 4: Utilitários puros com TDD (`formatCpf`, `validateCrm`)

**Files:**
- Create: `app/tests/utils.test.js`
- Create: `app/src/utils.js`

- [ ] **Step 1: Escrever o teste falhando em `app/tests/utils.test.js`**

```js
import { describe, it, expect } from 'vitest'
import { formatCpf, validateCrm } from '../src/utils'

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
```

- [ ] **Step 2: Rodar o teste para confirmar que falha**

Run (em `app/`):
```bash
npm run test -- tests/utils.test.js
```
Expected: falha com erro de import (`utils` não existe).

- [ ] **Step 3: Criar `app/src/utils.js` com a implementação mínima**

```js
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
```

- [ ] **Step 4: Rodar o teste para confirmar que passa**

Run (em `app/`):
```bash
npm run test -- tests/utils.test.js
```
Expected: todos os testes passam.

- [ ] **Step 5: Commit**

```bash
git add app/src/utils.js app/tests/utils.test.js
git commit -m "feat(app): add formatCpf and validateCrm utilities"
```

---

## Task 5: Inicializar i18n e escrever locales

**Files:**
- Create: `app/src/locales/pt-BR.json`
- Create: `app/src/locales/en.json`
- Create: `app/src/i18n.js`

- [ ] **Step 1: Criar `app/src/locales/pt-BR.json`**

```json
{
  "app": {
    "title": "apLIS"
  },
  "nav": {
    "medicos": "Médicos",
    "pacientes": "Pacientes"
  },
  "language": {
    "pt": "Português",
    "en": "Inglês",
    "toggle": "Mudar idioma"
  },
  "medicos": {
    "title": "Médicos",
    "new": "Novo médico",
    "edit": "Editar médico",
    "emptyList": "Nenhum médico cadastrado.",
    "deleteTitle": "Excluir médico?",
    "deleteConfirm": "Esta ação não pode ser desfeita."
  },
  "pacientes": {
    "title": "Pacientes",
    "new": "Novo paciente",
    "edit": "Editar paciente",
    "emptyList": "Nenhum paciente cadastrado.",
    "deleteTitle": "Excluir paciente?",
    "deleteConfirm": "Esta ação não pode ser desfeita."
  },
  "fields": {
    "nome": "Nome",
    "crm": "CRM",
    "ufCrm": "UF",
    "cpf": "CPF",
    "carteirinha": "Carteirinha",
    "dataNascimento": "Data de nascimento"
  },
  "actions": {
    "save": "Salvar",
    "cancel": "Cancelar",
    "edit": "Editar",
    "delete": "Excluir",
    "confirm": "Confirmar"
  },
  "validation": {
    "required": "Obrigatório",
    "maxLength": "Tamanho máximo excedido",
    "format": "Formato inválido"
  },
  "errors": {
    "unexpected": "Erro inesperado",
    "loadFailed": "Falha ao carregar dados",
    "reload": "Recarregar"
  },
  "loading": "Carregando..."
}
```

- [ ] **Step 2: Criar `app/src/locales/en.json`**

```json
{
  "app": {
    "title": "apLIS"
  },
  "nav": {
    "medicos": "Doctors",
    "pacientes": "Patients"
  },
  "language": {
    "pt": "Portuguese",
    "en": "English",
    "toggle": "Change language"
  },
  "medicos": {
    "title": "Doctors",
    "new": "New doctor",
    "edit": "Edit doctor",
    "emptyList": "No doctors registered.",
    "deleteTitle": "Delete doctor?",
    "deleteConfirm": "This action cannot be undone."
  },
  "pacientes": {
    "title": "Patients",
    "new": "New patient",
    "edit": "Edit patient",
    "emptyList": "No patients registered.",
    "deleteTitle": "Delete patient?",
    "deleteConfirm": "This action cannot be undone."
  },
  "fields": {
    "nome": "Name",
    "crm": "CRM",
    "ufCrm": "State",
    "cpf": "CPF",
    "carteirinha": "Membership card",
    "dataNascimento": "Date of birth"
  },
  "actions": {
    "save": "Save",
    "cancel": "Cancel",
    "edit": "Edit",
    "delete": "Delete",
    "confirm": "Confirm"
  },
  "validation": {
    "required": "Required",
    "maxLength": "Too long",
    "format": "Invalid format"
  },
  "errors": {
    "unexpected": "Unexpected error",
    "loadFailed": "Failed to load data",
    "reload": "Reload"
  },
  "loading": "Loading..."
}
```

- [ ] **Step 3: Criar `app/src/i18n.js`**

```js
import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import ptBR from './locales/pt-BR.json'
import en from './locales/en.json'

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      'pt-BR': { translation: ptBR },
      en: { translation: en },
    },
    fallbackLng: 'pt-BR',
    supportedLngs: ['pt-BR', 'en'],
    interpolation: { escapeValue: false },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
      lookupLocalStorage: 'lang',
    },
  })

export default i18n
```

- [ ] **Step 4: Commit**

```bash
git add app/src/i18n.js app/src/locales
git commit -m "feat(app): add i18n init with pt-BR and en locales"
```

---

## Task 6: Schemas Zod espelhando os backends

**Files:**
- Create: `app/src/schemas.js`

- [ ] **Step 1: Criar `app/src/schemas.js`**

```js
import { z } from 'zod'

export const medicoSchema = z.object({
  nome: z.string().trim().min(1, 'required').max(120, 'maxLength'),
  crm: z.string().trim().regex(/^\d{4,20}$/, 'format'),
  ufCrm: z.string().trim().regex(/^[A-Z]{2}$/, 'format'),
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
```

> As mensagens (`'required'`, `'maxLength'`, `'format'`) são chaves a serem resolvidas via `t('validation.<key>')` no componente que renderiza os erros.

- [ ] **Step 2: Commit**

```bash
git add app/src/schemas.js
git commit -m "feat(app): add zod schemas for medico and paciente forms"
```

---

## Task 7: Camada HTTP (`api.js`) e serviços (`services.js`)

**Files:**
- Create: `app/src/api.js`
- Create: `app/src/services.js`

- [ ] **Step 1: Criar `app/src/api.js`**

```js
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

function mapMedicoField(field) {
  if (field === 'CRM') return 'crm'
  if (field === 'UFCRM') return 'ufCrm'
  return field
}

apiPhp.interceptors.request.use(attachLanguage)
apiPhp.interceptors.response.use((r) => r, normalizeError)
apiNode.interceptors.request.use(attachLanguage)
apiNode.interceptors.response.use((r) => r, normalizeError)
```

- [ ] **Step 2: Criar `app/src/services.js`**

```js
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
```

- [ ] **Step 3: Commit**

```bash
git add app/src/api.js app/src/services.js
git commit -m "feat(app): add axios layer and CRUD services for medicos and pacientes"
```

---

## Task 8: ErrorBoundary de raiz

**Files:**
- Create: `app/src/error-boundary.jsx`

- [ ] **Step 1: Criar `app/src/error-boundary.jsx`**

```jsx
import { Component } from 'react'
import { withTranslation } from 'react-i18next'

class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error, info) {
    console.error('ErrorBoundary caught', error, info)
  }

  render() {
    if (!this.state.hasError) return this.props.children
    const { t } = this.props
    return (
      <div role="alert" className="error-screen">
        <h1>{t('errors.unexpected')}</h1>
        <button type="button" className="btn btn-secondary" onClick={() => window.location.reload()}>
          {t('errors.reload')}
        </button>
      </div>
    )
  }
}

export default withTranslation()(ErrorBoundary)
```

- [ ] **Step 2: Commit**

```bash
git add app/src/error-boundary.jsx
git commit -m "feat(app): add root error boundary with i18n fallback"
```

---

## Task 9: Language toggle com TDD

**Files:**
- Create: `app/tests/language-toggle.test.jsx`
- Create: `app/src/language-toggle.jsx`

- [ ] **Step 1: Escrever o teste falhando em `app/tests/language-toggle.test.jsx`**

```jsx
import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { I18nextProvider } from 'react-i18next'
import i18n from '../src/i18n'
import LanguageToggle from '../src/language-toggle'

function renderWithI18n() {
  return render(
    <I18nextProvider i18n={i18n}>
      <LanguageToggle />
    </I18nextProvider>,
  )
}

describe('LanguageToggle', () => {
  beforeEach(async () => {
    await i18n.changeLanguage('pt-BR')
  })

  it('mostra ambas as opções de idioma como botões acessíveis', () => {
    renderWithI18n()
    expect(screen.getByRole('button', { name: /português/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /inglês/i })).toBeInTheDocument()
  })

  it('marca o idioma atual como pressionado', () => {
    renderWithI18n()
    const pt = screen.getByRole('button', { name: /português/i })
    expect(pt).toHaveAttribute('aria-pressed', 'true')
  })

  it('clicar em "EN" muda o idioma e reflete no aria-pressed', async () => {
    const user = userEvent.setup()
    renderWithI18n()
    await user.click(screen.getByRole('button', { name: /inglês/i }))
    expect(i18n.language).toBe('en')
    expect(screen.getByRole('button', { name: /english/i })).toHaveAttribute('aria-pressed', 'true')
  })
})
```

- [ ] **Step 2: Rodar o teste para confirmar que falha**

Run (em `app/`):
```bash
npm run test -- tests/language-toggle.test.jsx
```
Expected: falha com import error (`language-toggle` não existe).

- [ ] **Step 3: Implementar `app/src/language-toggle.jsx`**

```jsx
import { useTranslation } from 'react-i18next'

const LANGS = [
  { code: 'pt-BR', key: 'language.pt' },
  { code: 'en', key: 'language.en' },
]

export default function LanguageToggle() {
  const { i18n, t } = useTranslation()
  const current = i18n.language?.startsWith('en') ? 'en' : 'pt-BR'

  return (
    <div role="group" aria-label={t('language.toggle')} className="lang-toggle">
      {LANGS.map((lang) => (
        <button
          key={lang.code}
          type="button"
          aria-pressed={current === lang.code}
          onClick={() => i18n.changeLanguage(lang.code)}
          className="lang-toggle-btn"
        >
          {t(lang.key)}
        </button>
      ))}
    </div>
  )
}
```

- [ ] **Step 4: Rodar o teste para confirmar que passa**

Run (em `app/`):
```bash
npm run test -- tests/language-toggle.test.jsx
```
Expected: 3/3 passam.

- [ ] **Step 5: Commit**

```bash
git add app/src/language-toggle.jsx app/tests/language-toggle.test.jsx
git commit -m "feat(app): add language toggle with accessible aria-pressed buttons"
```

---

## Task 10: Layout principal com sidebar

**Files:**
- Create: `app/src/app.jsx`

- [ ] **Step 1: Criar `app/src/app.jsx`**

```jsx
import { NavLink, Outlet } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import LanguageToggle from './language-toggle'

export default function App() {
  const { t } = useTranslation()

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <header className="sidebar-header">
          <span className="sidebar-title">{t('app.title')}</span>
          <LanguageToggle />
        </header>
        <nav className="sidebar-nav" aria-label={t('app.title')}>
          <NavLink to="/medicos" className="nav-link">
            {t('nav.medicos')}
          </NavLink>
          <NavLink to="/pacientes" className="nav-link">
            {t('nav.pacientes')}
          </NavLink>
        </nav>
      </aside>
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  )
}
```

> `NavLink` do react-router-dom adiciona automaticamente a classe `active` quando a rota bate, por isso `.nav-link.active` no CSS.

- [ ] **Step 2: Commit**

```bash
git add app/src/app.jsx
git commit -m "feat(app): add main layout with persistent sidebar and language toggle"
```

---

## Task 11: Página de lista de médicos

**Files:**
- Create: `app/src/pages/medicos-list.jsx`

- [ ] **Step 1: Criar `app/src/pages/medicos-list.jsx`**

```jsx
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
                <td>{m.nome}</td>
                <td>{m.crm}</td>
                <td>{m.ufCrm}</td>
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
```

- [ ] **Step 2: Commit**

```bash
git add app/src/pages/medicos-list.jsx
git commit -m "feat(app): add medicos list page with delete confirmation"
```

---

## Task 12: Formulário de médico com TDD

**Files:**
- Create: `app/tests/medico-form.test.jsx`
- Create: `app/src/pages/medico-form.jsx`

- [ ] **Step 1: Escrever o teste falhando em `app/tests/medico-form.test.jsx`**

```jsx
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { I18nextProvider } from 'react-i18next'
import { Toaster } from 'sonner'
import i18n from '../src/i18n'
import MedicoForm from '../src/pages/medico-form'

vi.mock('../src/services', () => ({
  createMedico: vi.fn(),
  updateMedico: vi.fn(),
  getMedico: vi.fn(),
}))

import { createMedico } from '../src/services'

function renderForm() {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  return render(
    <QueryClientProvider client={queryClient}>
      <I18nextProvider i18n={i18n}>
        <MemoryRouter initialEntries={['/medicos/novo']}>
          <Routes>
            <Route path="/medicos/novo" element={<MedicoForm mode="create" />} />
            <Route path="/medicos" element={<div>lista de médicos</div>} />
          </Routes>
        </MemoryRouter>
        <Toaster />
      </I18nextProvider>
    </QueryClientProvider>,
  )
}

describe('MedicoForm (create)', () => {
  beforeEach(async () => {
    await i18n.changeLanguage('pt-BR')
    createMedico.mockReset()
  })

  afterEach(() => {
    vi.clearAllMocks()
  })

  it('preenche, submete e chama createMedico com payload camelCase', async () => {
    createMedico.mockResolvedValue({
      message: 'Médico criado com sucesso',
      data: { id: 1, nome: 'Abner', crm: '12345', ufCrm: 'CE' },
    })

    const user = userEvent.setup()
    renderForm()

    await user.type(screen.getByLabelText('Nome'), 'Abner')
    await user.type(screen.getByLabelText('CRM'), '12345')
    await user.type(screen.getByLabelText('UF'), 'CE')
    await user.click(screen.getByRole('button', { name: /salvar/i }))

    expect(createMedico).toHaveBeenCalledWith({ nome: 'Abner', crm: '12345', ufCrm: 'CE' })
    expect(await screen.findByText('Médico criado com sucesso')).toBeInTheDocument()
  })

  it('mostra erros de validação client-side quando campos vazios', async () => {
    const user = userEvent.setup()
    renderForm()
    await user.click(screen.getByRole('button', { name: /salvar/i }))

    const errors = await screen.findAllByRole('alert')
    expect(errors.length).toBeGreaterThanOrEqual(3)
    expect(createMedico).not.toHaveBeenCalled()
  })
})
```

- [ ] **Step 2: Rodar o teste para confirmar que falha**

Run (em `app/`):
```bash
npm run test -- tests/medico-form.test.jsx
```
Expected: falha por falta do módulo `medico-form`.

- [ ] **Step 3: Implementar `app/src/pages/medico-form.jsx`**

```jsx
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
```

- [ ] **Step 4: Rodar o teste para confirmar que passa**

Run (em `app/`):
```bash
npm run test -- tests/medico-form.test.jsx
```
Expected: 2/2 passam.

- [ ] **Step 5: Commit**

```bash
git add app/src/pages/medico-form.jsx app/tests/medico-form.test.jsx
git commit -m "feat(app): add medico form with validation, server error mapping and tests"
```

---

## Task 13: Página de lista de pacientes

**Files:**
- Create: `app/src/pages/pacientes-list.jsx`

- [ ] **Step 1: Criar `app/src/pages/pacientes-list.jsx`**

```jsx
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
                <td>{p.nome}</td>
                <td>{formatCpf(p.cpf)}</td>
                <td>{p.carteirinha}</td>
                <td>{p.dataNascimento ?? ''}</td>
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
```

- [ ] **Step 2: Commit**

```bash
git add app/src/pages/pacientes-list.jsx
git commit -m "feat(app): add pacientes list page with formatted cpf and delete confirmation"
```

---

## Task 14: Formulário de paciente

**Files:**
- Create: `app/src/pages/paciente-form.jsx`

- [ ] **Step 1: Criar `app/src/pages/paciente-form.jsx`**

```jsx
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
```

- [ ] **Step 2: Commit**

```bash
git add app/src/pages/paciente-form.jsx
git commit -m "feat(app): add paciente form with validation and server error mapping"
```

---

## Task 15: Wiring final em `main.jsx`

**Files:**
- Modify: `app/src/main.jsx`
- Delete: `app/src/App.jsx` (template vazio)
- Delete: `app/src/App.css` (template vazio)
- Modify: `app/index.html` (lang pt-br)

- [ ] **Step 1: Substituir `app/src/main.jsx`**

```jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { MutationCache, QueryCache, QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { I18nextProvider } from 'react-i18next'
import { Toaster, toast } from 'sonner'
import './index.css'
import './i18n'
import i18n from './i18n'
import App from './app'
import ErrorBoundary from './error-boundary'
import MedicosList from './pages/medicos-list'
import MedicoForm from './pages/medico-form'
import PacientesList from './pages/pacientes-list'
import PacienteForm from './pages/paciente-form'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: 1, refetchOnWindowFocus: false },
    mutations: { retry: 0 },
  },
  queryCache: new QueryCache({
    onError: (err) => {
      if (err?.message) toast.error(err.message)
    },
  }),
  mutationCache: new MutationCache({
    onError: (err) => {
      if (err?.fieldErrors?.length) return
      if (err?.message) toast.error(err.message)
    },
  }),
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <I18nextProvider i18n={i18n}>
      <ErrorBoundary>
        <QueryClientProvider client={queryClient}>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<App />}>
                <Route index element={<Navigate to="/medicos" replace />} />
                <Route path="medicos" element={<MedicosList />} />
                <Route path="medicos/novo" element={<MedicoForm mode="create" />} />
                <Route path="medicos/:id/editar" element={<MedicoForm mode="edit" />} />
                <Route path="pacientes" element={<PacientesList />} />
                <Route path="pacientes/novo" element={<PacienteForm mode="create" />} />
                <Route path="pacientes/:id/editar" element={<PacienteForm mode="edit" />} />
              </Route>
            </Routes>
          </BrowserRouter>
          <Toaster position="top-right" richColors />
        </QueryClientProvider>
      </ErrorBoundary>
    </I18nextProvider>
  </StrictMode>,
)
```

- [ ] **Step 2: Remover os arquivos-template do Vite**

Run (na raiz do projeto):
```bash
git rm app/src/App.jsx app/src/App.css
```

- [ ] **Step 3: Ajustar `app/index.html`**

Substitua o arquivo:
```html
<!doctype html>
<html lang="pt-br">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>apLIS</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

- [ ] **Step 4: Verificar build**

Run (em `app/`):
```bash
npm run build
```
Expected: build passa.

- [ ] **Step 5: Verificar testes**

Run (em `app/`):
```bash
npm run test
```
Expected: 3 arquivos de teste passam (`utils.test.js`, `language-toggle.test.jsx`, `medico-form.test.jsx`), ~16 testes verdes.

- [ ] **Step 6: Commit**

```bash
git add app/src/main.jsx app/index.html
git commit -m "feat(app): wire router, query client, i18n, error boundary and toaster in main"
```

---

## Task 16: Lint + verificação final + smoke test manual

- [ ] **Step 1: Rodar lint**

Run (em `app/`):
```bash
npm run lint
```
Expected: zero erros.

- [ ] **Step 2: Rodar todos os testes**

Run (em `app/`):
```bash
npm run test
```
Expected: 3 suítes verdes.

- [ ] **Step 3: Rodar build de produção**

Run (em `app/`):
```bash
npm run build
```
Expected: `dist/` gerado sem erros.

- [ ] **Step 4: Subir o stack completo**

Run (na raiz):
```bash
make up
```
Aguarde healthchecks (60–120s).

```bash
make ps
```
Expected: 4 serviços healthy.

- [ ] **Step 5: Smoke test manual no navegador**

Abra `http://localhost:5173`:

1. Página carrega com sidebar e redireciona de `/` para `/medicos`.
2. Lista mostra os 2 médicos seedados.
3. **Novo médico** → preencher `Ana Teste / 99999 / CE` → submeter. Toast PT + lista com 3.
4. **Editar** Ana → mudar nome → salvar. Toast + lista atualizada.
5. **Excluir** Ana → confirmar. Toast + lista com 2.
6. **Pacientes** na sidebar → lista com CPFs formatados.
7. CRUD completo de pacientes.
8. **English** no toggle → toda UI em inglês.
9. Cadastrar paciente em inglês → toast em inglês.
10. Submeter form vazio → 3+ mensagens `role="alert"` em vermelho.

- [ ] **Step 6: Derrubar o stack**

```bash
make down
```

- [ ] **Step 7: Registrar resultado**

Sem commit — a verificação é o sinal de "Fase 4 concluída". Se algum passo falhar, volte à task correspondente.

---

## Definition of Done

- `make up` sobe o stack; `http://localhost:5173` entrega a SPA.
- Sidebar navega entre `/medicos` e `/pacientes`.
- CRUD completo funciona contra ambas as APIs.
- Toggle PT/EN muda toda a UI e as mensagens da API.
- Erros de validação do backend destacam campos corretos e mostram toast.
- `npm run test` verde nos 3 casos mínimos.
- `npm run lint` limpo.
- `npm run build` gera dist sem erros.
