const PatientRepository = require('../repositories/PatientRepository');
const getTranslator = require('../utils/translations');

class PatientController {
  async getAll(req, res) {
    try {
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 10;
      const sort = req.query.sort || 'created_at';
      const order = req.query.order || 'DESC';

      const result = await PatientRepository.findAll(page, limit, sort, order);
      res.json(result);
    } catch (error) {
      res.status(500).json({ error: 'Erro ao buscar pacientes: ' + error.message });
    }
  }

  async create(req, res) {
    const t = getTranslator(req.headers['accept-language']);
    try {
      const { nome, dataNascimento, carteirinha, cpf } = req.body;

      if (!nome || !cpf) {
        return res.status(422).json({ error: 'Campos nome e cpf são obrigatórios.' });
      }

      const id = await PatientRepository.create({ nome, dataNascimento, carteirinha, cpf });
      
      res.status(201).json({
        message: t('created'),
        id: id
      });
    } catch (error) {
      if (error.code === 'ER_DUP_ENTRY') {
        return res.status(409).json({ error: t('duplicate_cpf') });
      }
      res.status(500).json({ error: `${t('error')}: ${error.message}` });
    }
  }

  async update(req, res) {
    const t = getTranslator(req.headers['accept-language']);
    try {
      const { id } = req.params;
      const { nome, dataNascimento, carteirinha, cpf } = req.body;

      if (!nome || !cpf) {
        // faltou a tradução aqui
        return res.status(422).json({ error: 'Campos nome e cpf são obrigatórios.' });
      }

      const success = await PatientRepository.update(id, { nome, dataNascimento, carteirinha, cpf });
      
      if (!success) {
        return res.status(404).json({ error: t('not_found') });
      }

      res.json({ message: t('updated') });
    } catch (error) {
      if (error.code === 'ER_DUP_ENTRY') {
        return res.status(409).json({ error: t('duplicate_cpf') });
      }
      res.status(500).json({ error: `${t('error')}: ${error.message}` });
    }
  }

  async delete(req, res) {
    const t = getTranslator(req.headers['accept-language']);
    try {
      const { id } = req.params;
      const success = await PatientRepository.delete(id);
      
      if (!success) {
        return res.status(404).json({ error: t('not_found') });
      }

      res.json({ message: t('deleted') });
    } catch (error) {
      res.status(500).json({ error: `${t('error')}: ${error.message}` });
    }
  }
}

module.exports = new PatientController();
