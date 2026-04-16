# 🏗️ Arquitetura

Visão técnica da estrutura e decisões do projeto.

## 📐 Arquitetura Geral

```
┌──────────────────────────────────────────────────────┐
│                  Frontend (React)                     │
│              http://localhost:5173                    │
│  ┌─────────────┐  ┌─────────────┐  ┌──────────────┐  │
│  │  Sidebar    │  │ MedicosPage │  │ PacientesPage│  │
│  │  (Navegação)│  │  (CRUD)     │  │   (CRUD)     │  │
│  └─────────────┘  └──────┬──────┘  └──────┬───────┘  │
│                          │                │           │
│                     phpApi           nodeApi          │
└─────────────────────┬────────────────┬────────────────┘
                      │                │
                      ▼                ▼
┌──────────────────────────┐  ┌──────────────────────────┐
│   Backend PHP (MVC)      │  │   Backend Node.js        │
│   :8080                  │  │   :3001                  │
│                          │  │                          │
│  ┌────────────────────┐  │  │  ┌────────────────────┐  │
│  │ MedicoController   │  │  │  │ pacienteController │  │
│  │ MedicoModel        │  │  │  │ pacienteModel      │  │
│  │ Database (PDO)     │  │  │  │ mysql2 pool        │  │
│  └────────────────────┘  │  │  └────────────────────┘  │
└──────────┬───────────────┘  └──────────┬───────────────┘
           │                             │
           └──────────────┬──────────────┘
                          ▼
              ┌───────────────────────┐
              │   MySQL 8.0 (:3306)    │
              │                       │
              │  ┌─────────────────┐  │
              │  │ medicos         │  │
              │  │ pacientes       │  │
              │  └─────────────────┘  │
              └───────────────────────┘
```

## 🗂️ Estrutura de Arquivos

```
desafio-fullstack/
├── database/
│   └── init.sql                  # Schema MySQL
├── backendphp/                   # PHP API (Médicos)
│   ├── .env                      # Variáveis de ambiente
│   ├── composer.json             # Dependências PHP
│   ├── app/
│   │   ├── Config/Database.php   # Conexão PDO
│   │   ├── Controllers/
│   │   │   └── MedicoController.php
│   │   ├── Models/MedicoModel.php
│   │   ├── helpers/i18n.php      # Helper i18n
│   │   └── i18n/                 # Traduções PT/EN
│   └── public/index.php          # Router + Entry point
├── backendjs/                    # Node.js API (Pacientes)
│   ├── .env                      # Variáveis de ambiente
│   ├── app.js                    # Entry point Express
│   ├── package.json              # Dependências Node
│   └── src/
│       ├── config/db.js          # Pool MySQL
│       ├── controllers/
│       │   └── pacienteController.js
│       ├── models/pacienteModel.js
│       ├── routes/pacienteRoutes.js
│       ├── middleware/i18n.js    # Middleware i18n
│       └── i18n/                 # Traduções PT/EN
├── app/                          # Frontend React
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── main.jsx              # Entry point
│       ├── App.jsx               # Root + ToastContainer
│       ├── components/Sidebar.jsx
│       ├── pages/
│       │   ├── MedicosPage.jsx
│       │   └── PacientesPage.jsx
│       ├── services/api.js       # Axios instances
│       ├── utils/validations.js  # Validações frontend
│       ├── i18n.js               # Config react-i18next
│       ├── locales/pt.json       # Traduções PT
│       └── locales/en.json       # Traduções EN
├── docker-compose.yml            # MySQL container
└── README.md
```

## 🎯 Padrões Adotados

### Backend PHP
- **MVC** sem framework (router manual)
- **PDO** para conexão com MySQL
- **Autoloading** via `require_once` (sem composer autoload)
- `.env` carregado manualmente pelo `Database.php`
- Validação no Controller (não no Model)

### Backend Node.js
- **Express** com estrutura MVC
- **mysql2/promise** com connection pool
- **dotenv** para variáveis de ambiente
- Middleware de i18n detecta idioma pelo header
- Validação no Controller

### Frontend
- **React 19** com hooks (useState, useEffect)
- **Vite** como bundler
- **Axios** com instances separadas para cada API
- **react-toastify** para notificações
- **react-i18next** para internacionalização
- Validação em `utils/validations.js` (frontend + backend espelhados)

## 🔐 CORS

Ambos os backends permitem requisições de qualquer origem:

**PHP:**
```php
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Accept-Language');
```

**Node.js:**
```js
app.use(cors()); // pacote cors
```

## 🌐 Internacionalização (i18n)

| Camada | Implementação |
|--------|---------------|
| Frontend | `react-i18next` com arquivos JSON em `locales/` |
| Backend PHP | Classe `I18n` lê `Accept-Language` e JSON em `i18n/` |
| Backend Node.js | Middleware detecta header e função `t(lang, key)` |

O idioma é detectado pelo header `Accept-Language` e pode ser trocado pelo seletor na sidebar.

## 📝 Decisões Técnicas

1. **Por que dois backends?** — Desafio exige PHP e Node.js separados
2. **Por que MySQL compartilhado?** — Ambos acessam o mesmo banco, tabelas separadas
3. **Por que sem framework PHP?** — Demonstrar conhecimento de MVC puro
4. **Por que react-toastify?** — Feedback visual claro para o usuário
5. **Por que validação duplicada?** — Frontend para UX, backend para segurança
