# Arquitetura do Sistema — Clínica Saúde

Este documento descreve a arquitetura técnica completa da aplicação, detalhando cada camada, os módulos principais, os padrões de projeto adotados e as decisões técnicas relevantes.

---

## Visão Geral

A aplicação segue uma arquitetura **multi-backend**, onde um único frontend React consome dois backends independentes que compartilham o mesmo banco de dados MySQL.

```
┌─────────────────────────────────────────────┐
│              Frontend React (Vite)           │
│            http://localhost:5173             │
│                                             │
│  ┌───────────────┐   ┌───────────────────┐  │
│  │   Medicos.jsx │   │   Pacientes.jsx   │  │
│  └──────┬────────┘   └────────┬──────────┘  │
│         │ apiPhp()            │ apiNode()    │
└─────────┼─────────────────────┼─────────────┘
          │                     │
          ▼                     ▼
┌──────────────────┐  ┌──────────────────────┐
│  Backend PHP     │  │  Backend Node.js     │
│  localhost:8000  │  │  localhost:3001      │
│  (Médicos)       │  │  (Pacientes)         │
└────────┬─────────┘  └──────────┬───────────┘
         │                       │
         └──────────┬────────────┘
                    ▼
         ┌─────────────────────┐
         │  MySQL (clinica DB) │
         │  tabelas:           │
         │  - medicos          │
         │  - pacientes        │
         └─────────────────────┘
```

---

## 1. Frontend React (`/app`)

### Padrão adotado
Componentes funcionais com hooks do React. Não há gerenciador de estado global (Redux/Zustand) — o estado é local a cada página, pois o escopo é simples e autocontido.

---

### `src/services/api.js`

**Tipo:** Módulo de serviço (Service Layer)

O único ponto de comunicação HTTP do frontend com os backends. Expõe duas funções assíncronas que encapsulam a Fetch API:

| Função | Destino | Propósito |
|---|---|---|
| `apiPhp(url, options)` | `localhost:8000/api/v1` | Toda comunicação com o backend PHP (médicos) |
| `apiNode(url, options)` | `localhost:3001/api/v1` | Toda comunicação com o backend Node.js (pacientes) |

**Comportamentos importantes:**
- Injeta automaticamente `Content-Type: application/json` em todas as requisições.
- Injeta o header `Accept-Language` com o idioma atual do usuário (lido do `localStorage`), permitindo que os backends respondam no idioma correto.
- Em caso de resposta HTTP não-OK (`response.ok === false`), extrai o campo `error` do JSON e lança um `Error` — garantindo tratamento uniforme nos componentes.

---

### `src/pages/Medicos.jsx`

**Tipo:** Componente de Página (Page Component)

Gerencia o CRUD completo de médicos. Estados internos controlam todos os aspectos da UI:

| Estado | Tipo | Propósito |
|---|---|---|
| `medicos` | `Array` | Lista de médicos carregados da API |
| `isModalOpen` | `Boolean` | Controla exibição do modal de criação/edição |
| `editingId` | `Number \| null` | `null` = criar novo, número = editar existente |
| `formData` | `Object` | Dados do formulário controlado (`nome`, `CRM`, `UFCRM`) |
| `errorMsg` | `String` | Mensagem de erro de validação exibida no modal |
| `networkError` | `Boolean` | Flag para exibir o banner de erro de conexão |
| `searchQuery` | `String` | Texto da barra de pesquisa |
| `confirmDeleteId` | `Number \| null` | ID do registro pendente de exclusão no modal de confirmação |

**Funções principais:**

| Função | Descrição |
|---|---|
| `loadMedicos()` | Busca médicos da API PHP; seta `networkError` se falhar |
| `handleOpenModal(medico?)` | Pré-preenche o form para edição ou limpa para criação |
| `handleSubmit(e)` | Valida form, chama POST ou PUT conforme `editingId` |
| `handleDelete(id)` | Armazena ID em `confirmDeleteId` (abre modal de confirmação) |
| `confirmDelete()` | Executa DELETE após confirmação no modal |
| `filteredMedicos` | Array derivado: filtra `medicos` em tempo real por `searchQuery` |

**Validações no `handleSubmit`:**
1. Nome: mínimo 3 caracteres
2. CRM: exatamente 6 dígitos numéricos (`/^\d+$/` + `length === 6`)
3. UFCRM: exatamente 2 caracteres (selecionado via dropdown)

---

### `src/pages/Pacientes.jsx`

**Tipo:** Componente de Página (Page Component)

Idêntico em estrutura ao `Medicos.jsx`, com as seguintes diferenças:

