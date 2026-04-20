# apLIS — Teste Técnico Fullstack

SPA em **React** consumindo dois backends independentes (**PHP** e **Node.js**) com banco **MySQL compartilhado**.
Suporte a **i18n (PT/EN) ponta a ponta**.
Tudo orquestrado via **Docker Compose**.

---

## 🚀 Como rodar

### ✔️ Usando Make (recomendado)

```bash
git clone <url-do-fork>
cd apLIS-desenvolvedor
make up
```

Para parar:

```bash
make down
```

Ver outros comandos:

```bash
make help
```

---

### ✔️ Usando Docker Compose (direto)

```bash
cp .env.example .env
docker compose up --build -d
```

Verificar status:

```bash
docker compose ps
```

Parar:

```bash
docker compose down
```

---

## 🌐 Acessos

* Frontend: [http://localhost:5173](http://localhost:5173)
* API Médicos (PHP): [http://localhost:8080/api/v1/medicos](http://localhost:8080/api/v1/medicos)
* API Pacientes (Node): [http://localhost:3000/api/v1/pacientes](http://localhost:3000/api/v1/pacientes)
* MySQL: `localhost:3306`

---

## 🧱 Stack

| Camada       | Tecnologias                                                    |
| ------------ | -------------------------------------------------------------- |
| Frontend     | React 19, Vite, TanStack Query, React Hook Form + Zod, i18next |
| Backend PHP  | PHP 8.3 (vanilla), PDO, Pest                                   |
| Backend Node | Node 20, Express 5, mysql2, Zod, Vitest                        |
| Banco        | MySQL 8                                                        |
| Infra        | Docker Compose, Makefile, GitHub Actions                       |
| E2E          | Playwright                                                     |

---

## 🏗️ Arquitetura

```
Browser (React SPA)
        │
        ▼
 ┌──────────────┐      ┌──────────────┐
 │  PHP API     │      │  Node API    │
 │  /medicos    │      │  /pacientes  │
 └──────┬───────┘      └──────┬───────┘
        └──────────┬──────────┘
                   ▼
               MySQL
```

* 4 containers isolados
* Healthchecks em todos
* `depends_on: service_healthy`
* Containers rodando como **non-root**

---

## 🌍 Internacionalização (i18n)

Fluxo único entre frontend e backends:

1. Frontend altera idioma via `react-i18next`
2. Axios envia `Accept-Language` automaticamente
3. Backends respondem no idioma solicitado:

   * **PHP**: translator custom
   * **Node**: tradução via JSON
4. Mensagens já chegam traduzidas para o frontend

✔️ Resultado: UI + API sincronizadas no idioma
✔️ Validado por teste E2E

---

## 🧪 Testes

### Testes Unitários e de Integração

Com a aplicação rodando (`make up`), execute:

```bash
make test-unit
```

Isso roda em sequência via `docker compose exec`:
- **Frontend** — Vitest + RTL (happy-dom)
- **Backend Node** — Vitest + Testcontainers (sobe um MySQL efêmero via socket do Docker)
- **Backend PHP** — Pest com SQLite in-memory

> ⚠️ O serviço `backendjs` precisa ter acesso ao socket do Docker (`/var/run/docker.sock`) para que o Testcontainers funcione. Isso já está configurado no `docker-compose.yml`.

---

### Testes E2E (Playwright)

Os testes E2E rodam o Playwright **no host** (fora do Docker) contra o stack `--profile test` que sobe em portas separadas. Por isso exigem uma preparação inicial:

#### Pré-requisitos (apenas na primeira vez)

```bash
# 1. Instalar dependências do app no host (inclui @playwright/test)
cd app && npm ci

# 2. Baixar o browser Chromium do Playwright
npx playwright install chromium

# 3. Instalar dependências de sistema do Chromium (libgbm, libnss3, etc.)
#    Necessário no Linux/WSL — requer sudo
npx playwright install-deps chromium
```

#### Executar

```bash
# A partir da raiz do projeto:
make test-e2e
```

O `make test-e2e` sobe automaticamente o stack de teste e então executa `npx playwright test` dentro de `app/`.

#### Rodar tudo (unitários + E2E)

```bash
make test
```

---

### Referência rápida

| Comando          | Descrição                                                        |
| ---------------- | ---------------------------------------------------------------- |
| `make test-unit` | Vitest (frontend + Node + Testcontainers) + Pest (PHP)           |
| `make test-e2e`  | Playwright — 3 specs: médico, paciente, i18n                     |
| `make test`      | Os dois acima em sequência                                       |



## 🔌 Endpoints

### 📌 Médicos (PHP)

Base: `http://localhost:8080`

* `GET /api/v1/medicos`
* `GET /api/v1/medicos/:id`
* `POST /api/v1/medicos`
* `PUT /api/v1/medicos/:id`
* `DELETE /api/v1/medicos/:id`

---

### 📌 Pacientes (Node)

Base: `http://localhost:3000`

* `GET /api/v1/pacientes`
* `GET /api/v1/pacientes/:id`
* `POST /api/v1/pacientes`
* `PUT /api/v1/pacientes/:id`
* `DELETE /api/v1/pacientes/:id`

---

## ⚖️ Decisões Técnicas

* **CSS puro** → menor complexidade
* **PHP sem framework** → aderência ao teste
* **JS em todo stack** → consistência
* **Testcontainers só no Node** → leveza no PHP
* **Erro padronizado** → `{ error: { code, message, details } }`
* **Sem autenticação/ORM/migrations** → fora do escopo

---

## ✅ Diferenciais

* i18n completo (frontend + backend)
* Testes unitários + E2E
* Docker pronto para rodar
* Estrutura clara e desacoplada
* CRUD completo (além do mínimo)

---

Se quiser, posso te mandar uma versão ainda mais **“nível empresa” (README que impressiona recrutador)** com:

* badges (build passing, coverage)
* GIF demo
* seção “como avaliar o teste”
* checklist de requisitos atendidos

Isso aqui já está bom — mas dá pra deixar **nível senior candidate** fácil 😄
