// API Configuration
export const API_CONFIG = {
  MEDICOS_BASE_URL: import.meta.env.VITE_MEDICOS_API || 'http://localhost:8000/api/v1',
  PACIENTES_BASE_URL: import.meta.env.VITE_PACIENTES_API || 'http://localhost:8001/api/v1'
};
