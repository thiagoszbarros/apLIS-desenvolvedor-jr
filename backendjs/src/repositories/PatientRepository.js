const db = require('../config/db');

class PatientRepository {
  async findAll(page, limit, sort = 'created_at', order = 'DESC') {
    const offset = (page - 1) * limit;

    // Sanitização básica para order by
    const allowedSort = ['id', 'nome', 'dataNascimento', 'carteirinha', 'cpf', 'created_at'];
    const sortField = allowedSort.includes(sort) ? sort : 'created_at';
    const sortOrder = order.toUpperCase() === 'ASC' ? 'ASC' : 'DESC';

    const [rows] = await db.query(
      `SELECT id, nome, dataNascimento, carteirinha, cpf FROM pacientes ORDER BY ${sortField} ${sortOrder} LIMIT ? OFFSET ?`,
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

  async update(id, patientData) {
    const { nome, dataNascimento, carteirinha, cpf } = patientData;
    const [result] = await db.query(
      'UPDATE pacientes SET nome = ?, dataNascimento = ?, carteirinha = ?, cpf = ? WHERE id = ?',
      [nome, dataNascimento, carteirinha, cpf, id]
    );
    return result.affectedRows > 0;
  }

  async delete(id) {
    const [result] = await db.query('DELETE FROM pacientes WHERE id = ?', [id]);
    return result.affectedRows > 0;
  }
}

module.exports = new PatientRepository();
