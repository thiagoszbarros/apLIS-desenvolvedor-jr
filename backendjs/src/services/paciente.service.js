const repository = require('../repositories/paciente.repository');

class PacienteService {
    async findAll() {
        return repository.findAll();
    }

    async create(data) {
        this.#validate(data);
        return repository.create(data);
    }

    #validate(data) {
        if (!data.nome) {
            throw new Error('O campo "nome" é obrigatório.');
        }
        if (!data.cpf) {
            throw new Error('O campo "cpf" é obrigatório.');
        }
        if (!data.carteirinha) {
            throw new Error('O campo "carteirinha" é obrigatório.');
        }
    }
}

module.exports = new PacienteService();