- Consome `apiNode` (backend Node.js)
- Campos extras: `dataNascimento` e `carteirinha`
- Usa o componente `<DatePicker>` (react-datepicker) ao invés de `<input type="date">`
- A data é armazenada internamente no formato `YYYY-MM-DD` (compatível com SQL) e exibida em `DD/MM/YYYY` via a função `formatToDDMMYYYY()`
- O locale do `DatePicker` é trocado dinamicamente via `i18n.language`

**Funções exclusivas:**

| Função | Descrição |
|---|---|
| `formatToDDMMYYYY(dateStr)` | Converte `YYYY-MM-DD` → `DD/MM/YYYY` para exibição |
| `handleDateChange(date)` | Converte objeto `Date` do react-datepicker para `YYYY-MM-DD` |
| `getSelectedDate(dateStr)` | Converte `YYYY-MM-DD` para objeto `Date` (prop `selected` do DatePicker) |

**Validações adicionais no `handleSubmit`:**
- Data de nascimento: não pode ser futura nem anterior a 1900
- CPF: exatamente 11 dígitos numéricos
- Carteirinha: somente dígitos numéricos

---

### `src/locales/`

**Tipo:** Dicionários de internacionalização (i18n)

Dois arquivos JSON (`pt/translation.json` e `en/translation.json`) indexam todas as strings da interface. Utilizados pelo hook `useTranslation()` do `react-i18next`.

Chaves disponíveis: `title_medicos`, `title_pacientes`, `button_new`, `table_*`, `modal_title_*`, `search_*`, `network_error`, `no_records`, `confirm_delete_*`.

---

## 2. Backend PHP (`/backendphp`) — Médicos

### Padrão adotado
MVC simplificado: `index.php` é o Front Controller (roteador), `MedicoController` é o Controller, `Database` é o Model/DAO.

---

### `src/index.php` — Front Controller / Roteador

Responsabilidades:
1. Carrega variáveis de ambiente do arquivo `.env` manualmente (sem Composer/biblioteca).
2. Define headers CORS (`Access-Control-Allow-*`) para permitir requisições do frontend.
3. Responde às requisições `OPTIONS` (preflight CORS) com status 200.
4. Usa `preg_match` para fazer o roteamento por expressões regulares:
   - `/api/v1/medicos` → métodos `index` (GET) e `store` (POST)
   - `/api/v1/medicos/{id}` → métodos `show` (GET), `update` (PUT), `destroy` (DELETE)
5. Serializa e envia a resposta JSON com o status HTTP correto.

---

### `src/Controllers/MedicoController.php`

**Tipo:** Controller (padrão MVC)

**Namespace:** `Controllers`

Gerencia o CRUD completo de médicos. Cada método retorna um array `['status' => int, 'data' => mixed]` que o roteador usa para montar a resposta HTTP.

| Método | HTTP | Rota | Descrição |
|---|---|---|---|
| `index()` | GET | `/medicos` | Retorna todos os médicos (SELECT *) |
| `show($id)` | GET | `/medicos/{id}` | Retorna um médico por ID |
| `store($data)` | POST | `/medicos` | Cria novo médico com validações |
| `update($id, $data)` | PUT | `/medicos/{id}` | Atualiza campos fornecidos (query dinâmica) |
| `destroy($id)` | DELETE | `/medicos/{id}` | Remove médico por ID |

**Validações no `store` e `update`:**
- CRM com exatamente 6 dígitos numéricos (via `preg_replace` + `strlen`)
- Unicidade do CRM verificada com `SELECT` antes do `INSERT`/`UPDATE`

---

### `src/config/Database.php`

**Tipo:** Classe utilitária — Padrão Singleton

**Namespace:** `Config`

Implementa o padrão **Singleton** para garantir que apenas uma conexão PDO seja criada durante o ciclo de vida da requisição. A instância é armazenada na propriedade estática `$connection`.

**Configurações da conexão:**
- Lidas de variáveis de ambiente (`DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASS`)
- Modo de erro: `PDO::ERRMODE_EXCEPTION` (lança exceções em vez de retornar `false`)
- Fetch mode padrão: `PDO::FETCH_ASSOC` (arrays associativos)

---

## 3. Backend Node.js (`/backendjs`) — Pacientes

### Padrão adotado
MVC com Express: `index.js` é o servidor, `routes.js` define as rotas, `PacienteController.js` é o controller, `db.js` é o pool de conexão.

---

### `src/index.js` — Servidor Express

Ponto de entrada. Registra middlewares na ordem correta:
1. `cors()` — permite requisições do frontend (porta 5173)
2. `express.json()` — habilita parse do body JSON
3. `routes` montado em `/api/v1`
4. Handler 404 para rotas não mapeadas

