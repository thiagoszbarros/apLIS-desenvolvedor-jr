const PatientRepository = require('../repositories/PatientRepository');

class PatientController {
  async getAll(req, res) {
    try {
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 10;

      const result = await PatientRepository.findAll(page, limit);
      res.json(result);
    } catch (error) {
      res.status(500).json({ error: 'Erro ao buscar pacientes: ' + error.message });
    }
  }

  async create(req, res) {
    try {
      const { nome, dataNascimento, carteirinha, cpf } = req.body;

      if (!nome || !cpf) {
        return res.status(422).json({ error: 'Campos nome e cpf são obrigatórios.' });
      }

      const id = await PatientRepository.create({ nome, dataNascimento, carteirinha, cpf });
      
      res.status(201).json({
        message: 'Paciente criado com sucesso',
        id: id
      });
    } catch (error) {
      if (error.code === 'ER_DUP_ENTRY') {
        return res.status(409).json({ error: 'CPF já cadastrado.' });
      }
      res.status(500).json({ error: 'Erro ao criar paciente: ' + error.message });
    }
  }
}

module.exports = new PatientController();
