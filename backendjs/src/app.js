const express = require('express');
const pacienteRoutes = require('./routes/paciente.routes');
const response = require('./utils/response');

const app = express();

app.use(express.json());

app.use((req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('Referrer-Policy', 'strict-origin');
    next();
});

app.use('/api/v1', pacienteRoutes);

app.use((req, res) => {
    response.error(res, 'Rota não encontrada', 404);
});

const PORT = process.env.PORT || 8001;
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});