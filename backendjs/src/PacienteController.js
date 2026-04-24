import { query } from './database.js';

export class PacienteController {
  static async getAllPacientes() {
    try {
      const sql = 'SELECT id, nome, dataNascimento, carteirinha, cpf FROM pacientes ORDER BY id DESC';
      const results = await query(sql);
      
      return results.map(paciente => ({
        id: paciente.id,
        nome: paciente.nome,
        dataNascimento: paciente.dataNascimento.toISOString().split('T')[0],
        carteirinha: paciente.carteirinha,
        cpf: paciente.cpf
      }));
    } catch (error) {
      throw new Error(`Error fetching pacientes: ${error.message}`);
    }
  }

  static async getPacienteById(id) {
    try {
      const sql = 'SELECT id, nome, dataNascimento, carteirinha, cpf FROM pacientes WHERE id = ?';
      const results = await query(sql, [id]);

      if (results.length === 0) {
        return null;
      }

      const paciente = results[0];
      return {
        id: paciente.id,
        nome: paciente.nome,
        dataNascimento: paciente.dataNascimento.toISOString().split('T')[0],
        carteirinha: paciente.carteirinha,
        cpf: paciente.cpf
      };
    } catch (error) {
      throw new Error(`Error fetching paciente: ${error.message}`);
    }
  }

  static async createPaciente(data) {
    try {
      // Validate input
      if (!data.nome || !data.dataNascimento || !data.carteirinha || !data.cpf) {
        throw new Error('Missing required fields: nome, dataNascimento, carteirinha, cpf');
      }

      const { nome, dataNascimento, carteirinha, cpf } = data;

      // Validate date format
      if (!/^\d{4}-\d{2}-\d{2}$/.test(dataNascimento)) {
        throw new Error('Invalid date format. Use YYYY-MM-DD');
      }

      // Validate CPF format (11 digits)
      if (!/^\d{11}$/.test(cpf.replace(/\D/g, ''))) {
        throw new Error('CPF must have 11 digits');
      }

      const sql = 'INSERT INTO pacientes (nome, dataNascimento, carteirinha, cpf) VALUES (?, ?, ?, ?)';
      const result = await query(sql, [nome, dataNascimento, carteirinha, cpf]);

      return {
        id: result.insertId,
        nome,
        dataNascimento,
        carteirinha,
        cpf
      };
    } catch (error) {
      throw new Error(`Error creating paciente: ${error.message}`);
    }
  }

  static async updatePaciente(id, data) {
    try {
      // Validate that at least one field is provided
      if (!data.nome && !data.dataNascimento && !data.carteirinha && !data.cpf) {
        throw new Error('At least one field is required for update');
      }

      // Check if paciente exists
      const paciente = await this.getPacienteById(id);
      if (!paciente) {
        throw new Error('Paciente not found');
      }

      const updates = [];
      const values = [];

      if (data.nome) {
        updates.push('nome = ?');
        values.push(data.nome);
      }

      if (data.dataNascimento) {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(data.dataNascimento)) {
          throw new Error('Invalid date format. Use YYYY-MM-DD');
        }
        updates.push('dataNascimento = ?');
        values.push(data.dataNascimento);
      }

      if (data.carteirinha) {
        updates.push('carteirinha = ?');
        values.push(data.carteirinha);
      }

      if (data.cpf) {
        if (!/^\d{11}$/.test(data.cpf.replace(/\D/g, ''))) {
          throw new Error('CPF must have 11 digits');
        }
        updates.push('cpf = ?');
        values.push(data.cpf);
      }

      values.push(id);

      const sql = `UPDATE pacientes SET ${updates.join(', ')} WHERE id = ?`;
      await query(sql, values);

      return await this.getPacienteById(id);
    } catch (error) {
      throw new Error(`Error updating paciente: ${error.message}`);
    }
  }

  static async deletePaciente(id) {
    try {
      // Check if paciente exists
      const paciente = await this.getPacienteById(id);
      if (!paciente) {
        throw new Error('Paciente not found');
      }

      const sql = 'DELETE FROM pacientes WHERE id = ?';
      await query(sql, [id]);

      return { message: 'Paciente deletado com sucesso' };
    } catch (error) {
      throw new Error(`Error deleting paciente: ${error.message}`);
    }
  }
}
