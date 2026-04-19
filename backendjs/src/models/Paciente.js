const mysql = require('mysql2/promise');

const connection = mysql.createPool({   
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'teste_fullstack'
});

exports.getAll = async () => {
    const [rows] = await connection.query('SELECT * FROM pacientes');
    return rows;
};

exports.create = async (data) => {
    await connection.query(
        'INSERT INTO pacientes (nome, dataNascimento, carteirinha, cpf) VALUES (?, ?, ?, ?)',
        [data.nome, data.dataNascimento, data.carteirinha, data.cpf]
    );
};

exports.delete = async (id) => {
    await connection.query('DELETE FROM pacientes WHERE id = ?', [id]);
};

exports.update = async (id, data) => {
    await connection.query(
        'UPDATE pacientes SET nome = ?, dataNascimento = ?, carteirinha = ?, cpf = ? WHERE id = ?',
        [data.nome, data.dataNascimento, data.carteirinha, data.cpf, id]
    );
};