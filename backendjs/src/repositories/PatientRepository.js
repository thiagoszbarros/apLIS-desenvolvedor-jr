const db = require('../config/db');

class PatientRepository {
  async findAll(page, limit) {
    const offset = (page - 1) * limit;

    const [rows] = await db.query(
      'SELECT id, nome, dataNascimento, carteirinha, cpf FROM pacientes ORDER BY created_at DESC LIMIT ? OFFSET ?',
      [limit, offset]
    );

    const [[{ total }]] = await db.query('SELECT COUNT(*) as total FROM pacientes');

    return {
      data: rows,
      pagination: {
        total: parseInt(total),
        page: parseInt(page),
        limit: parseInt(limit),
        total_pages: Math.ceil(total / limit)
      }
    };
  }

  async create(patientData) {
    const { nome, dataNascimento, carteirinha, cpf } = patientData;
    const [result] = await db.query(
      'INSERT INTO pacientes (nome, dataNascimento, carteirinha, cpf) VALUES (?, ?, ?, ?)',
      [nome, dataNascimento, carteirinha, cpf]
    );
    return result.insertId;
  }
}

module.exports = new PatientRepository();