---

### `src/routes.js`

**Tipo:** Router Express

Mapeia os 5 verbos REST para os métodos do `PacienteController`. Montado em `/api/v1` pelo `index.js`, resultando em URLs como `GET /api/v1/pacientes`.

---

### `src/controllers/PacienteController.js`

**Tipo:** Controller (padrão MVC)

Classe com 5 métodos `async` que mapeiam 1:1 às rotas:

| Método | HTTP | Rota | Descrição |
|---|---|---|---|
| `index` | GET | `/pacientes` | Lista todos, normaliza datas |
| `show` | GET | `/pacientes/:id` | Busca por ID, normaliza data |
| `store` | POST | `/pacientes` | Cria com validação de unicidade |
| `update` | PUT | `/pacientes/:id` | Atualiza campos dinamicamente |
| `destroy` | DELETE | `/pacientes/:id` | Remove com verificação de existência |

**Normalização de datas:** O driver `mysql2` retorna campos `DATE` como objetos JavaScript `Date`. O método `.toISOString().split('T')[0]` converte para string `YYYY-MM-DD` antes de enviar ao frontend.

**Unicidade:** Tanto no `store` quanto no `update`, é feita uma consulta prévia para verificar se CPF ou Carteirinha já existem. No `update`, o próprio registro em edição é excluído da verificação via `AND id != ?`.

---

### `src/db.js`

**Tipo:** Módulo de conexão — Pool MySQL

Cria e exporta um pool de conexões `mysql2/promise`. Vantagens do pool sobre uma única conexão:
- **Reutilização:** conexões já abertas são reaproveitadas
- **Concorrência:** até 10 conexões simultâneas (`connectionLimit: 10`)
- **Resiliência:** gerencia automaticamente reconexões

Todas as queries no controller são feitas com `await db.query(sql, params)`, que usa prepared statements automaticamente, prevenindo SQL injection.

---

### `src/i18n.js`

**Tipo:** Utilitário de internacionalização

Exporta a função `t(req, key)` que:
1. Lê o header `Accept-Language` da requisição
2. Detecta o idioma (`en` ou `pt`)
3. Retorna a string traduzida do dicionário `translations`

O frontend envia este header automaticamente via `api.js` com o valor armazenado no `localStorage` pelo `react-i18next`.

---

## 4. Banco de dados

### Tabela `medicos`

| Coluna | Tipo | Restrições |
|---|---|---|
| `id` | INT | AUTO_INCREMENT, PRIMARY KEY |
| `nome` | VARCHAR(255) | NOT NULL |
| `CRM` | VARCHAR(20) | NOT NULL |
| `UFCRM` | VARCHAR(2) | NOT NULL |

### Tabela `pacientes`

| Coluna | Tipo | Restrições |
|---|---|---|
| `id` | INT | AUTO_INCREMENT, PRIMARY KEY |
| `nome` | VARCHAR(255) | NOT NULL |
| `dataNascimento` | DATE | NOT NULL |
| `carteirinha` | VARCHAR(50) | NOT NULL |
| `cpf` | VARCHAR(14) | NOT NULL |

---

## 5. Fluxo de uma requisição típica

**Exemplo: criar um novo médico**

```
Usuário preenche form → handleSubmit() valida localmente
    → apiPhp('/medicos', { method: 'POST', body: JSON })
        → fetch() com headers (Content-Type, Accept-Language)
            → PHP index.php recebe POST /api/v1/medicos
                → MedicoController::store($data)
                    → Database::getConnection() (Singleton PDO)
                        → Valida CRM (6 dígitos)
                        → SELECT verifica unicidade do CRM
                        → INSERT INTO medicos
                    → retorna ['status' => 201, 'data' => 'Médico criado com sucesso']
                → index.php: http_response_code(201); echo json_encode(data)
            → apiPhp() recebe resposta OK, retorna JSON
        → handleSubmit() chama loadMedicos() e fecha modal
    → tabela atualizada na tela
```

---

## 6. Decisões técnicas

| Decisão | Justificativa |
|---|---|
| Dois backends separados | Requisito do desafio: separação de responsabilidades por tecnologia |
| PDO com Prepared Statements | Prevenção de SQL Injection no PHP |
| mysql2/promise com Pool | Performance e segurança no Node.js |
| Singleton no Database.php | Evita múltiplas conexões por requisição PHP |
| Estado local no React | Escopo simples não justifica gerenciador global |
| react-datepicker | Seletor de data totalmente customizável e internacionalizado |
| react-i18next | Padrão de mercado para i18n em React; integra com `Accept-Language` |
| Validação dupla (front + back) | Frontend valida para UX; backend valida para segurança |
