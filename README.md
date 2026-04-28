# Clínica Saúde — Sistema de Gestão Médica

Aplicação fullstack para gerenciamento de médicos e pacientes, composta por um frontend em React, um backend em PHP (médicos) e um backend em Node.js (pacientes), todos integrados a um banco de dados MySQL compartilhado.

---

## 🛠 Tecnologias utilizadas

| Camada | Tecnologia |
|---|---|
| Frontend | React 19, Vite, react-router-dom, react-i18next, lucide-react, react-datepicker |
| Backend Médicos | PHP 8, PDO, MySQL |
| Backend Pacientes | Node.js, Express, mysql2 |
| Banco de dados | MySQL 8 |
| Containerização | Docker / Docker Compose |

---

## 📁 Estrutura do projeto

```
apLIS-desenvolvedor-jr-master/
├── app/                  # Frontend React (Vite)
│   ├── public/           # Arquivos estáticos (ícone, etc.)
│   └── src/
│       ├── pages/        # Medicos.jsx, Pacientes.jsx
│       ├── services/     # api.js (comunicação com os backends)
│       └── locales/      # Traduções PT e EN (i18n)
│
├── backendphp/           # Backend PHP — Médicos
│   └── src/
│       ├── Controllers/  # MedicoController.php
│       ├── config/       # database.php
│       └── index.php     # Roteador principal
│
├── backendjs/            # Backend Node.js — Pacientes
│   └── src/
│       ├── controllers/  # PacienteController.js
│       ├── routes/       # pacientes.js
│       ├── db.js         # Conexão MySQL
│       └── index.js      # Servidor Express
│
└── database/
    └── init.sql          # Script de inicialização do banco de dados
```

---

## ⚙️ Pré-requisitos

- [Node.js](https://nodejs.org/) v18+
- [PHP](https://www.php.net/) 8.0+ com extensão `pdo_mysql` habilitada
- [MySQL](https://www.mysql.com/) 8.0+
- [Docker](https://www.docker.com/) (opcional, para subir o banco via container)

---

## 🚀 Como executar o projeto

### 1. Banco de dados

**Opção A — Docker:**
```bash
docker-compose up -d
```

**Opção B — MySQL local:**
```bash
mysql -u root -p < database/init.sql
```

O script `init.sql` cria o banco `clinica`, as tabelas `medicos` e `pacientes`, e insere dados de exemplo.

### 2. Backend PHP (Médicos)

```bash
cd backendphp
# Crie o arquivo de variáveis de ambiente:
# DB_HOST=127.0.0.1
# DB_NAME=clinica
# DB_USER=root
# DB_PASS=sua_senha

php -S localhost:8000 src/index.php
```

API disponível em: `http://localhost:8000`

### 3. Backend Node.js (Pacientes)

```bash
cd backendjs
# Crie o arquivo .env com:
# DB_HOST=127.0.0.1
# DB_NAME=clinica
# DB_USER=root
# DB_PASS=sua_senha

npm install
npm start
```

API disponível em: `http://localhost:3001`

### 4. Frontend React

```bash
cd app
npm install
npm run dev
```

Interface disponível em: `http://localhost:5173`

---

## 🔌 Endpoints da API

### Backend PHP — Médicos (`http://localhost:8000`)

| Método | Rota | Descrição |
|---|---|---|
| `GET` | `/api/v1/medicos` | Lista todos os médicos |
| `POST` | `/api/v1/medicos` | Cria um novo médico |
| `PUT` | `/api/v1/medicos/:id` | Atualiza um médico existente |
| `DELETE` | `/api/v1/medicos/:id` | Remove um médico |

**Exemplo de corpo (POST/PUT):**
```json
{
  "nome": "João da Silva",
  "CRM": "123456",
  "UFCRM": "CE"
}
```

### Backend Node.js — Pacientes (`http://localhost:3001`)

| Método | Rota | Descrição |
|---|---|---|
| `GET` | `/api/v1/pacientes` | Lista todos os pacientes |
| `POST` | `/api/v1/pacientes` | Cria um novo paciente |
| `PUT` | `/api/v1/pacientes/:id` | Atualiza um paciente existente |
| `DELETE` | `/api/v1/pacientes/:id` | Remove um paciente |

**Exemplo de corpo (POST/PUT):**
```json
{
  "nome": "Maria Oliveira",
  "dataNascimento": "1990-05-20",
  "carteirinha": "1001",
  "cpf": "12345678901"
}
```

---

## ✅ Funcionalidades implementadas

- **CRUD completo** para médicos e pacientes (criar, listar, editar, excluir)
- **Validações de formulário** no frontend e no backend:
  - CRM obrigatoriamente com 6 dígitos numéricos
  - CPF com exatos 11 dígitos
  - Unicidade de CRM, CPF e Carteirinha verificada no banco de dados
  - Data de nascimento não pode ser futura ou anterior a 1900
- **Barra de pesquisa** em tempo real por múltiplos campos
- **Modal de confirmação estilizado** para exclusão de registros
- **Tratamento de erros de rede** com banner visual informativo
- **Multi-idioma** (Português / English) via react-i18next
- **Seletor de data** customizado e integrado ao tema visual do sistema
- **Seleção de UF** via dropdown com todos os estados brasileiros
- **Dados iniciais** (seed) com 30 médicos e 30 pacientes de exemplo

---

## 🗄️ Variáveis de ambiente

Crie um arquivo `.env` em `backendphp/` e em `backendjs/` com as seguintes variáveis:

```env
DB_HOST=127.0.0.1
DB_NAME=clinica
DB_USER=root
DB_PASS=sua_senha_aqui
```
