# apLIS — Desenvolvedor Jr

Aplicação fullstack composta por um frontend em React, um backend em PHP (médicos) e um backend em Node.js (pacientes), todos compartilhando um banco de dados MySQL.

## Tecnologias

- **Frontend:** React (Vite)
- **Backend PHP:** PHP built-in server
- **Backend Node:** Node.js
- **Banco de dados:** MySQL

## Pré-requisitos

- Node.js
- PHP
- MySQL rodando localmente

## Instalação

### 1. Instale as dependências

```bash
npm run install:all
```

### 2. Configure as variáveis de ambiente

Copia os arquivos `.env.example` de cada backend para `.env` e preencha com suas credenciais:

```bash
npm run env:setup
```

> Edite `backendphp/.env` e `backendjs/.env` com os dados do seu banco MySQL.

### 3. Rode as migrations

Cria o banco de dados e as tabelas necessárias:

```bash
npm run migrate
```

> O comando `npm run setup` permite que você realize os passos 2 e 3 em um único comando.

### 4. Inicie a aplicação

```bash
npm run dev
```

## Serviços

| Serviço        | URL                   |
| -------------- | --------------------- |
| Frontend React | http://localhost:5173 |
| Backend PHP    | http://localhost:8000 |
| Backend Node   | http://localhost:3000 |

## Scripts disponíveis

| Comando                   | Descrição                                           |
| --------------------------| --------------------------------------------------- |
| `npm run install:all`     | Inicia os três serviços simultaneamente             |
| `npm run dev`             | Inicia os três serviços simultaneamente             |
| `npm run setup`           | Configura envs e roda migrations (setup completo)   |
| `npm run migrate`         | Roda as migrations dos dois backends                |
| `npm run env:setup`       | Copia os arquivos `.env.example` para `.env`        |
