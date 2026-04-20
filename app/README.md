# Frontend - Clínica Medical App

Frontend React para gerenciamento de clínicas com suporte a médicos e pacientes.

## 🚀 Características

- ✅ Interface responsiva com Tailwind CSS e Shadcn/ui
- ✅ Suporte a múltiplos idiomas (Português e Inglês)
- ✅ Consumo de duas APIs independentes (Médicos e Pacientes)
- ✅ Operações CRUD completas
- ✅ Sidebar de navegação intuitiva
- ✅ Gerenciamento de formulários

## 📦 Dependências

- React 19.2.5
- Vite 8.0.9
- Tailwind CSS 3.3.6
- Shadcn/ui (Radix UI)
- Axios
- i18next
- React Icons

## 🔧 Instalação

1. Clone o repositório
2. Instale as dependências:
```bash
npm install
```

3. Configure as variáveis de ambiente:
```bash
cp .env.example .env
```

4. Edite o arquivo `.env` com as URLs corretas das suas APIs:
```
VITE_API_MEDICOS_URL=http://localhost:8000
VITE_API_PACIENTES_URL=http://localhost:3000
```

## 🏃 Desenvolvimento

Para iniciar o servidor de desenvolvimento:

```bash
npm run dev
```

A aplicação estará disponível em `http://localhost:5173`

## 🏗️ Build

Para criar uma build de produção:

```bash
npm run build
```

## 📁 Estrutura do Projeto

```
src/
├── components/         # Componentes React reutilizáveis
│   ├── Button.jsx
│   ├── Input.jsx
│   ├── Dialog.jsx
│   ├── Sidebar.jsx
│   ├── FormMedico.jsx
│   ├── FormPaciente.jsx
│   ├── ListaMedicos.jsx
│   └── ListaPacientes.jsx
├── services/          # Serviços de API
│   ├── api.js         # Configuração do Axios
│   ├── medicos.js     # Endpoints de médicos
│   └── pacientes.js   # Endpoints de pacientes
├── i18n/              # Configuração de internacionalização
│   ├── i18n.js
│   └── locales/       # Arquivos de tradução
│       ├── pt-BR.json
│       └── en-US.json
├── utils/             # Funções utilitárias
│   └── cn.js
├── App.jsx
├── main.jsx
└── index.css
```

## 🌍 Internacionalização

A aplicação suporta português (pt-BR) e inglês (en-US). Para adicionar novo idioma:

1. Crie um arquivo JSON em `src/i18n/locales/`
2. Importe no arquivo `src/i18n/i18n.js`
3. Adicione ao objeto `resources`

## 🔌 Endpoints Esperados

### Médicos (Backend PHP)
- `GET /api/v1/medicos` - Listar médicos
- `POST /api/v1/medicos` - Criar médico
- `PUT /api/v1/medicos/:id` - Atualizar médico
- `DELETE /api/v1/medicos/:id` - Deletar médico
- `GET /api/v1/medicos/:id` - Obter médico

### Pacientes (Backend Node.js)
- `GET /api/v1/pacientes` - Listar pacientes
- `POST /api/v1/pacientes` - Criar paciente
- `PUT /api/v1/pacientes/:id` - Atualizar paciente
- `DELETE /api/v1/pacientes/:id` - Deletar paciente
- `GET /api/v1/pacientes/:id` - Obter paciente

## 📝 Estrutura de Dados

### Médico
```json
{
  "id": 1,
  "nome": "Ricardo Ribeiro",
  "CRM": "123456",
  "UFCRM": "CE"
}
```

### Paciente
```json
{
  "id": 1,
  "nome": "Ricardo Ribeiro",
  "dataNascimento": "2026-01-01",
  "carteirinha": "123456",
  "cpf": "12345678909"
}
```

## 🎨 Componentes UI

### Button
Componente de botão customizado com Tailwind CSS.

### Input
Campo de entrada customizado com validação.

### Dialog
Modal customizado usando Radix UI.

### Sidebar
Navegação lateral com menu de abas.

## 📱 Responsividade

A aplicação é totalmente responsiva e funciona em dispositivos desktop, tablet e mobile.

## 🐛 Tratamento de Erros

Todos os serviços possuem tratamento de erros integrado com feedback ao usuário.

## 📄 Licença

MIT
