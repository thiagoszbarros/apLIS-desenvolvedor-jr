/**
 * @fileoverview Controller responsável pelo CRUD completo de pacientes.
 *
 * Segue o padrão MVC: concentra toda a lógica de negócio relacionada a
 * pacientes. Utiliza o módulo 'db' (mysql2/promise pool) para acesso ao
 * banco de dados de forma assíncrona, garantindo performance sem bloquear
 * o Event Loop do Node.js.
 *
 * Todos os métodos fazem tratamento de erro com try/catch e retornam
 * respostas JSON padronizadas com códigos HTTP semânticos.
 */
const db = require('../db');
const t  = require('../i18n');

/**
 * @class PacienteController
 * @classdesc Gerencia todas as operações de pacientes expondo métodos
 *            que são mapeados diretamente às rotas Express em routes.js.
 */
class PacienteController {
  
  /**
   * Lista todos os pacientes cadastrados no banco de dados.
   *
   * Executa SELECT * em 'pacientes' e normaliza o campo 'dataNascimento'
   * para string ISO (YYYY-MM-DD), pois o driver mysql2 retorna objetos Date.
   *
   * @async
   * @param {import('express').Request}  req - Objeto de requisição Express.
   * @param {import('express').Response} res - Objeto de resposta Express.
   * @returns {Promise<void>} Responde com JSON array de pacientes (status 200)
   *                          ou objeto de erro (status 500).
   */
  async index(req, res) {
    try {
      // O requisito solicita um formato JSON específico
      const [rows] = await db.query('SELECT * FROM pacientes');
      
      // Formata a data para uma string simples (YYYY-MM-DD)
      const data = rows.map(r => ({
        ...r,
        dataNascimento: r.dataNascimento instanceof Date ? r.dataNascimento.toISOString().split('T')[0] : r.dataNascimento
      }));
      
      res.json(data);
    } catch (e) {
      console.error(e);
      res.status(500).json({ error: 'Erro no banco de dados' });
    }
  }

  /**
   * Exibe os detalhes de um paciente específico pelo ID.
   *
   * Busca o paciente via PRIMARY KEY. Normaliza 'dataNascimento'.
   * Retorna 404 com mensagem internacionalizada quando não encontrado.
   *
   * @async
   * @param {import('express').Request}  req         - Requisição Express.
   * @param {string}                     req.params.id - ID do paciente.
   * @param {import('express').Response} res         - Resposta Express.
   * @returns {Promise<void>} Responde com JSON do paciente (200) ou erro (404/500).
   */
  async show(req, res) {
    try {
      const [rows] = await db.query('SELECT * FROM pacientes WHERE id = ?', [req.params.id]);
      
      if (rows.length > 0) {
        let r = rows[0];
        let data = {
           ...r,
           dataNascimento: r.dataNascimento instanceof Date ? r.dataNascimento.toISOString().split('T')[0] : r.dataNascimento
        };
        res.json(data);
      } else {
        res.status(404).json({ error: t(req, 'paciente_not_found') });
      }
    } catch (e) {
      console.error(e);
      res.status(500).json({ error: 'Erro no banco de dados' });
    }
  }

  /**
   * Cria um novo paciente no banco de dados.
   *
   * Validações executadas antes da inserção:
   *   1. Todos os campos são obrigatórios (nome, dataNascimento, carteirinha, cpf).
   *   2. Unicidade de CPF e Carteirinha — impede registros duplicados.
   *      Mensagens de erro individuais informam qual campo está duplicado.
   *
   * @async
   * @param {import('express').Request}  req                       - Requisição Express.
   * @param {string}                     req.body.nome             - Nome completo do paciente.
   * @param {string}                     req.body.dataNascimento   - Data no formato YYYY-MM-DD.
   * @param {string}                     req.body.carteirinha      - Número da carteirinha (único).
   * @param {string}                     req.body.cpf              - CPF com 11 dígitos (único).
   * @param {import('express').Response} res                       - Resposta Express.
   * @returns {Promise<void>} Responde com mensagem de sucesso (201) ou de erro (400/500).
   */
  async store(req, res) {
    try {
      const { nome, dataNascimento, carteirinha, cpf } = req.body;
      
      // Validação básica de campos obrigatórios
      if (!nome || !dataNascimento || !carteirinha || !cpf) {
        return res.status(400).json({ error: t(req, 'invalid_data') });
      }

      // Validação de CPF (11 dígitos numéricos)
      if (!/^\d{11}$/.test(cpf)) {
        return res.status(400).json({ error: t(req, 'invalid_cpf') });
      }

      // Validação de Data de Nascimento (entre 1900 e hoje)
      const birthDate = new Date(dataNascimento);
      const now = new Date();
      if (isNaN(birthDate.getTime()) || birthDate > now || birthDate.getFullYear() < 1900) {
        return res.status(400).json({ error: t(req, 'invalid_birthdate') });
      }
      
      // Verifica unicidade
      const [existing] = await db.query('SELECT cpf, carteirinha FROM pacientes WHERE cpf = ? OR carteirinha = ?', [cpf, carteirinha]);
      if (existing.length > 0) {
        let errorMsg = t(req, 'cpf_exists');
        if (existing[0].carteirinha === carteirinha && existing[0].cpf !== cpf) {
          errorMsg = t(req, 'carteirinha_exists');
        }
        if (existing[0].carteirinha === carteirinha && existing[0].cpf === cpf) {
            errorMsg = t(req, 'cpf_carteirinha_exists');
        }
        return res.status(400).json({ error: errorMsg });
      }

      const sql = 'INSERT INTO pacientes (nome, dataNascimento, carteirinha, cpf) VALUES (?, ?, ?, ?)';
      await db.query(sql, [nome, dataNascimento, carteirinha, cpf]);
      
      // Retorna a mensagem de sucesso conforme especificado no desafio
      res.status(201).json({ message: t(req, 'paciente_created') });
    } catch (e) {
      console.error(e);
      res.status(500).json({ error: 'Erro no banco de dados' });
    }
  }

