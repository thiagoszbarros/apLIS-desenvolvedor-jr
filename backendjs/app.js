require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { detect } = require('./src/middleware/i18n');
const pacienteRoutes = require('./src/routes/pacienteRoutes');

const app = express();
app.use(cors());
app.use(express.json());
app.use(detect);
app.use('/api/v1/pacientes', pacienteRoutes);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Node API running on :${PORT}`));
