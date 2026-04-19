const express = require('express');
const router = express.Router();
const PacienteController = require('../controllers/PacienteController');

// Definindo os endpoints
router.get('/', PacienteController.listar);
router.post('/', PacienteController.cadastrar);
router.put('/:id', PacienteController.atualizar);
router.delete('/:id', PacienteController.deletar);

module.exports = router;