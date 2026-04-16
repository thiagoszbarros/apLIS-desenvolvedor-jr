const mysql = require('mysql2/promise');

let pool;

async function getPool() {
  if (pool) return pool;

  const config = {
    host: process.env.MYSQL_HOST || 'mysql',
    port: Number(process.env.MYSQL_PORT) || 3306,
    database: process.env.MYSQL_DATABASE || 'aplis',
    user: process.env.MYSQL_USER || 'aplis',
    password: process.env.MYSQL_PASSWORD || 'aplis',
    waitForConnections: true,
    connectionLimit: 10,
    dateStrings: ['DATE'],
  };

  let lastError;
  for (let i = 0; i < 10; i++) {
    try {
      const candidate = mysql.createPool(config);
      const conn = await candidate.getConnection();
      conn.release();
      pool = candidate;
      return pool;
    } catch (err) {
      lastError = err;
      await new Promise((resolve) => setTimeout(resolve, 1000));
    }
  }
  throw new Error(`mysql connect failed after 10 tries: ${lastError?.message ?? ''}`);
}

function setPool(p) {
  pool = p;
}

function resetPool() {
  pool = undefined;
}

module.exports = { getPool, setPool, resetPool };
