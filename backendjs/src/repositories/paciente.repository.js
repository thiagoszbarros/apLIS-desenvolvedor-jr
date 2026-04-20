const db = require('../database/connection');

class PacienteRepository {
    async findAll() {
        const [rows] = await db.query('SELECT * FROM pacientes');
        return rows;
    }

    async create(data) {
        const { nome, dataNascimento, carteirinha, cpf } = data;

        await db.execute(
            'INSERT INTO pacientes (nome, data_nascimento, carteirinha, cpf) VALUES (?, ?, ?, ?)',
            [nome, dataNascimento, carteirinha, cpf]
        );
    }
}

module.exports = new PacienteRepository();