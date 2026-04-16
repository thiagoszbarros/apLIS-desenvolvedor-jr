# ✅ Validação

Regras de validação aplicadas em cada camada da aplicação.

## 🔄 Fluxo de Validação

```
┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│  Frontend    │────▶│  Backend     │────▶│   Banco de   │
│  (UX)        │     │  (Segurança) │     │   Dados      │
└──────────────┘     └──────────────┘     └──────────────┘
     │                     │                     │
  react-toastify       HTTP 422            UNIQUE key
  input-error          errors JSON         constraint
```

1. **Frontend:** Validação imediata antes do envio — feedback visual com toasts e bordas vermelhas
2. **Backend:** Validação de segurança — retorna 422 com detalhes dos erros
3. **Banco:** Constraints (UNIQUE, NOT NULL) — última linha de defesa

---

## 👨‍⚕️ Médicos (PHP Backend)

| Campo | Tipo | Regra | Mensagem de Erro |
|-------|------|-------|------------------|
| `nome` | string | Obrigatório, mín. 3 caracteres | "Nome deve ter pelo menos 3 caracteres" |
| `crm` | string | Obrigatório, apenas números | "CRM deve conter apenas números" |
| `ufcrm` | string | Obrigatório, 2 letras maiúsculas [A-Z] | "UF deve conter exatamente 2 letras maiúsculas" |

**Implementação (PHP):**
```php
// Regex para CRM (só números)
preg_match('/^\d+$/', $data['crm'])

// Regex para UF (2 letras maiúsculas)
preg_match('/^[A-Z]{2}$/', $data['ufcrm'])

// UNIQUE constraint no banco (crm)
```

---

## 👤 Pacientes (Node.js Backend)

| Campo | Tipo | Regra | Mensagem de Erro |
|-------|------|-------|------------------|
| `nome` | string | Obrigatório, mín. 3 caracteres | "Nome deve ter pelo menos 3 caracteres" |
| `dataNascimento` | date | Opcional, não pode ser futura | "Data de nascimento não pode estar no futuro" |
| `carteirinha` | string | Opcional | — |
| `cpf` | string | Obrigatório, 11 dígitos | "CPF é obrigatório" / "CPF deve ter 11 dígitos" |

**Implementação (Node.js):**
```js
// Data futura
if (new Date(dataNascimento) > new Date()) { ... }

// CPF limpo (remove formatação, mantém dígitos)
const cpfLimpo = cpf.replace(/\D/g, '')
if (cpfLimpo.length !== 11) { ... }

// UNIQUE constraint no banco (cpf) → "CPF já cadastrado"
```

---

## 🎨 Frontend (Validação Espelhada)

As mesmas regras são aplicadas no frontend para melhor UX:

**`app/src/utils/validations.js`:**

```js
// Médicos
validateMedico(form)
// → verifica nome, CRM (regex /^\d+$/), UF (regex /^[A-Z]{2}$/)

// Pacientes
validatePaciente(form)
// → verifica nome, data (não futura), CPF (11 dígitos)
```

**Máscaras/Formatadores:**
- **CRM:** Input rejeita tudo que não for número
- **UF:** Input converte para maiúsculas e remove não-letras
- **CPF:** Máscara automática `000.000.000-00`

---

## 🔴 Tratamento de Erros

### Frontend → Toastify
```js
// Erro de validação frontend
Object.values(frontErrors).forEach(msg => toast.error(msg));

// Erro do backend (422)
const backendErrors = getBackendErrors(err);
Object.values(backendErrors).forEach(msg => toast.error(msg));

// Erro de conexão
toast.error("Erro de conexão. Verifique se o backend está rodando.");
```

### Backend → JSON
```json
{
  "errors": {
    "nome": "Nome deve ter pelo menos 3 caracteres",
    "cpf": "CPF já cadastrado"
  }
}
```

### Estados HTTP
| Situação | Código |
|----------|--------|
| Validação falhou | 422 Unprocessable Entity |
| CPF/CRM duplicado | 422 |
| Erro de servidor | 500 |
| Conexão falhou | (frontend detecta) |
