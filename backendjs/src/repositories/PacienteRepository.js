const db = require('../config/db');

const COLS = 'id, nome, data_nascimento, carteirinha, cpf';

function toPaciente(row) {
  return {
    id: row.id,
    nome: row.nome,
    dataNascimento: row.data_nascimento ?? null,
    carteirinha: row.carteirinha,
    cpf: row.cpf,
  };
}

const PacienteRepository = {
  async list() {
    const [rows] = await db.query(`SELECT ${COLS} FROM pacientes ORDER BY id`);
    return rows.map(toPaciente);
  },

  async find(id) {
    const [rows] = await db.query(`SELECT ${COLS} FROM pacientes WHERE id = ?`, [id]);
    return rows[0] ? toPaciente(rows[0]) : null;
  },

  async insert(data) {
    const [result] = await db.query(
      'INSERT INTO pacientes (nome, data_nascimento, carteirinha, cpf) VALUES (?, ?, ?, ?)',
      [data.nome, data.dataNascimento ?? null, data.carteirinha, data.cpf],
    );
    return { id: result.insertId, ...data, dataNascimento: data.dataNascimento ?? null };
  },

  async updateById(id, data) {
    const [result] = await db.query(
      'UPDATE pacientes SET nome = ?, data_nascimento = ?, carteirinha = ?, cpf = ? WHERE id = ?',
      [data.nome, data.dataNascimento ?? null, data.carteirinha, data.cpf, id],
    );
    if (result.affectedRows === 0) return null;
    return { id: Number(id), ...data, dataNascimento: data.dataNascimento ?? null };
  },

  async deleteById(id) {
    const [result] = await db.query('DELETE FROM pacientes WHERE id = ?', [id]);
    return result.affectedRows == 1;
  },
};

module.exports = PacienteRepository;
