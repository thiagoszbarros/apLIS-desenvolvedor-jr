# 📦 Desafio Fullstack (PHP + Node.js + React + MySQL)

Protótipo completo com **arquitetura MVC**, **CRUD completo**, **validação em camadas**, **notificações com toast** e **suporte a multi-idioma (i18n)**.

## 🚀 Quick Start

```bash
# 1. Banco de dados
docker-compose up -d

# 2. Backend PHP
cd backendphp && composer install && php -S localhost:8080 -t public

# 3. Backend Node.js
cd backendjs && npm install && npm start

# 4. Frontend
cd app && npm install && npm run dev
```

Acesse **http://localhost:5173**

## 📚 Documentação Completa

Toda a documentação está na pasta [`docs/`](docs/):

| Documento | Link |
|-----------|------|
| Primeiros Passos | [docs/getting-started.md](docs/getting-started.md) |
| API Reference | [docs/api.md](docs/api.md) |
| Arquitetura | [docs/architecture.md](docs/architecture.md) |
| Validação | [docs/validation.md](docs/validation.md) |
| Internacionalização | [docs/i18n.md](docs/i18n.md) |

## 🗂️ Estrutura do Projeto

```
desafio-fullstack/
├── docs/                          # Documentação
├── database/
│   └── init.sql                   # Schema MySQL
├── backendphp/                    # PHP API (Médicos)
│   ├── .env
│   ├── composer.json
│   ├── app/
│   │   ├── Config/Database.php
│   │   ├── Controllers/MedicoController.php
│   │   ├── Models/MedicoModel.php
│   │   ├── helpers/i18n.php
│   │   └── i18n/pt.json & en.json
│   └── public/index.php
├── backendjs/                     # Node.js API (Pacientes)
│   ├── .env
│   ├── app.js
│   ├── package.json
│   └── src/
│       ├── config/db.js
│       ├── controllers/pacienteController.js
│       ├── models/pacienteModel.js
│       ├── routes/pacienteRoutes.js
│       ├── middleware/i18n.js
│       └── i18n/pt.json & en.json
├── app/                           # Frontend React
│   ├── index.html
│   ├── package.json
│   └── src/
│       ├── main.jsx
│       ├── App.jsx
│       ├── components/Sidebar.jsx
│       ├── pages/MedicosPage.jsx & PacientesPage.jsx
│       ├── services/api.js
│       ├── utils/validations.js
│       ├── i18n.js
│       └── locales/pt.json & en.json
├── docker-compose.yml
└── README.md
```

## 🌐 Endpoints

| Serviço | URL | Descrição |
|---------|-----|-----------|
| Frontend | http://localhost:5173 | SPA React |
| PHP API | http://localhost:8080/api/v1/medicos | CRUD Médicos |
| Node API | http://localhost:3001/api/v1/pacientes | CRUD Pacientes |

## ✅ Funcionalidades

| Recurso | Status |
|---------|--------|
| Frontend React SPA (Vite) | ✅ |
| Backend PHP MVC (PDO) | ✅ |
| Backend Node MVC (Express) | ✅ |
| MySQL Compartilhado | ✅ |
| CRUD Completo (GET, POST, PUT, DELETE) | ✅ |
| Validação Frontend + Backend | ✅ |
| Notificações Toast (react-toastify) | ✅ |
| Multi-idioma PT/EN (i18n) | ✅ |
| CORS configurado | ✅ |
| Layout responsivo | ✅ |
| Máscaras de input (CPF, CRM, UF) | ✅ |

## 🛠️ Stack

| Camada | Tecnologias |
|--------|-------------|
| Frontend | React 19, Vite, Axios, react-i18next, react-toastify |
| Backend PHP | PHP 8.0+, PDO, i18n custom |
| Backend Node | Node.js 18+, Express, mysql2, dotenv |
| Banco | MySQL 8.0 |
| Infra | Docker, Docker Compose |
