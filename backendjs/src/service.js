const { z } = require('zod');

const pacienteSchema = z.object({
  nome: z.string().trim().min(1).max(120),
  dataNascimento: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .nullable()
    .optional(),
  carteirinha: z.string().trim().min(1).max(30),
  cpf: z.string().regex(/^\d{11}$/),
});

class ValidationError extends Error {
  constructor(details) {
    super('Validation failed');
    this.name = 'ValidationError';
    this.details = details;
  }
}

class ConflictError extends Error {
  constructor(field) {
    super('Conflict');
    this.name = 'ConflictError';
    this.field = field;
  }
}

function rowToPaciente(row) {
  return {
    id: row.id,
    nome: row.nome,
    dataNascimento: row.data_nascimento ?? null,
    carteirinha: row.carteirinha,
    cpf: row.cpf,
  };
}

function parse(data) {
  const result = pacienteSchema.safeParse(data);
  if (result.success) return result.data;

  const details = result.error.issues.map((issue) => ({
    field: String(issue.path[0] ?? ''),
    rule: mapZodRule(issue),
  }));
  throw new ValidationError(details);
}

function mapZodRule(issue) {
  if (issue.code === 'too_big') return 'max_length';
  if (issue.code === 'invalid_string') return 'format';
  return 'required';
}

function mapDbError(err) {
  if (err?.code === 'ER_DUP_ENTRY' || err?.errno === 1062) {
    const field = /cpf/i.test(err.message) ? 'cpf' : 'carteirinha';
    return new ConflictError(field);
  }
  return err;
}

function createService(pool) {
  async function list() {
    const [rows] = await pool.query(
      'SELECT id, nome, data_nascimento, carteirinha, cpf FROM pacientes ORDER BY id',
    );
    return rows.map(rowToPaciente);
  }

  async function find(id) {
    const [rows] = await pool.query(
      'SELECT id, nome, data_nascimento, carteirinha, cpf FROM pacientes WHERE id = ?',
      [id],
    );
    return rows[0] ? rowToPaciente(rows[0]) : null;
  }

  async function create(data) {
    const parsed = parse(data);
    try {
      const [result] = await pool.query(
        'INSERT INTO pacientes (nome, data_nascimento, carteirinha, cpf) VALUES (?, ?, ?, ?)',
        [parsed.nome, parsed.dataNascimento ?? null, parsed.carteirinha, parsed.cpf],
      );
      return {
        id: result.insertId,
        nome: parsed.nome,
        dataNascimento: parsed.dataNascimento ?? null,
        carteirinha: parsed.carteirinha,
        cpf: parsed.cpf,
      };
    } catch (err) {
      throw mapDbError(err);
    }
  }

  async function update(id, data) {
    const existing = await find(id);
    if (!existing) return null;
    const parsed = parse(data);
    try {
      await pool.query(
        'UPDATE pacientes SET nome = ?, data_nascimento = ?, carteirinha = ?, cpf = ? WHERE id = ?',
        [parsed.nome, parsed.dataNascimento ?? null, parsed.carteirinha, parsed.cpf, id],
      );
      return {
        id,
        nome: parsed.nome,
        dataNascimento: parsed.dataNascimento ?? null,
        carteirinha: parsed.carteirinha,
        cpf: parsed.cpf,
      };
    } catch (err) {
      throw mapDbError(err);
    }
  }

  async function remove(id) {
    const [result] = await pool.query('DELETE FROM pacientes WHERE id = ?', [id]);
    return result.affectedRows > 0;
  }

  return { list, find, create, update, remove };
}

module.exports = { createService, ValidationError, ConflictError, pacienteSchema };
