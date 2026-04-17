const mysql = require('mysql2/promise');

let pool;

function getPool() {
  if (pool) return pool;
  pool = mysql.createPool({
    host: process.env.MYSQL_HOST || 'mysql',
    port: Number(process.env.MYSQL_PORT) || 3306,
    database: process.env.MYSQL_DATABASE || 'aplis',
    user: process.env.MYSQL_USER || 'aplis',
    password: process.env.MYSQL_PASSWORD || 'aplis',
    connectionLimit: 10,
    dateStrings: ['DATE'],
  });
  return pool;
}

module.exports = {
  query: (...args) => getPool().query(...args),
  setPool: (p) => { pool = p; },
};
