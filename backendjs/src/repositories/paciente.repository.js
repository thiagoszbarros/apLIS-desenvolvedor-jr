const db = require('../database/connection');
const AppError = require('../errors/AppError');

class PacienteRepository {
    async findAll() {
        const [rows] = await db.query('SELECT id, nome, data_nascimento, carteirinha, cpf FROM pacientes ORDER BY created_at DESC');
        return rows.map(p => ({
            id: p.id,
            nome: p.nome,
            dataNascimento: p.data_nascimento,
            carteirinha: p.carteirinha,
            cpf: p.cpf
        }));
    }

    async create(data) {
        const { nome, data_nascimento, carteirinha, cpf } = data;

        await db.execute(
            'INSERT INTO pacientes (nome, data_nascimento, carteirinha, cpf) VALUES (?, ?, ?, ?)',
            [nome, data_nascimento, carteirinha, cpf]
        );
    }

    async update(id, data) {
        const numericId = parseInt(id, 10);

        const { nome, data_nascimento, carteirinha, cpf } = data;

        const [result] = await db.execute(
            `UPDATE pacientes
            SET nome = ?, data_nascimento = ?, carteirinha = ?, cpf = ?
            WHERE id = ?`,
            [nome, data_nascimento, carteirinha, cpf, numericId]
         );

        if (result.affectedRows === 0) {
            throw new AppError('Paciente não encontrado', 404);
        }
    }

    async delete(id) {
        const numericId = parseInt(id, 10);

        const [result] = await db.execute(
            'DELETE FROM pacientes WHERE id = ?',
            [numericId]
        );

        if (result.affectedRows === 0) {
            throw new AppError('Paciente não encontrado', 404);
        }
    }
 
}

module.exports = new PacienteRepository();