const response = require('../http/response');
const service = require('../services/paciente.service');

class PacienteController {
    async index(req, res) {
        try {
            const pacientes = await service.findAll();
            response.jsonResponse(res, pacientes);
        } catch (error) {
            response.errorResponse(res, error);

        }
    }

    async store(req, res) {
        try {
            await service.create(req.body);
            response.jsonResponse(res, { message: 'Paciente criado com sucesso!' }, 201);
        } catch (error) {
            response.errorResponse(res, error, 400);
        }
    }
}

module.exports = new PacienteController();