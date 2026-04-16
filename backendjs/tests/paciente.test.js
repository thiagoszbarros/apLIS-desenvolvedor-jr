const path = require('node:path');
const mysql = require('mysql2/promise');
const request = require('supertest');
const { MySqlContainer } = require('@testcontainers/mysql');
const { createApp } = require('../src/server');
const { createService, ValidationError, ConflictError } = require('../src/service');

let container;
let pool;
let app;

beforeAll(async () => {
  container = await new MySqlContainer('mysql:8.0')
    .withDatabase('aplis')
    .withUsername('aplis')
    .withUserPassword('aplis')
    .withRootPassword('root')
    .withCopyFilesToContainer([
      {
        source: path.resolve(__dirname, '../../database/init.sql'),
        target: '/docker-entrypoint-initdb.d/01-init.sql',
      },
    ])
    .start();

  pool = mysql.createPool({
    host: container.getHost(),
    port: container.getPort(),
    user: 'aplis',
    password: 'aplis',
    database: 'aplis',
    connectionLimit: 5,
    dateStrings: ['DATE'],
  });

  app = createApp({ pool });
}, 180_000);

afterAll(async () => {
  await pool?.end();
  await container?.stop();
});

beforeEach(async () => {
  await pool.query('DELETE FROM pacientes');
  await pool.query('ALTER TABLE pacientes AUTO_INCREMENT = 1');
  await pool.query(
    `INSERT INTO pacientes (nome, data_nascimento, carteirinha, cpf) VALUES
     ('João da Silva', '2026-01-01', '123456', '12345678909'),
     ('Francisco Pereira', NULL, '876543', '12345678901')`,
  );
});

describe('PacienteService (validation unit)', () => {
  it('lanca ValidationError quando campos obrigatorios faltam', async () => {
    const service = createService(pool);
    await expect(service.create({})).rejects.toBeInstanceOf(ValidationError);
  });

  it('agrega multiplos erros de validacao', async () => {
    const service = createService(pool);
    try {
      await service.create({ nome: '', cpf: 'abc', carteirinha: '' });
      throw new Error('deveria ter lancado');
    } catch (err) {
      expect(err).toBeInstanceOf(ValidationError);
      expect(err.details.length).toBeGreaterThanOrEqual(3);
    }
  });

  it('rejeita CPF com formato invalido', async () => {
    const service = createService(pool);
    await expect(
      service.create({ nome: 'X', carteirinha: 'C', cpf: '123' }),
    ).rejects.toBeInstanceOf(ValidationError);
  });
});

describe('PacienteService (DB integration)', () => {
  it('list retorna os pacientes seedados em ordem de id', async () => {
    const service = createService(pool);
    const pacientes = await service.list();
    expect(pacientes).toHaveLength(2);
    expect(pacientes[0].nome).toBe('João da Silva');
    expect(pacientes[1].nome).toBe('Francisco Pereira');
  });

  it('find retorna null para id inexistente', async () => {
    const service = createService(pool);
    expect(await service.find(999)).toBeNull();
  });

  it('create persiste o paciente e retorna com id', async () => {
    const service = createService(pool);
    const paciente = await service.create({
      nome: 'Maria Souza',
      dataNascimento: '2025-05-05',
      carteirinha: 'NOVA123',
      cpf: '99988877766',
    });
    expect(paciente.id).toBeGreaterThan(0);
    const stored = await service.find(paciente.id);
    expect(stored.nome).toBe('Maria Souza');
    expect(stored.dataNascimento).toBe('2025-05-05');
  });

  it('create lanca ConflictError em CPF duplicado', async () => {
    const service = createService(pool);
    await expect(
      service.create({
        nome: 'Dup',
        carteirinha: 'outra',
        cpf: '12345678909',
      }),
    ).rejects.toBeInstanceOf(ConflictError);
  });

  it('update retorna null para id inexistente', async () => {
    const service = createService(pool);
    const result = await service.update(999, {
      nome: 'X',
      carteirinha: 'Y',
      cpf: '11122233344',
    });
    expect(result).toBeNull();
  });

  it('delete retorna false quando id nao existe', async () => {
    const service = createService(pool);
    expect(await service.remove(999)).toBe(false);
  });
});

describe('HTTP /api/v1/pacientes', () => {
  it('GET retorna lista em pt-BR', async () => {
    const res = await request(app).get('/api/v1/pacientes');
    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(2);
    expect(res.body[0]).toMatchObject({
      nome: 'João da Silva',
      carteirinha: '123456',
      cpf: '12345678909',
    });
  });

  it('GET /:id devolve 404 com mensagem em en', async () => {
    const res = await request(app)
      .get('/api/v1/pacientes/999')
      .set('Accept-Language', 'en');
    expect(res.status).toBe(404);
    expect(res.body.error.message).toBe('Patient not found');
  });

  it('POST cria paciente e responde com mensagem pt-BR default', async () => {
    const res = await request(app)
      .post('/api/v1/pacientes')
      .send({
        nome: 'Ana',
        dataNascimento: '2000-03-03',
        carteirinha: 'ANA1',
        cpf: '55544433322',
      });
    expect(res.status).toBe(201);
    expect(res.body.message).toBe('Paciente criado com sucesso');
    expect(res.body.data.nome).toBe('Ana');
  });

  it('POST retorna 400 com detalhes de validacao em en', async () => {
    const res = await request(app)
      .post('/api/v1/pacientes')
      .set('Accept-Language', 'en')
      .send({ nome: '', cpf: 'abc' });
    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('VALIDATION_ERROR');
    expect(res.body.error.message).toBe('Invalid data');
    const fields = res.body.error.details.map((d) => d.field);
    expect(fields).toContain('nome');
    expect(fields).toContain('cpf');
    expect(fields).toContain('carteirinha');
  });

  it('POST com CPF duplicado retorna 409 CONFLICT', async () => {
    const res = await request(app)
      .post('/api/v1/pacientes')
      .send({
        nome: 'Dup',
        carteirinha: 'outra',
        cpf: '12345678909',
      });
    expect(res.status).toBe(409);
    expect(res.body.error.code).toBe('CONFLICT');
  });

  it('PUT atualiza paciente existente', async () => {
    const res = await request(app)
      .put('/api/v1/pacientes/1')
      .send({
        nome: 'João Silva Atualizado',
        dataNascimento: '2026-01-01',
        carteirinha: '123456',
        cpf: '12345678909',
      });
    expect(res.status).toBe(200);
    expect(res.body.message).toBe('Paciente atualizado com sucesso');
    expect(res.body.data.nome).toBe('João Silva Atualizado');
  });

  it('DELETE remove paciente existente', async () => {
    const res = await request(app).delete('/api/v1/pacientes/2');
    expect(res.status).toBe(200);
    expect(res.body.message).toBe('Paciente removido com sucesso');
    const follow = await request(app).get('/api/v1/pacientes/2');
    expect(follow.status).toBe(404);
  });

  it('responde /health sem autenticacao', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: 'ok' });
  });
});
