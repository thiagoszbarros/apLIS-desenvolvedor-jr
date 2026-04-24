const response = require('../utils/response');
const service = require('../services/paciente.service');
const AppError = require('../errors/AppError');

class PacienteController {
    async index(req, res) {
        try {
            const pacientes = await service.findAll();
            response.json(res, pacientes);
        } catch (error) {
            this.#handleError(res, error);
        }
    }

    async store(req, res) {
        try {
            await service.create(req.body);
            response.json(res, 'Paciente criado com sucesso!', 201);
        } catch (error) {
            this.#handleError(res, error);
        }
    }

    async update(req, res) {
        try {
            await service.update(req.params.id, req.body);
            response.json(res, 'Paciente atualizado com sucesso');
        } catch (error) {
            this.#handleError(res, error);
        }
    }

    async delete(req, res) {
        try {
            await service.delete(req.params.id);
            response.json(res, 'Paciente removido com sucesso', 200);
        } catch (error) {
            this.#handleError(res, error);
        }
    }

    #handleError(res, error) {
        const isAppError = error instanceof AppError;

        const message = isAppError
        ? error.message
        : 'Erro interno do servidor';

        const status = isAppError
        ? error.statusCode
        : 500;

        response.error(res, message, status);
    }
}

module.exports = new PacienteController();