const express = require('express');
const cors = require('cors');
require('dotenv').config();

// Importando as rotas
const pacienteRoutes = require('./routes/pacienteRoutes');

const app = express();

// Middlewares essenciais
app.use(cors()); // Evita erros de requisição entre o React e a API
app.use(express.json()); // Permite que a API entenda arquivos JSON no formato POST

// Rota de teste
app.use('/api/v1/pacientes', pacienteRoutes);

// Mais tarde vamos plugar as rotas de pacientes aqui!

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando na porta ${PORT}`);
});