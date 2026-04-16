const model = require('../models/pacienteModel');
const i18n = require('../middleware/i18n');

function validate(data) {
  const errors = {};

  if (!data.nome || data.nome.trim().length < 3) {
    errors.nome = 'Nome deve ter pelo menos 3 caracteres';
  }

  if (data.dataNascimento) {
    const nasc = new Date(data.dataNascimento);
    const hoje = new Date();
    hoje.setHours(23, 59, 59, 999);
    if (nasc > hoje) {
      errors.dataNascimento = 'Data de nascimento não pode estar no futuro';
    }
  }

  if (!data.cpf) {
    errors.cpf = 'CPF é obrigatório';
  } else {
    const cpfLimpo = data.cpf.replace(/\D/g, '');
    if (cpfLimpo.length !== 11) {
      errors.cpf = 'CPF deve ter 11 dígitos';
    }
  }

  return errors;
}

exports.index = async (req, res) => {
  try { res.json(await model.findAll()); }
  catch (err) { res.status(500).json({ errors: { server: err.message } }); }
};

exports.store = async (req, res) => {
  try {
    const { nome, dataNascimento, carteirinha, cpf } = req.body;
    const errors = validate({ nome, dataNascimento, carteirinha, cpf });
    if (Object.keys(errors).length > 0) {
      return res.status(422).json({ errors });
    }
    const cpfLimpo = cpf.replace(/\D/g, '');
    await model.create({ 
      nome, 
      dataNascimento: dataNascimento || null, 
      carteirinha: carteirinha || null, 
      cpf: cpfLimpo 
    });
    res.json({ message: i18n.t(req.lang, 'paciente_created') });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(422).json({ errors: { cpf: i18n.t(req.lang, 'cpf_duplicate') } });
    }
    res.status(500).json({ errors: { server: err.message } });
  }
};

exports.update = async (req, res) => {
  try {
    const errors = validate(req.body);
    if (Object.keys(errors).length > 0) {
      return res.status(422).json({ errors });
    }
    if (req.body.cpf) {
      req.body.cpf = req.body.cpf.replace(/\D/g, '');
    }
    if (req.body.dataNascimento === "") {
      req.body.dataNascimento = null;
    }
    if (req.body.carteirinha === "") {
      req.body.carteirinha = null;
    }
    await model.update(req.params.id, req.body);
    res.json({ message: i18n.t(req.lang, 'paciente_updated') });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(422).json({ errors: { cpf: i18n.t(req.lang, 'cpf_duplicate') } });
    }
    res.status(500).json({ errors: { server: err.message } });
  }
};

exports.delete = async (req, res) => {
  try {
    await model.delete(req.params.id);
    res.json({ message: i18n.t(req.lang, 'paciente_deleted') });
  } catch (err) { res.status(500).json({ errors: { server: err.message } }); }
};
