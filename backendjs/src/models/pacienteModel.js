const db = require('../config/db');

module.exports = {
  findAll: async () => {
    const [rows] = await db.query('SELECT id, nome, DATE_FORMAT(data_nascimento, "%Y-%m-%d") as dataNascimento, carteirinha, cpf FROM pacientes ORDER BY id DESC');
    return rows;
  },
  create: async (data) => {
    const [result] = await db.query('INSERT INTO pacientes (nome, data_nascimento, carteirinha, cpf) VALUES (?, ?, ?, ?)', [data.nome, data.dataNascimento, data.carteirinha, data.cpf]);
    return { id: result.insertId, ...data };
  },
  update: async (id, data) => {
    const fields = Object.keys(data).map(k => `${k} = ?`);
    const values = [...Object.values(data), id];
    const [result] = await db.query(`UPDATE pacientes SET ${fields.join(',')} WHERE id = ?`, values);
    return result.affectedRows > 0;
  },
  delete: async (id) => {
    const [result] = await db.query('DELETE FROM pacientes WHERE id = ?', [id]);
    return result.affectedRows > 0;
  }
};
