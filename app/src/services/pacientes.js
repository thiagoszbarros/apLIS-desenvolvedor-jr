import { apiPacientes } from "./api";

export const pacientesService = {
  async obterTodos() {
    try {
      const response = await apiPacientes.get("/");
      return response.data;
    } catch (error) {
      throw new Error("Erro ao obter pacientes");
    }
  },

  async criar(paciente) {
    try {
      const response = await apiPacientes.post("/", paciente);
      return response.data;
    } catch (error) {
      throw new Error("Erro ao criar paciente");
    }
  },

  async atualizar(id, paciente) {
    try {
      const response = await apiPacientes.put(`/${id}`, paciente);
      return response.data;
    } catch (error) {
      throw new Error("Erro ao atualizar paciente");
    }
  },

  async deletar(id) {
    try {
      const response = await apiPacientes.delete(`/${id}`);
      return response.data;
    } catch (error) {
      throw new Error("Erro ao deletar paciente");
    }
  },

  async obterPorId(id) {
    try {
      const response = await apiPacientes.get(`/${id}`);
      return response.data;
    } catch (error) {
      throw new Error("Erro ao obter paciente");
    }
  },
};
