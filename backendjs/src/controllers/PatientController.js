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

  async update(req, res) {
    try {
      const { id } = req.params;
      const { nome, dataNascimento, carteirinha, cpf } = req.body;

      if (!nome || !cpf) {
        return res.status(422).json({ error: 'Campos nome e cpf são obrigatórios.' });
      }

      const success = await PatientRepository.update(id, { nome, dataNascimento, carteirinha, cpf });
      
      if (!success) {
        return res.status(404).json({ error: 'Paciente não encontrado.' });
      }

      res.json({ message: 'Paciente atualizado com sucesso' });
    } catch (error) {
      if (error.code === 'ER_DUP_ENTRY') {
        return res.status(409).json({ error: 'CPF já cadastrado em outro paciente.' });
      }
      res.status(500).json({ error: 'Erro ao atualizar paciente: ' + error.message });
    }
  }

  async delete(req, res) {
    try {
      const { id } = req.params;
      const success = await PatientRepository.delete(id);
      
      if (!success) {
        return res.status(404).json({ error: 'Paciente não encontrado.' });
      }

      res.json({ message: 'Paciente excluído com sucesso' });
    } catch (error) {
      res.status(500).json({ error: 'Erro ao excluir paciente: ' + error.message });
    }
  }
}

module.exports = new PatientController();
