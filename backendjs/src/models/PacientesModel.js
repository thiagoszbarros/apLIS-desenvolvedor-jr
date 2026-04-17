const db = require('../config/db');

class PacientesModel {
    async findAll() {
        const [rows] = await db.query('SELECT * FROM pacientes');
        return rows;
    }

    async create(paciente) {
        const { nome, dataNascimento, carteirinha, cpf } = paciente;
        const [result] = await db.query('INSERT INTO pacientes (nome, dataNascimento, carteirinha, cpf) VALUES (?, ?, ?, ?)', [nome, dataNascimento, carteirinha, cpf]);

        const [rows] = await db.query('SELECT * FROM pacientes WHERE id = ?', [result.insertId]);
        return rows[0];
    }

    async findById(id) {
        const [rows] = await db.query('SELECT * FROM pacientes WHERE id = ?', [id]);
        return rows[0];
    }

    async update(id, paciente) {
        const { nome, dataNascimento, carteirinha, cpf } = paciente;
        await db.query('UPDATE pacientes SET nome = ?, dataNascimento = ?, carteirinha = ?, cpf = ? WHERE id = ?', [nome, dataNascimento, carteirinha, cpf, id]);

        const [rows] = await db.query('SELECT * FROM pacientes WHERE id = ?', [id]);
        return rows[0];
    }

    async delete(id) {
        const [result] = await db.query('DELETE FROM pacientes WHERE id = ?', [id]);
        return result.affectedRows > 0;
    }
}

module.exports = new PacientesModel();