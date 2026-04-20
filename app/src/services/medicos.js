import { apiMedicos } from "./api";

export const medicosService = {
  async obterTodos() {
    try {
      const response = await apiMedicos.get("/");
      return response.data;
    } catch (error) {
      throw new Error("Erro ao obter médicos");
    }
  },

  async criar(medico) {
    try {
      const response = await apiMedicos.post("/", medico);
      return response.data;
    } catch (error) {
      throw new Error("Erro ao criar médico");
    }
  },

  async atualizar(id, medico) {
    try {
      const response = await apiMedicos.put(`/${id}`, medico);
      return response.data;
    } catch (error) {
      throw new Error("Erro ao atualizar médico");
    }
  },

  async deletar(id) {
    try {
      const response = await apiMedicos.delete(`/${id}`);
      return response.data;
    } catch (error) {
      throw new Error("Erro ao deletar médico");
    }
  },

  async obterPorId(id) {
    try {
      const response = await apiMedicos.get(`/${id}`);
      return response.data;
    } catch (error) {
      throw new Error("Erro ao obter médico");
    }
  },
};
