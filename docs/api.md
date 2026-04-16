# 🔌 API Reference

Documentação de todos os endpoints da API.

## 🐘 PHP API — Médicos

**Base URL:** `http://localhost:8080/api/v1/medicos`

### Listar todos
```
GET /api/v1/medicos
```
**Resposta 200:**
```json
[
  {
    "id": 1,
    "nome": "Dr. João Silva",
    "crm": "123456",
    "ufcrm": "SP"
  }
]
```

### Criar
```
POST /api/v1/medicos
Content-Type: application/json

{
  "nome": "Dra. Maria Santos",
  "crm": "789012",
  "ufcrm": "RJ"
}
```
**Resposta 200:**
```json
{ "message": "Médico criado com sucesso" }
```

### Atualizar
```
PUT /api/v1/medicos/:id
Content-Type: application/json

{
  "nome": "Dra. Maria Santos atualizada",
  "crm": "789012",
  "ufcrm": "RJ"
}
```
**Resposta 200:**
```json
{ "message": "Médico atualizado" }
```

### Deletar
```
DELETE /api/v1/medicos/:id
```
**Resposta 200:**
```json
{ "message": "Médico removido" }
```

### Erros de Validação (422)
```json
{
  "errors": {
    "nome": "Nome deve ter pelo menos 3 caracteres",
    "crm": "CRM deve conter apenas números",
    "ufcrm": "UF deve conter exatamente 2 letras maiúsculas"
  }
}
```

---

## 🟢 Node.js API — Pacientes

**Base URL:** `http://localhost:3001/api/v1/pacientes`

### Listar todos
```
GET /api/v1/pacientes
```
**Resposta 200:**
```json
[
  {
    "id": 1,
    "nome": "Maria da Silva",
    "dataNascimento": "1990-05-15",
    "carteirinha": "00 1234 5678 9012",
    "cpf": "12345678901"
  }
]
```

### Criar
```
POST /api/v1/pacientes
Content-Type: application/json

{
  "nome": "José Oliveira",
  "dataNascimento": "1985-03-20",
  "carteirinha": "11 2233 4455 6677",
  "cpf": "98765432100"
}
```
**Resposta 200:**
```json
{ "message": "Paciente criado com sucesso" }
```

### Atualizar
```
PUT /api/v1/pacientes/:id
Content-Type: application/json

{
  "nome": "José Oliveira atualizado",
  "dataNascimento": "1985-03-20",
  "carteirinha": "11 2233 4455 6677",
  "cpf": "98765432100"
}
```
**Resposta 200:**
```json
{ "message": "Paciente atualizado" }
```

### Deletar
```
DELETE /api/v1/pacientes/:id
```
**Resposta 200:**
```json
{ "message": "Paciente removido" }
```

### Erros de Validação (422)
```json
{
  "errors": {
    "nome": "Nome deve ter pelo menos 3 caracteres",
    "dataNascimento": "Data de nascimento não pode estar no futuro",
    "cpf": "CPF deve ter 11 dígitos"
  }
}
```

### Erro: CPF duplicado (422)
```json
{
  "errors": {
    "cpf": "CPF já cadastrado"
  }
}
```

---

## 📡 Headers

| Header | Obrigatório | Descrição |
|--------|-------------|-----------|
| `Content-Type` | Sim | Deve ser `application/json` |
| `Accept-Language` | Não | `pt` ou `en` — define idioma das mensagens |

## 📊 Códigos de Status

| Código | Significado |
|--------|-------------|
| 200 | Sucesso |
| 400 | Requisição inválida |
| 404 | Recurso não encontrado |
| 422 | Erro de validação (dados inválidos) |
| 500 | Erro interno do servidor |
