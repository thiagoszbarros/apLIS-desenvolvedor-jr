import axios from 'axios';
import { API_CONFIG } from '../config';

const api = axios.create({
  baseURL: API_CONFIG.MEDICOS_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const medicosAPI = {
  getAll: async () => {
    try {
      const response = await api.get('/medicos');
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.error || 'Erro ao buscar médicos');
    }
  },

  getById: async (id) => {
    try {
      const response = await api.get(`/medicos/${id}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.error || 'Erro ao buscar médico');
    }
  },

  create: async (data) => {
    try {
      const response = await api.post('/medicos', data);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.error || 'Erro ao criar médico');
    }
  },

  update: async (id, data) => {
    try {
      const response = await api.put(`/medicos/${id}`, data);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.error || 'Erro ao atualizar médico');
    }
  },

  delete: async (id) => {
    try {
      const response = await api.delete(`/medicos/${id}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.error || 'Erro ao deletar médico');
    }
  },
};
