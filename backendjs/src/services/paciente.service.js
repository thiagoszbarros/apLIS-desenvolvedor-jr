const repository = require('../repositories/paciente.repository');
const AppError = require('../errors/AppError');

class PacienteService {
    async findAll() {
        return repository.findAll();
    }

    async create(data) {
        console.log(data)
        this.#validate(data);
        return repository.create(data);
    }

    async update(id, data) {
        this.#validate(data);
        return repository.update(id, data);
    }

    async delete(id) {
        return repository.delete(id);
    }

    #validate(data) {
        if (!data.nome || !data.nome.trim()) {
            throw new AppError('Nome é obrigatório');
        }

        if (!data.cpf || !/^\d{11}$/.test(data.cpf)) {
            throw new AppError('CPF inválido', 400);
        }

        if (!data.carteirinha) {
            throw new AppError('Carteirinha é obrigatória', 400);
        }

        if (data.dataNascimento && isNaN(Date.parse(data.dataNascimento))) {
            throw new AppError('Data de nascimento inválida', 400);
        }
    }
}

module.exports = new PacienteService();