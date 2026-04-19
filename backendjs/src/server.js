const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

// rota de teste
app.get('/', (req, res) => {
    res.send('API Node funcionando');
});

// importar rotas
const pacienteRoutes = require('./routes/pacienteRoutes');
app.use('/api/v1/pacientes', pacienteRoutes);

app.listen(3001, () => {
    console.log('Servidor rodando na porta 3001');
});