  /**
   * Atualiza parcialmente os dados de um paciente existente.
   *
   * A query UPDATE é construída dinamicamente: apenas os campos fornecidos
   * no body são atualizados (comportamento PATCH-like).
   * Nenhuma atualização é feita se nenhum campo válido for enviado.
   * Validações de unicidade de CPF e Carteirinha são aplicadas
   * excluindo o próprio registro em edição.
   *
   * @async
   * @param {import('express').Request}  req           - Requisição Express.
   * @param {string}                     req.params.id - ID do paciente a atualizar.
   * @param {object}                     req.body      - Campos a atualizar (todos opcionais).
   * @param {import('express').Response} res           - Resposta Express.
   * @returns {Promise<void>} Responde com mensagem de sucesso (200) ou erro (400/404/500).
   */
  async update(req, res) {
    try {
      const { nome, dataNascimento, carteirinha, cpf } = req.body;
      const { id } = req.params;
      
      // Verifica se o paciente existe
      const [rows] = await db.query('SELECT id FROM pacientes WHERE id = ?', [id]);
      if (rows.length === 0) {
        return res.status(404).json({ error: t(req, 'paciente_not_found') });
      }
      
      let updates = [];
      let params = [];
      
      // Montagem dinâmica da query de atualização
      if (nome) { updates.push('nome = ?'); params.push(nome); }
      if (dataNascimento) { updates.push('dataNascimento = ?'); params.push(dataNascimento); }
      
      if (carteirinha || cpf) {
        const checkSql = 'SELECT cpf, carteirinha FROM pacientes WHERE (cpf = ? OR carteirinha = ?) AND id != ?';
        const [existing] = await db.query(checkSql, [cpf || '', carteirinha || '', id]);
        
        if (existing.length > 0) {
          let errorMsg = t(req, 'cpf_exists');
          if (existing[0].carteirinha === carteirinha && existing[0].cpf !== cpf) {
            errorMsg = t(req, 'carteirinha_exists');
          }
           if (existing[0].carteirinha === (carteirinha || '') && existing[0].cpf === (cpf || '')) {
            errorMsg = t(req, 'cpf_carteirinha_exists');
          }
          return res.status(400).json({ error: errorMsg });
        }
      }

      if (carteirinha) { updates.push('carteirinha = ?'); params.push(carteirinha); }
      if (cpf) { updates.push('cpf = ?'); params.push(cpf); }
      
      if (updates.length === 0) {
        return res.status(400).json({ error: t(req, 'invalid_data') });
      }
      
      params.push(id);
      await db.query('UPDATE pacientes SET ' + updates.join(', ') + ' WHERE id = ?', params);
      
      res.json({ message: t(req, 'paciente_updated') });
    } catch (e) {
      console.error(e);
      res.status(500).json({ error: 'Erro no banco de dados' });
    }
  }

  /**
   * Remove permanentemente um paciente do sistema.
   *
   * Verifica a existência do registro antes do DELETE para garantir
   * resposta 404 descritiva em vez de silêncio.
   *
   * @async
   * @param {import('express').Request}  req           - Requisição Express.
   * @param {string}                     req.params.id - ID do paciente a remover.
   * @param {import('express').Response} res           - Resposta Express.
   * @returns {Promise<void>} Responde com mensagem de sucesso (200) ou erro (404/500).
   */
  async destroy(req, res) {
    try {
      const { id } = req.params;
      
      // Verifica se o paciente existe antes de deletar
      const [rows] = await db.query('SELECT id FROM pacientes WHERE id = ?', [id]);
      if (rows.length === 0) {
        return res.status(404).json({ error: t(req, 'paciente_not_found') });
      }

      await db.query('DELETE FROM pacientes WHERE id = ?', [id]);
      res.json({ message: t(req, 'paciente_deleted') });
    } catch (e) {
      console.error(e);
      res.status(500).json({ error: 'Erro no banco de dados' });
    }
  }
}

module.exports = new PacienteController();
