import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'
import mysql from 'mysql2/promise'

const here = dirname(fileURLToPath(import.meta.url))
const databaseDir = process.env.DATABASE_SQL_DIR || resolve(here, '../../../database')
const schemaPath = resolve(databaseDir, 'schema.sql')
const seedPath = resolve(databaseDir, 'seed.sql')

export default async function globalSetup() {
  const schemaSql = readFileSync(schemaPath, 'utf8')
  const seedSql = readFileSync(seedPath, 'utf8')

  const host = process.env.MYSQL_HOST || 'localhost'
  const port = Number(process.env.MYSQL_PORT) || 3306
  const user = process.env.MYSQL_USER || 'aplis'
  const password = process.env.MYSQL_PASSWORD || 'aplis'
  const rootPassword = process.env.MYSQL_ROOT_PASSWORD || 'root'
  const database = process.env.MYSQL_DATABASE_TEST || 'aplis_test'

  // garante que o DB de teste exista e que o user da app tenha privilégios nele,
  // mesmo em volumes MySQL antigos que não rodaram o init.sql atualizado
  const bootstrap = await mysql.createConnection({
    host,
    port,
    user: 'root',
    password: rootPassword,
    multipleStatements: true,
  })
  try {
    await bootstrap.query(
      `CREATE DATABASE IF NOT EXISTS \`${database}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`,
    )
    await bootstrap.query(`GRANT ALL PRIVILEGES ON \`${database}\`.* TO '${user}'@'%'`)
    await bootstrap.query('FLUSH PRIVILEGES')
  } finally {
    await bootstrap.end()
  }

  const conn = await mysql.createConnection({
    host,
    port,
    user,
    password,
    database,
    multipleStatements: true,
  })
  try {
    await conn.query(schemaSql)
    await conn.query(seedSql)
  } finally {
    await conn.end()
  }
}
