const express = require('express');
const pacienteRoutes = require('./routes/paciente.routes');
const response = require('./http/response');

const app = express();

app.use(express.json());
app.use('/api/v1', pacienteRoutes);

app.use((req, res) => {
    response.errorResponse(null, { message: 'Rota não encontrada.'}, 404)
});

const PORT = 8001;
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});