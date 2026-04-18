const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

async function migrate() {
    const bootstrap = await mysql.createConnection({
        host: process.env.DB_HOST,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        multipleStatements: true,
    });

    await bootstrap.query(`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME}\`
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`);

    await bootstrap.end();

    const connection = await mysql.createConnection({
        host: process.env.DB_HOST,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,
        multipleStatements: true,
    });

    const migrationsDir = path.join(__dirname, '/../migrations');
    const files = fs.readdirSync(migrationsDir)
        .filter(f => f.endsWith('.sql'))
        .sort();

    for (const file of files) {
        const sql = fs.readFileSync(path.join(migrationsDir, file), 'utf8');
        console.log(`Rodando ${file}...`);
        await connection.query(sql);
        console.log(`✓ ${file} concluída`);
    }

    await connection.end();
    console.log('Todas as migrations concluídas!');
}

migrate();