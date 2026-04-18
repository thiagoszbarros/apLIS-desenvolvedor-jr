const PacientesService = require('../services/PacientesService');

class PacientesController {
    async index(req, res) {
        const pacientes = await PacientesService.list();
        res.json(pacientes);
    }

    async store(req, res) {
        const paciente = await PacientesService.create(req.body);
        res.status(201).json(paciente);
    }

    async show(req, res) {
        const paciente = await PacientesService.findById(req.params.id);
        res.json(paciente);
    }

    async update(req, res) {
        const paciente = await PacientesService.update(req.params.id, req.body);
        res.json(paciente);
    }

    async destroy(req, res) {
        await PacientesService.delete(req.params.id);
        res.status(204).send();
    }
}

module.exports = new PacientesController();