import axios from "axios";

const API_MEDICOS =
  import.meta.env.VITE_API_MEDICOS_URL || "http://localhost:8000";
const API_PACIENTES =
  import.meta.env.VITE_API_PACIENTES_URL || "http://localhost:3000";

export const apiMedicos = axios.create({
  baseURL: API_MEDICOS,
  headers: {
    "Content-Type": "application/json",
  },
});

export const apiPacientes = axios.create({
  baseURL: API_PACIENTES,
  headers: {
    "Content-Type": "application/json",
  },
});

// Interceptador para logs e tratamento de erros
apiMedicos.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("Erro API Médicos:", error);
    return Promise.reject(error);
  },
);

apiPacientes.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("Erro API Pacientes:", error);
    return Promise.reject(error);
  },
);
