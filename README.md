Teste Prático - Desenvolvedor Júnior (ApLIS)
Candidato: Enrico Santos Navajas

Este repositório contém a solução completa para o desafio Fullstack, englobando um Frontend em React (SPA) e dois Backends independentes (PHP e Node.js) compartilhando o mesmo banco de dados MySQL.

🚀 Tecnologias Utilizadas
Frontend: React (Vite), React Router DOM, Axios, i18next (Multi-idioma), CSS Customizado.

Backend Médicos: PHP 8+ (Puro, Arquitetura MVC, PDO, Roteador nativo).

Backend Pacientes: Node.js, Express, MySQL2.

Banco de Dados: MySQL.

⚙️ Como executar o projeto localmente
1. Banco de Dados
Importe o arquivo database.sql (disponível na raiz do repositório) em seu servidor MySQL.

Certifique-se de que as credenciais nos arquivos backendphp/src/Config/Database.php e backendjs/src/config/database.js correspondem ao seu ambiente local (padrão utilizado: root / sem senha).

2. Backend PHP (Médicos)
Abra um terminal, acesse a pasta e inicie o servidor:
cd backendphp/src
php -S localhost:8000 index.php

3. Backend Node.js (Pacientes)
Abra um segundo terminal, instale as dependências e inicie o servidor:
cd backendjs
npm install
node src/index.js

4. Frontend React
Abra um terceiro terminal, instale as dependências e rode a aplicação:
cd app
npm install
npm run dev
Acesse http://localhost:5173 no seu navegador.

✨ Diferenciais e Desafios Extras Implementados
CRUD Completo: Todas as operações finalizadas com sucesso através de Modais dinâmicos (SPA real, sem reload).

Multi-Idioma (i18n): Preparado para PT e EN. Tradução ocorre na interface e dinamicamente nas respostas das APIs REST via headers HTTP.

UX e Tratamento de Dados: Máscaras de formatação visual no frontend (ex: CPF), com higienização para salvar o dado puro no banco.

Segurança: Uso de Prepared Statements para prevenção de SQL Injection e tratamento nativo de CORS.