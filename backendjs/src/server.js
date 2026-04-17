const express = require('express');
const cors = require('cors');
const translator = require('./services/translations');
const PacienteController = require('./controllers/PacienteController');

const app = express();
app.disable('x-powered-by');
app.use(cors());

app.use((req, _res, next) => {
  req.t = translator(req.headers['accept-language']);
  next();
});

app.use(express.json());

app.get('/health', (_req, res) => res.json({ status: 'ok' }));

app.get('/api/v1/pacientes', PacienteController.list);
app.post('/api/v1/pacientes', PacienteController.create);
app.get('/api/v1/pacientes/:id', PacienteController.show);
app.put('/api/v1/pacientes/:id', PacienteController.update);
app.delete('/api/v1/pacientes/:id', PacienteController.remove);

app.use((req, res) => {
  res.status(404).json({
    error: { code: 'NOT_FOUND', message: req.t('route_not_found') },
  });
});

app.use((err, req, res, _next) => {
  if (err?.type === 'entity.parse.failed' || (err instanceof SyntaxError && 'body' in err)) {
    return res.status(400).json({
      error: { code: 'INVALID_JSON', message: req.t('invalid_json') },
    });
  }
  console.error(err);
  res.status(500).json({
    error: { code: 'INTERNAL_ERROR', message: 'Internal server error' },
  });
});

if (require.main === module) {
  const PORT = Number(process.env.PORT) || 3000;
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`backendjs rodando na porta ${PORT}`);
  });
}

module.exports = app;
