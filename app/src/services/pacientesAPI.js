import axios from 'axios';
import { API_CONFIG } from '../config';

const api = axios.create({
  baseURL: API_CONFIG.PACIENTES_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const pacientesAPI = {
  getAll: async () => {
    try {
      const response = await api.get('/pacientes');
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.error || 'Erro ao buscar pacientes');
    }
  },

  getById: async (id) => {
    try {
      const response = await api.get(`/pacientes/${id}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.error || 'Erro ao buscar paciente');
    }
  },

  create: async (data) => {
    try {
      const response = await api.post('/pacientes', data);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.error || 'Erro ao criar paciente');
    }
  },

  update: async (id, data) => {
    try {
      const response = await api.put(`/pacientes/${id}`, data);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.error || 'Erro ao atualizar paciente');
    }
  },

  delete: async (id) => {
    try {
      const response = await api.delete(`/pacientes/${id}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.error || 'Erro ao deletar paciente');
    }
  },
};
