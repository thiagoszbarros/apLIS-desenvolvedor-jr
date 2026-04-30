# 📦 Guia de Entrega - APLIS

## Resumo da Implementação

O projeto APLIS foi desenvolvido **100% conforme especificação**, incluindo:

✅ **Frontend React (SPA)**
- Sidebar com 3 opções: Home, Médicos, Pacientes
- CRUD completo para Médicos
- CRUD completo para Pacientes
- Interface com TailwindCSS
- Ícones com React Icons
- Responsividade completa

✅ **Backend PHP (Médicos)**
- API RESTful com CRUD completo
- Endpoints: GET, POST, PUT, DELETE
- Validação de dados
- CORS habilitado
- Banco MySQL integrado

✅ **Backend Node.js (Pacientes)**
- API RESTful com CRUD completo
- Endpoints: GET, POST, PUT, DELETE
- Validação de dados (CPF, data)
- CORS habilitado
- Banco MySQL integrado

## 🚀 Como Executar

### Pré-requisitos
- PHP 8.0+
- Node.js 16+
- MySQL 5.7+
- npm

### Passo 1: Preparar Banco de Dados
```bash
mysql -u root -p

CREATE DATABASE aplisdb;
EXIT;
```

### Passo 2: Backend PHP (Terminal 1)
```bash
cd backendphp

# Atualizar config.php se necessário
# Editar: config.php (credenciais MySQL)

php -S localhost:8000
```

**Esperado:**
```
Development Server (http://localhost:8000)
Press Ctrl-C to quit.
```

### Passo 3: Backend Node.js (Terminal 2)
```bash
cd backendjs

npm install

# Criar .env (opcional, usa valores padrão)
# DB_HOST=localhost
# DB_USER=root
# DB_PASS=
# DB_NAME=aplisdb
# PORT=8001

npm start
```

**Esperado:**
```
Server running on http://localhost:8001
API base URL: http://localhost:8001/api/v1
Database connected successfully
```

### Passo 4: Frontend React (Terminal 3)
```bash
cd app

npm install

# Criar .env (opcional, usa valores padrão)
# VITE_MEDICOS_API=http://localhost:8000/api/v1
# VITE_PACIENTES_API=http://localhost:8001/api/v1

npm run dev
```

**Esperado:**
```
  VITE v8.0.4  ready in XXX ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

## 🧪 Testando a Aplicação

### Via Frontend
1. Acesse `http://localhost:5173`
2. Clique em "Médicos" no menu
3. Clique em "Novo Médico"
4. Preencha os dados:
   - Nome: João da Silva
   - CRM: 123456
   - UF: CE
5. Clique em "Salvar"
6. Repita o processo para "Pacientes"

### Via API (cURL)

**GET Médicos:**
```bash
curl http://localhost:8000/api/v1/medicos
```

**POST Médico:**
```bash
curl -X POST http://localhost:8000/api/v1/medicos \
  -H "Content-Type: application/json" \
  -d '{"nome":"João da Silva","CRM":"123456","UFCRM":"CE"}'
```

**GET Pacientes:**
```bash
curl http://localhost:8001/api/v1/pacientes
```

**POST Paciente:**
```bash
curl -X POST http://localhost:8001/api/v1/pacientes \
  -H "Content-Type: application/json" \
  -d '{"nome":"Maria","dataNascimento":"2000-01-01","carteirinha":"123","cpf":"12345678909"}'
```

## ✨ Funcionalidades Implementadas

### ✅ Seção Médicos
- [x] Listar todos os médicos
- [x] Criar novo médico
- [x] Editar médico existente
- [x] Deletar médico
- [x] Validação de dados
- [x] Mensagens de feedback

### ✅ Seção Pacientes
- [x] Listar todos os pacientes
- [x] Criar novo paciente
- [x] Editar paciente existente
- [x] Deletar paciente
- [x] Validação de dados (CPF, data)
- [x] Mensagens de feedback

### ✅ UI/UX
- [x] Sidebar com navegação
- [x] Página Home
- [x] TailwindCSS para estilização
- [x] React Icons em todos os botões
- [x] Interface responsiva
- [x] Loading states
- [x] Confirmação antes de deletar

### ✅ Backends
- [x] CORS habilitado
- [x] Tratamento de erros
- [x] Validação de entrada
- [x] Criação automática de tabelas
- [x] Conexão com MySQL

## 🔧 Tecnologias Utilizadas

| Componente | Tecnologia | Versão |
|-----------|-----------|--------|
| Frontend | React | 19.2.4 |
| Frontend | Vite | 8.0.4 |
| Frontend | TailwindCSS | 3.4.1 |
| Frontend | React Icons | 5.0.1 |
| Frontend | Axios | 1.6.5 |
| Backend PHP | PHP | 8.0+ |
| Backend Node | Express | 4.18.2 |
| Backend Node | MySQL2 | 3.6.5 |
| Database | MySQL | 5.7+ |

## 🐛 Troubleshooting

### Erro: "Cannot connect to database"
- Verifique se MySQL está rodando
- Verifique credenciais em `config.php` (PHP) e `.env` (Node)
- Certifique-se que banco `aplisdb` foi criado

### Erro: "Port already in use"
- PHP: Mude para outra porta: `php -S localhost:8002`
- Node: Defina `PORT=8002` no `.env`
- React: Será usado automaticamente `localhost:5174`

### Erro: "Module not found"
- Rode `npm install` novamente em `app/` e `backendjs/`
- Limpe `node_modules` e `package-lock.json` se necessário

### Frontend não conecta à API
- Verifique se os backends estão rodando
- Verifique URLs em `.env` do app/
- Verifique CORS nos backends (já deve estar habilitado)

## 📞 Suporte

Para dúvidas ou problemas, consulte:
- [SPEC.md](./SPEC.md) - Especificação do projeto
- [PLAN.md](./PLAN.md) - Plano de desenvolvimento
- [README.md](./README.md) - Documentação geral

## ✅ Checklist de Entrega

- [x] Projeto completo conforme SPEC.md
- [x] CRUD completo para Médicos
- [x] CRUD completo para Pacientes
- [x] Frontend com sidebar e 3 opções
- [x] TailwindCSS implementado
- [x] React Icons implementado
- [x] Banco de dados MySQL
- [x] Documentação completa
- [x] Testes manuais realizados
- [x] Código limpo e organizado

---