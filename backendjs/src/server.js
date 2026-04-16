// Stub da Fase 1 — fornece /health para o healthcheck do docker compose.
// A implementação MVC completa (/api/v1/pacientes) entra na Fase 3.

const express = require('express');

const app = express();
const port = Number(process.env.PORT) || 3000;

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use((_req, res) => {
  res.status(404).json({
    error: { code: 'NOT_FOUND', message: 'Not found' },
  });
});

app.listen(port, '0.0.0.0', () => {
  // eslint-disable-next-line no-console
  console.log(`backendjs listening on :${port}`);
});
