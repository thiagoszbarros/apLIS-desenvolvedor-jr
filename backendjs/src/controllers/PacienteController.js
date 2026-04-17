const { z } = require('zod');
const repo = require('../repositories/PacienteRepository');

const schema = z.object({
  nome: z.string().trim().min(1).max(120),
  dataNascimento: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).nullable().optional(),
  carteirinha: z.string().trim().min(1).max(30),
  cpf: z.string().regex(/^\d{11}$/),
});

function validationResponse(res, t, zodError) {
  return res.status(400).json({
    error: {
      code: 'VALIDATION_ERROR',
      message: t('validation_failed'),
      details: zodError.issues.map((i) => {
        const field = String(i.path[0] ?? '');
        const rule = i.code === 'too_big' ? 'max_length' : i.code === 'invalid_string' ? 'format' : 'required';
        return { field, message: t(`${field}.${rule}`) };
      }),
    },
  });
}

function conflictResponse(res, t, err) {
  if (err?.code !== 'ER_DUP_ENTRY') return false;
  const field = /cpf/i.test(err.message) ? 'cpf' : 'carteirinha';
  const message = t(`conflict_${field}`);
  res.status(409).json({
    error: { code: 'CONFLICT', message, details: [{ field, message }] },
  });
  return true;
}

function notFound(res, t) {
  res.status(404).json({
    error: { code: 'NOT_FOUND', message: t('not_found') },
  });
}

const PacienteController = {
  async list(_req, res) {
    res.json(await repo.list());
  },

  async show(req, res) {
    const paciente = await repo.find(req.params.id);
    if (!paciente) return notFound(res, req.t);
    res.json(paciente);
  },

  async create(req, res) {
    const parsed = schema.safeParse(req.body ?? {});
    if (!parsed.success) return validationResponse(res, req.t, parsed.error);
    try {
      const paciente = await repo.insert(parsed.data);
      res.status(201).json({ message: req.t('created'), data: paciente });
    } catch (err) {
      if (!conflictResponse(res, req.t, err)) throw err;
    }
  },

  async update(req, res) {
    const parsed = schema.safeParse(req.body ?? {});
    if (!parsed.success) return validationResponse(res, req.t, parsed.error);
    try {
      const paciente = await repo.updateById(req.params.id, parsed.data);
      if (!paciente) return notFound(res, req.t);
      res.json({ message: req.t('updated'), data: paciente });
    } catch (err) {
      if (!conflictResponse(res, req.t, err)) throw err;
    }
  },

  async remove(req, res) {
    const ok = await repo.deleteById(req.params.id);
    if (!ok) return notFound(res, req.t);
    res.json({ message: req.t('deleted') });
  },
};

module.exports = PacienteController;
