/**
 * @fileoverview Pool de conexões MySQL para o backend Node.js.
 *
 * Utiliza a biblioteca mysql2/promise para criar um pool de conexões.
 * Pool é preferível a uma única conexão porque reutiliza conexões
 * abertas, suporta múltiplas requisições concorrentes e gerencia
 * automaticamente timeouts e reconexões.
 *
 * As configurações são lidas exclusivamente de variáveis de ambiente
 * definidas no arquivo .env (carregado pelo dotenv em index.js),
 * nunca expostas diretamente no código-fonte.
 *
 * @module db
 */
const mysql = require('mysql2/promise');
require('dotenv').config();

/**
 * Pool de conexões MySQL compartilhado por toda a aplicação.
 * Aceita até 10 conexões simultâneas (connectionLimit).
 *
 * @type {import('mysql2/promise').Pool}
 */
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASS || 'root',
  database: process.env.DB_NAME || 'clinica',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

module.exports = pool;
