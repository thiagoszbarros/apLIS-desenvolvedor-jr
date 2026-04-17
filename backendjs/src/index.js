const express = require('express');
const cors = require('cors');
const pacienteRoutes = require('./routes/pacienteRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors()); // Habilita CORS para permitir requisições de outros domínios

app.use(express.json());

app.use('/api/v1/pacientes', pacienteRoutes);

// Rota de fallback 
app.use((req, res) => {
    res.status(404).json({ message: 'Rota não encontrada' });
});

app.listen(PORT, () => {
    console.log(`Servidor Node rodando na porta ${PORT}`);
});