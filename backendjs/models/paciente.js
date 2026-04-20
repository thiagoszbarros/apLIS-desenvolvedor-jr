const db = require("../config/database");

class Paciente {
  static async getAll() {
    const [rows] = await db.execute("SELECT * FROM pacientes");
    return rows;
  }

  static async getById(id) {
    const [rows] = await db.execute("SELECT * FROM pacientes WHERE id = ?", [
      id,
    ]);
    return rows[0];
  }

  static async create(paciente) {
    const { nome, dataNascimento, carteirinha, cpf } = paciente;
    const [result] = await db.execute(
      "INSERT INTO pacientes (nome, dataNascimento, carteirinha, cpf) VALUES (?, ?, ?, ?)",
      [nome, dataNascimento, carteirinha, cpf],
    );
    return { id: result.insertId, ...paciente };
  }

  static async update(id, paciente) {
    const { nome, dataNascimento, carteirinha, cpf } = paciente;
    await db.execute(
      "UPDATE pacientes SET nome = ?, dataNascimento = ?, carteirinha = ?, cpf = ? WHERE id = ?",
      [nome, dataNascimento, carteirinha, cpf, id],
    );
    return { id, ...paciente };
  }

  static async delete(id) {
    await db.execute("DELETE FROM pacientes WHERE id = ?", [id]);
  }
}

module.exports = Paciente;
