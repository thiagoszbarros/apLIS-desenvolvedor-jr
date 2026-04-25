# 🏥 Sistema de Saúde - Fullstack

Aplicação fullstack simples para gerenciamento de **Médicos** e **Pacientes**, desenvolvida como parte de um teste técnico. O projeto é composto por:

- Frontend em **React (SPA)**
- Backend em **PHP**
- Backend em **Node.js**
- Banco de dados **MySQL compartilhado**

## ⚙️ Como Executar o Projeto

### 1. Configurar variáveis de ambiente

Copie os arquivos .env.example para .env:

```sh
cp backendphp/.env.example backendphp/.env
cp backendjs/.env.example backendjs/.env
```

### 2. Banco de dados

```bash
mysql -u root -p < database/schema.sql
mysql -u root -p < database/seed.sql
```

### 3. Backend PHP

```bash
cd backendphp
composer install
php -S localhost:8000 router.php
```

### 4. Backend Node.js

```bash
cd backendjs
npm install
npm run dev
```

### 4. Frontend

```bash
cd app
npm install
npm run dev
```

## 🚀 Tecnologias Utilizadas

### Frontend

- React + Vite
- Tailwind CSS
- Fetch API

### Backend PHP

- PHP 8+
- PDO
- Arquitetura em camadas (Controller, Service, Repository)

### Backend Node.js

- Node.js + Express
- MySQL2 (pool de conexões)
- Estrutura modular (Controller, Service, Repository)

### Banco de Dados

- MySQL
- Scripts de criação (`schema.sql`)
- Seed de dados (`seed.sql`)

## 📂 Estrutura do Projeto

```
/app           -> Frontend (React)
/backendphp    -> API de médicos
/backendjs     -> API de pacientes
/database      -> Scripts SQL
```

## 🔗 Endpoints da API

### Médicos (PHP)

- `GET /api/v1/medicos`
- `POST /api/v1/medicos`
- `PUT /api/v1/medicos/{id}`
- `DELETE /api/v1/medicos/{id}`

### Pacientes (Node.js)

- `GET /api/v1/pacientes`
- `POST /api/v1/pacientes`
- `PUT /api/v1/pacientes/{id}`
- `DELETE /api/v1/pacientes/{id}`

## Funcionalidades

- Listagem de médicos e pacientes
- Cadastro de novos registros
- Edição de registros existentes
- Exclusão de registros
- Interface com sidebar de navegação
- Integração entre dois backends independentes

## Considerações Finais

O projeto foi desenvolvido com foco em:

- Clareza de código
- Simplicidade
- Boas práticas
- Funcionamento ponta a ponta

Evitei adicionar complexidade desnecessária, priorizando uma solução direta, funcional e fácil de avaliar.

## 👨‍💻 Autor

Desenvolvido como teste técnico.
