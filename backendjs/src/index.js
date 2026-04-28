/**
 * @fileoverview Ponto de entrada do backend Node.js (Clínica Saúde — Pacientes).
 *
 * Configura e inicializa o servidor Express com os middlewares essenciais
 * (CORS e JSON parser) e monta o roteador principal em '/api/v1'.
 * A porta padrão é 3001, mas pode ser sobrescrita pela variável de ambiente PORT.
 *
 * Middlewares registrados (em ordem de execução):
 *   1. cors()          — Permite requisições cross-origin (do frontend React).
 *   2. express.json()  — Faz o parse do corpo JSON das requisições.
 *   3. routes          — Roteador com endpoints de pacientes.
 *   4. Handler 404     — Responde JSON para rotas não mapeadas.
 */
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const routes = require('./routes');

const app = express();
const port = process.env.PORT || 3001;

// ── Middlewares ───────────────────────────────────────────────────────────────
/** Habilita requisições de origens diferentes (necessário para o frontend Vite) */
app.use(cors({
  origin: 'http://localhost:5173'
}));
/** Habilita leitura do corpo de requisições JSON */
app.use(express.json());

// ── Rotas ─────────────────────────────────────────────────────────────────────
/** Todas as rotas da API são prefixadas com /api/v1 */
app.use('/api/v1', routes);

// ── Handler para rotas não encontradas ───────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// ── Inicia o servidor ─────────────────────────────────────────────────────────
app.listen(port, () => {
  console.log(`Backend Node.js rodando na porta ${port}`);
});
