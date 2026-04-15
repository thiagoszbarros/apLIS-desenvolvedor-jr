const express = require('express');
const cors = require('cors');
const PatientController = require('./controllers/PatientController');

const app = express();

app.use(cors());
app.use(express.json());

// Rotas da API v1 de Pacientes
app.get('/api/v1/pacientes', PatientController.getAll);
app.post('/api/v1/pacientes', PatientController.create);
app.put('/api/v1/pacientes/:id', PatientController.update);
app.delete('/api/v1/pacientes/:id', PatientController.delete);

module.exports = app;
