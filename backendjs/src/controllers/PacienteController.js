const Paciente = require('../models/Paciente');

exports.listar = async (req, res) => {
    const dados = await Paciente.getAll();
    res.json(dados);
};

exports.criar = async (req, res) => {
    const data = req.body;

    await Paciente.create(data);

    res.json({ message: 'Paciente criado com sucesso' });
};

exports.deletar = async (req, res) => {
    const { id } = req.params;

    await Paciente.delete(id);

    res.json({ message: 'Paciente deletado com sucesso' });
};

exports.atualizar = async (req, res) => {
    const { id } = req.params;
    const data = req.body;

    await Paciente.update(id, data);

    res.json({ message: 'Paciente atualizado com sucesso' });
};

exports.update = async (id, data) => {
    await connection.query(
        'UPDATE pacientes SET nome = ?, dataNascimento = ?, carteirinha = ?, cpf = ? WHERE id = ?',
        [data.nome, data.dataNascimento, data.carteirinha, data.cpf, id]
    );
};