const express = require('express');
const ptBR = require('./locales/pt-BR.json');
const en = require('./locales/en.json');
const { getPool } = require('./db');
const { createService } = require('./service');
const { createController } = require('./controller');

const LOCALES = { 'pt-BR': ptBR, en };
const SUPPORTED = Object.keys(LOCALES);
const DEFAULT_LOCALE = process.env.APP_DEFAULT_LOCALE || 'pt-BR';

function pickLocale(header) {
  if (!header) return DEFAULT_LOCALE;
  const candidates = header
    .split(',')
    .map((part) => {
      const [rawTag, ...params] = part.trim().split(';');
      const tag = rawTag.trim().toLowerCase();
      const q = params.reduce((acc, p) => {
        const [k, v] = p.split('=');
        return k?.trim() === 'q' && v !== undefined ? Number(v) : acc;
      }, 1);
      return { tag, q };
    })
    .filter((c) => c.tag)
    .sort((a, b) => b.q - a.q);

  for (const c of candidates) {
    for (const s of SUPPORTED) {
      const lower = s.toLowerCase();
      if (lower === c.tag) return s;
      const prefix = lower.split('-')[0];
      if (prefix === c.tag || c.tag.startsWith(`${prefix}-`)) return s;
    }
  }
  return DEFAULT_LOCALE;
}

function translate(locale, key) {
  const lookup = (bundle) =>
    key.split('.').reduce((obj, k) => (obj == null ? undefined : obj[k]), bundle);
  return lookup(LOCALES[locale]) ?? lookup(LOCALES[DEFAULT_LOCALE]) ?? key;
}

function respond(res, payload) {
  res.status(payload.status).json(payload.body);
}

function parseId(value) {
  const id = Number.parseInt(value, 10);
  return Number.isFinite(id) && id > 0 ? id : null;
}

function createApp({ pool } = {}) {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json());

  app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept-Language');
    if (req.method === 'OPTIONS') return res.status(204).end();
    return next();
  });

  app.use((req, _res, next) => {
    req.locale = pickLocale(req.headers['accept-language']);
    req.t = (key) => translate(req.locale, key);
    next();
  });

  app.get('/health', (_req, res) => res.json({ status: 'ok' }));

  app.use('/api/v1/pacientes', async (req, _res, next) => {
    try {
      const dbPool = pool || (await getPool());
      const service = createService(dbPool);
      req.controller = createController(service, req.t);
      next();
    } catch (err) {
      next(err);
    }
  });

  const pacientes = express.Router();

  pacientes.get('/', async (req, res, next) => {
    try {
      respond(res, await req.controller.index());
    } catch (err) {
      next(err);
    }
  });

  pacientes.post('/', async (req, res, next) => {
    try {
      respond(res, await req.controller.store(req.body ?? {}));
    } catch (err) {
      next(err);
    }
  });

  pacientes.get('/:id', async (req, res, next) => {
    const id = parseId(req.params.id);
    if (id === null) return res.status(404).json({ error: { code: 'NOT_FOUND', message: req.t('paciente.not_found') } });
    try {
      respond(res, await req.controller.show(id));
    } catch (err) {
      next(err);
    }
  });

  pacientes.put('/:id', async (req, res, next) => {
    const id = parseId(req.params.id);
    if (id === null) return res.status(404).json({ error: { code: 'NOT_FOUND', message: req.t('paciente.not_found') } });
    try {
      respond(res, await req.controller.update(id, req.body ?? {}));
    } catch (err) {
      next(err);
    }
  });

  pacientes.delete('/:id', async (req, res, next) => {
    const id = parseId(req.params.id);
    if (id === null) return res.status(404).json({ error: { code: 'NOT_FOUND', message: req.t('paciente.not_found') } });
    try {
      respond(res, await req.controller.destroy(id));
    } catch (err) {
      next(err);
    }
  });

  app.use('/api/v1/pacientes', pacientes);

  app.use((req, res) => {
    res.status(404).json({
      error: { code: 'NOT_FOUND', message: req.t('request.not_found') },
    });
  });

  // eslint-disable-next-line no-unused-vars
  app.use((err, req, res, _next) => {
    if (err?.type === 'entity.parse.failed' || (err instanceof SyntaxError && 'body' in err)) {
      return res.status(400).json({
        error: { code: 'INVALID_JSON', message: req.t('request.invalid_json') },
      });
    }
    console.error(err);
    return res.status(500).json({
      error: { code: 'INTERNAL_ERROR', message: 'Internal server error' },
    });
  });

  return app;
}

if (require.main === module) {
  const port = Number(process.env.PORT) || 3000;
  const app = createApp();
  app.listen(port, '0.0.0.0', () => {
    console.log(`backendjs listening on :${port}`);
  });
}

module.exports = { createApp, pickLocale, translate };
