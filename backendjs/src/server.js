require('dotenv').config();
const cors = require('cors');
const express = require('express');
const errorHandler = require('./middlewares/errorHandler');
const i18nMiddleware = require('./middlewares/i18nMiddleware');
const pacientesRoutes = require('./routes/pacientesRoutes');

const app = express();
app.use(express.json());
app.use(cors());
app.use(i18nMiddleware);

const API_PREFIX = '/api/v1';

app.use(`${API_PREFIX}/pacientes`, pacientesRoutes);

app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor rodando em http://localhost:${PORT}`));