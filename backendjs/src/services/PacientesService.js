const PacientesModel = require('../models/PacientesModel');
const AppError = require('../errors/AppError');

class PacientesService {
    async list() {
        return await PacientesModel.findAll();
    }

    async create(paciente) {
        if (!paciente.nome || !paciente.dataNascimento || !paciente.carteirinha || !paciente.cpf) {
            throw new AppError('campos_obrigatorios', 400);
        }
        return await PacientesModel.create(paciente);
    }

    async findById(id) {
        const paciente = await PacientesModel.findById(id);
        if (!paciente) {
            throw new AppError('paciente_nao_encontrado', 404);
        }
        return paciente;
    }

    async update(id, paciente) {
        await this.findById(id);
        if (!paciente.nome || !paciente.dataNascimento || !paciente.carteirinha || !paciente.cpf) {
            throw new AppError('campos_obrigatorios', 400);
        }
        return await PacientesModel.update(id, paciente);
    }

    async delete(id) {
        await this.findById(id);
        return await PacientesModel.delete(id);
    }
}

module.exports = new PacientesService();
