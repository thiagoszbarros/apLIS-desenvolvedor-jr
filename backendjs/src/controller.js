function createController(service, t) {
  async function index() {
    return { status: 200, body: await service.list() };
  }

  async function show(id) {
    const paciente = await service.find(id);
    if (!paciente) return notFound(t);
    return { status: 200, body: paciente };
  }

  async function store(body) {
    try {
      const paciente = await service.create(body);
      return {
        status: 201,
        body: { message: t('paciente.created'), data: paciente },
      };
    } catch (err) {
      return mapError(err, t);
    }
  }

  async function update(id, body) {
    try {
      const paciente = await service.update(id, body);
      if (!paciente) return notFound(t);
      return {
        status: 200,
        body: { message: t('paciente.updated'), data: paciente },
      };
    } catch (err) {
      return mapError(err, t);
    }
  }

  async function destroy(id) {
    const ok = await service.remove(id);
    if (!ok) return notFound(t);
    return { status: 200, body: { message: t('paciente.deleted') } };
  }

  return { index, show, store, update, destroy };
}

function notFound(t) {
  return {
    status: 404,
    body: { error: { code: 'NOT_FOUND', message: t('paciente.not_found') } },
  };
}

function mapError(err, t) {
  if (err.name === 'ValidationError') {
    return {
      status: 400,
      body: {
        error: {
          code: 'VALIDATION_ERROR',
          message: t('validation.failed'),
          details: err.details.map((d) => ({
            field: d.field,
            message: t(`validation.${d.field}.${d.rule}`),
          })),
        },
      },
    };
  }
  if (err.name === 'ConflictError') {
    const message = t(`paciente.conflict_${err.field}`);
    return {
      status: 409,
      body: {
        error: {
          code: 'CONFLICT',
          message,
          details: [{ field: err.field, message }],
        },
      },
    };
  }
  throw err;
}

module.exports = { createController };
