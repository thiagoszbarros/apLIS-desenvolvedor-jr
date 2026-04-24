import express from 'express';
import cors from 'cors';
import { initDatabase } from './src/database.js';
import { PacienteController } from './src/PacienteController.js';
import { apiConfig } from './config.js';

const app = express();

// Middleware
app.use(cors({ origin: apiConfig.corsOrigin }));
app.use(express.json());

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(err.status || 500).json({
    error: err.message || 'Internal Server Error'
  });
});

// Routes
app.get(`/api/${apiConfig.version}/pacientes`, async (req, res, next) => {
  try {
    const pacientes = await PacienteController.getAllPacientes();
    res.json(pacientes);
  } catch (error) {
    next(error);
  }
});

app.get(`/api/${apiConfig.version}/pacientes/:id`, async (req, res, next) => {
  try {
    const { id } = req.params;
    const paciente = await PacienteController.getPacienteById(parseInt(id));
    
    if (!paciente) {
      return res.status(404).json({ error: 'Paciente não encontrado' });
    }
    
    res.json(paciente);
  } catch (error) {
    next(error);
  }
});

app.post(`/api/${apiConfig.version}/pacientes`, async (req, res, next) => {
  try {
    const paciente = await PacienteController.createPaciente(req.body);
    res.status(201).json({
      message: 'Paciente criado com sucesso',
      data: paciente
    });
  } catch (error) {
    next(error);
  }
});

app.put(`/api/${apiConfig.version}/pacientes/:id`, async (req, res, next) => {
  try {
    const { id } = req.params;
    const paciente = await PacienteController.updatePaciente(parseInt(id), req.body);
    res.json({
      message: 'Paciente atualizado com sucesso',
      data: paciente
    });
  } catch (error) {
    next(error);
  }
});

app.delete(`/api/${apiConfig.version}/pacientes/:id`, async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await PacienteController.deletePaciente(parseInt(id));
    res.json(result);
  } catch (error) {
    next(error);
  }
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK' });
});

// Initialize database and start server
async function startServer() {
  try {
    await initDatabase();
    
    app.listen(apiConfig.port, () => {
      console.log(`Server running on http://localhost:${apiConfig.port}`);
      console.log(`API base URL: http://localhost:${apiConfig.port}/api/${apiConfig.version}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

startServer();
