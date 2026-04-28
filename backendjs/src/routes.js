/**
 * @fileoverview Definição das rotas REST do backend Node.js.
 *
 * Mapeia os métodos HTTP e caminhos de URL para os métodos correspondentes
 * do PacienteController, seguindo as convenções REST:
 *
 *   GET    /pacientes        → index   (listar todos)
 *   GET    /pacientes/:id    → show    (buscar um)
 *   POST   /pacientes        → store   (criar)
 *   PUT    /pacientes/:id    → update  (atualizar)
 *   DELETE /pacientes/:id    → destroy (remover)
 *
 * Este router é montado em '/api/v1' no arquivo index.js, portanto
 * as URLs completas são: http://localhost:3001/api/v1/pacientes
 *
 * @module routes
 */
const express = require('express');
const router = express.Router();
const pacienteController = require('./controllers/PacienteController');

/** Lista todos os pacientes */
router.get('/pacientes', pacienteController.index);

/** Busca um paciente pelo ID */
router.get('/pacientes/:id', pacienteController.show);

/** Cria um novo paciente */
router.post('/pacientes', pacienteController.store);

/** Atualiza um paciente existente */
router.put('/pacientes/:id', pacienteController.update);

/** Remove um paciente */
router.delete('/pacientes/:id', pacienteController.destroy);

module.exports = router;
