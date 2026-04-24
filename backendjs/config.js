// Database Configuration
export const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASS || '',
  database: process.env.DB_NAME || 'aplisdb',
  port: process.env.DB_PORT || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
};

// API Configuration
export const apiConfig = {
  version: 'v1',
  port: process.env.PORT || 8001,
  corsOrigin: process.env.CORS_ORIGIN || '*'
};
