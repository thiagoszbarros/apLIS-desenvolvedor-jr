# 📚 Documentação do Projeto

Desafio Fullstack — PHP + Node.js + React + MySQL

## 📖 Índice

| Documento | Descrição |
|-----------|-----------|
| [Primeiros Passos](getting-started.md) | Como configurar e executar o projeto |
| [API Reference](api.md) | Endpoints, requisições e respostas |
| [Arquitetura](architecture.md) | Estrutura, padrões e decisões técnicas |
| [Validação](validation.md) | Regras de validação frontend e backend |
| [Internacionalização](i18n.md) | Como funciona o suporte multi-idioma |

## 🏗️ Visão Geral

Aplicação fullstack com **arquitetura MVC** que gerencia cadastros de **médicos** e **pacientes**, com:

- **Frontend:** React + Vite
- **Backend PHP:** MVC puro com PDO (API de Médicos)
- **Backend Node.js:** Express + mysql2 (API de Pacientes)
- **Banco de Dados:** MySQL 8.0
- **UI:** react-toastify para notificações, CSS custom responsivo
- **i18n:** Português e Inglês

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

Acesse **http://localhost:5173** no navegador.
