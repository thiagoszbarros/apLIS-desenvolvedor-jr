# Clínica ApLIS - Teste Desenvolvedor Full Stack Júnior

Este repositório contém a solução para o desafio técnico de Desenvolvedor Full Stack Júnior. O projeto consiste em um sistema de gerenciamento para uma clínica, dividido em três camadas principais: um Frontend em React, um Backend em Node.js (Pacientes) e um Backend em PHP puro (Médicos).

## 🚀 Desafios Extras Concluídos

Além dos requisitos obrigatórios, os seguintes diferenciais foram implementados:
- **CRUD Completo:** Rotas de atualização (PUT) e exclusão (DELETE) implementadas nas duas APIs (Node.js e PHP) e integradas ao Frontend.
- **Internacionalização (i18n):** Sistema totalmente preparado para múltiplos idiomas (Português e Inglês). O Frontend envia o idioma selecionado via cabeçalho HTTP (`Accept-Language`), e os backends interceptam essa informação para retornar alertas traduzidos.

## 🛠️ Tecnologias Utilizadas

- **Frontend:** React, Vite, Tailwind CSS, Axios, React Router Dom, i18next, Lucide React.
- **Backend Node.js (Pacientes):** Express, MySQL2, Cors, Dotenv.
- **Backend PHP (Médicos):** PHP 8 (Puro/Vanilla), PDO.
- **Banco de Dados:** MySQL (via Docker).

## ⚙️ Como executar o projeto

Certifique-se de ter o Docker, Node.js e o PHP instalados em sua máquina.

### 1. Banco de Dados
Na raiz do projeto, inicie o container do banco de dados:
```bash
docker compose up -d
```

### 2. Backend PHP (Médicos - Porta 8000)
Em um novo terminal, acesse a pasta do PHP e inicie o servidor embutido:
```bash
cd backendphp
php -S localhost:8000
```

### 3. Backend Node.js (Pacientes - Porta 3001)
Em um novo terminal, acesse a pasta do Node, instale as dependências e inicie o servidor:
```bash
cd backendjs
npm install
npm run dev
```

### 4. Frontend React (Porta 5173)
Em um novo terminal, acesse a pasta do frontend, instale as dependências e inicie a aplicação:
```bash
cd app
npm install
npm run dev
```

Acesse a aplicação no navegador através do endereço fornecido pelo Vite (geralmente `http://localhost:5173`).
