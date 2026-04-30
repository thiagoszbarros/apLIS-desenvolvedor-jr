import mysql from 'mysql2/promise';
import { dbConfig } from '../config.js';

let pool;

export async function initDatabase() {
  try {
    pool = await mysql.createPool(dbConfig);
    console.log('Database connected successfully');
    
    // Create pacientes table if not exists
    await createPacientesTable();
  } catch (error) {
    console.error('Database connection error:', error);
    throw error;
  }
}

export async function createPacientesTable() {
  const connection = await pool.getConnection();
  try {
    const sql = `
      CREATE TABLE IF NOT EXISTS pacientes (
        id INT AUTO_INCREMENT PRIMARY KEY,
        nome VARCHAR(255) NOT NULL,
        dataNascimento DATE NOT NULL,
        carteirinha VARCHAR(255) NOT NULL UNIQUE,
        cpf VARCHAR(11) NOT NULL UNIQUE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `;
    
    await connection.query(sql);
    console.log('Pacientes table created or already exists');
  } catch (error) {
    console.error('Error creating pacientes table:', error);
    throw error;
  } finally {
    connection.release();
  }
}

export function getPool() {
  return pool;
}

export async function query(sql, values = []) {
  const connection = await pool.getConnection();
  try {
    const [results] = await connection.query(sql, values);
    return results;
  } finally {
    connection.release();
  }
}
