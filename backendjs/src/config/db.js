const mysql = require('mysql2/promise');
require('dotenv').config();

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Teste rápido para garantir que conectou ao iniciar
pool.getConnection()
    .then(connection => {
        console.log('✅ Banco de dados conectado com sucesso (Node.js)!');
        connection.release();
    })
    .catch(err => {
        console.error('❌ Erro ao conectar no banco:', err.message);
    });

module.exports = pool;