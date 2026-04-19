const db = require('../config/db');

class Paciente {
    // Busca todos os pacientes
    static async ler() {
        // Usamos desestruturação [rows] porque o mysql2 retorna um array onde o índice 0 são os dados
        const [rows] = await db.query('SELECT * FROM pacientes ORDER BY id DESC');
        return rows;
    }

    // Cria um novo paciente
    static async criar(dados) {
        const { nome, dataNascimento, carteirinha, cpf } = dados;
        const [result] = await db.query(
            'INSERT INTO pacientes (nome, dataNascimento, carteirinha, cpf) VALUES (?, ?, ?, ?)',
            [nome, dataNascimento, carteirinha, cpf]
        );
        return result;
    }

    // Atualiza um paciente existente (PUT)
    static async atualizar(id, dados) {
        const { nome, dataNascimento, carteirinha, cpf } = dados;
        const [result] = await db.query(
            'UPDATE pacientes SET nome = ?, dataNascimento = ?, carteirinha = ?, cpf = ? WHERE id = ?',
            [nome, dataNascimento, carteirinha, cpf, id]
        );
        return result;
    }

    // Deleta um paciente (DELETE)
    static async deletar(id) {
        const [result] = await db.query('DELETE FROM pacientes WHERE id = ?', [id]);
        return result;
    }
}

module.exports = Paciente;