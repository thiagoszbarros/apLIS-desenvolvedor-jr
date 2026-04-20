const path = require('node:path');
const mysql = require('mysql2/promise');
const request = require('supertest');
const { MySqlContainer } = require('@testcontainers/mysql');
const db = require('../../src/config/db');
const app = require('../../src/server');

let container;
let pool;

beforeAll(async () => {
  container = await new MySqlContainer('mysql:8.0')
    .withDatabase('aplis')
    .withUsername('aplis')
    .withUserPassword('aplis')
    .withRootPassword('root')
    .withCopyFilesToContainer([
      {
        source: path.resolve(__dirname, '../../../database/init.sql'),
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

  db.setPool(pool);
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

  it('POST cria paciente e responde em pt-BR por default', async () => {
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
    expect(res.body.data.id).toBeGreaterThan(0);
  });

  it('POST retorna 400 com todos os erros de validação em en', async () => {
    const res = await request(app)
      .post('/api/v1/pacientes')
      .set('Accept-Language', 'en')
      .send({ nome: '', cpf: 'abc' });
    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('VALIDATION_ERROR');
    expect(res.body.error.message).toBe('Invalid data');
    const fields = res.body.error.details.map((d) => d.field);
    expect(fields).toEqual(expect.arrayContaining(['nome', 'cpf', 'carteirinha']));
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
    expect(res.body.error.details[0].field).toBe('cpf');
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

  it('PUT em id inexistente retorna 404', async () => {
    const res = await request(app)
      .put('/api/v1/pacientes/999')
      .send({
        nome: 'X',
        carteirinha: 'Y',
        cpf: '11122233344',
      });
    expect(res.status).toBe(404);
  });

  it('DELETE remove paciente existente', async () => {
    const res = await request(app).delete('/api/v1/pacientes/2');
    expect(res.status).toBe(200);
    expect(res.body.message).toBe('Paciente removido com sucesso');
    const follow = await request(app).get('/api/v1/pacientes/2');
    expect(follow.status).toBe(404);
  });

  it('DELETE em id inexistente retorna 404', async () => {
    const res = await request(app).delete('/api/v1/pacientes/999');
    expect(res.status).toBe(404);
  });

  it('responde /health sem autenticacao', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: 'ok' });
  });
});
