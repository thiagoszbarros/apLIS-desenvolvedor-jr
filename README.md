# apLIS — Teste Técnico Fullstack

SPA React consumindo dois backends (PHP para médicos, Node para pacientes) contra um MySQL compartilhado. i18n PT/EN ponta a ponta. Tudo orquestrado por `docker compose`.

## Quickstart

```bash
git clone <url-do-fork>
cd apLIS-desenvolvedor
make up       # ou: docker compose up --build -d
```

Depois:

- Frontend: <http://localhost:5173>
- API médicos (PHP): <http://localhost:8080/api/v1/medicos>
- API pacientes (Node): <http://localhost:3000/api/v1/pacientes>
- MySQL: `localhost:3306` (usuário/senha em `.env.example`)

Derruba com `make down`. Alvos disponíveis em `make help`.

## Stack

| Camada         | Tecnologia                                                                                           |
| -------------- | ---------------------------------------------------------------------------------------------------- |
| Frontend       | React 19 + Vite 8 (JS puro), CSS puro, TanStack Query 5, react-router-dom 6, react-hook-form + Zod, react-i18next, sonner |
| API médicos    | PHP 8.3 vanilla (sem framework), PDO, i18n manual, Pest                                              |
| API pacientes  | Node 20 + Express 5, `mysql2/promise`, Zod, i18n manual, Vitest + `@testcontainers/mysql`            |
| Banco          | MySQL 8.0 (schema e seeds em `database/init.sql`)                                                    |
| Infra          | Docker Compose, Makefile, GitHub Actions, devcontainer                                               |
| Testes E2E     | Playwright (Chromium) embutido no frontend                                                           |

## Arquitetura

```
              ┌───────────────────┐
 Browser ────▶│   app : 5173      │  React SPA (CSS puro)
              └─────────┬─────────┘
                        │  Accept-Language
        ┌───────────────┼────────────────┐
        ▼                                ▼
 ┌──────────────┐                ┌──────────────┐
 │ backendphp   │                │ backendjs    │
 │ :8080        │                │ :3000        │
 │ /api/v1/     │                │ /api/v1/     │
 │   medicos    │                │   pacientes  │
 └──────┬───────┘                └──────┬───────┘
        │                               │
        └──────────────┬────────────────┘
                       ▼
               ┌───────────────┐
               │ mysql : 3306  │
               │ schema: aplis │
               └───────────────┘
```

4 contêineres, healthchecks em todos, `depends_on: service_healthy`. Os Dockerfiles são multi-stage e rodam como usuário não-root.

## Como o i18n foi resolvido

Fluxo único compartilhado entre frontend e ambos os backends:

1. O toggle PT/EN na sidebar chama `i18n.changeLanguage(lang)` do `react-i18next`.
2. O interceptor de request do Axios lê `i18n.language` a cada chamada e injeta `Accept-Language`.
3. Cada backend escolhe o locale da resposta pelo header:
   - **PHP** — classe `Translator` invocável em `backendphp/src/Services/Translator.php` com bundles flat em `src/Services/Lang/{pt-BR,en}.php`.
   - **Node** — translator simples em `backendjs/src/services/translations.js` (retorna `en` se o header começar com `en`, senão `pt-BR`) com bundles JSON em `src/services/locales/`.
4. Mensagens de sucesso, erro de validação e conflito (409) voltam traduzidas e vão direto pro toast no frontend.

Resultado: trocar o idioma muda **toda** a UI e também o que vem das APIs. O teste `app/tests/e2e/i18n.spec.js` prova isso ponta a ponta.

## Como rodar testes

Com o stack de pé (`make up`):

| Comando                                       | O que cobre                                                                      |
| --------------------------------------------- | -------------------------------------------------------------------------------- |
| `make test-unit`                              | Vitest (frontend + Node com Testcontainers) + Pest (PHP)                         |
| `make test-e2e`                               | Playwright — 3 specs: cadastro médico, cadastro paciente, i18n                   |
| `make test`                                   | Os dois acima em sequência                                                       |
| `cd app && npm test`                          | Só frontend unit (Vitest + RTL + happy-dom)                                      |
| `cd backendjs && npm test`                    | Só backend Node (Vitest + `@testcontainers/mysql` subindo MySQL efêmero via supertest) |
| `cd backendphp && vendor/bin/pest`            | Só backend PHP (Pest com SQLite in-memory)                                       |

O CI (`.github/workflows/ci.yml`) roda lint, os três conjuntos de testes em paralelo e o E2E contra o compose subido na própria pipeline.

## Decisões e trade-offs

- **CSS puro**, sem Tailwind/shadcn. Menor superfície de dependências, código familiar a qualquer júnior; design system concentrado em `app/src/index.css`.
- **PHP vanilla** sem framework nem router library — roteamento por regex em `public/index.php`. Reflete o perfil "scripts de página / backend tradicional" descrito na vaga.
- **Testcontainers só no Node.** A cobertura integrada do PHP fica por conta do Playwright contra o stack real (evita dev-deps pesadas do Testcontainers PHP).
- **JavaScript puro em todo lugar** (frontend, Node, testes, E2E). Edital exige JS no Node; mantive consistência total em vez de misturar com TypeScript.
- **CRUD completo** em ambos os backends e no frontend (inclui PUT, DELETE e dialog de confirmação de exclusão), excedendo o mínimo do enunciado.
- **Envelope de erro idêntico** entre PHP e Node (`{ error: { code, message, details } }`). O frontend tem um caminho único pra tratar erros de validação e conflitos.
- **Tradução `CRM`/`UFCRM` ↔ `crm`/`ufCrm`** na camada de serviço do frontend. O backend PHP mantém as chaves em maiúsculo exigidas pelo enunciado; a SPA fica em camelCase.
- **Sem autenticação, ORM, migrations versionadas, observabilidade distribuída.** Fora do escopo do teste.

## Endpoints

### Médicos — PHP — `http://localhost:8080`

| Método | Rota                     | Descrição                                   |
| ------ | ------------------------ | ------------------------------------------- |
| GET    | `/api/v1/medicos`        | Lista todos os médicos                      |
| GET    | `/api/v1/medicos/:id`    | Busca um médico                             |
| POST   | `/api/v1/medicos`        | Cria médico (`{ nome, CRM, UFCRM }`)        |
| PUT    | `/api/v1/medicos/:id`    | Atualiza médico                             |
| DELETE | `/api/v1/medicos/:id`    | Remove médico                               |
| GET    | `/health`                | Healthcheck                                 |

### Pacientes — Node — `http://localhost:3000`

| Método | Rota                      | Descrição                                                      |
| ------ | ------------------------- | -------------------------------------------------------------- |
| GET    | `/api/v1/pacientes`       | Lista todos os pacientes                                       |
| GET    | `/api/v1/pacientes/:id`   | Busca um paciente                                              |
| POST   | `/api/v1/pacientes`       | Cria paciente (`{ nome, dataNascimento, carteirinha, cpf }`)   |
| PUT    | `/api/v1/pacientes/:id`   | Atualiza paciente                                              |
| DELETE | `/api/v1/pacientes/:id`   | Remove paciente                                                |
| GET    | `/health`                 | Healthcheck                                                    |

Ambos respeitam `Accept-Language: pt-BR` (default) ou `en`.
