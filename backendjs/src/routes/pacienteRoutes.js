const express = require('express');
const router = express.Router();

const PacienteController = require('../controllers/PacienteController');

router.get('/', PacienteController.listar);
router.post('/', PacienteController.criar);
router.delete('/:id', PacienteController.deletar);
router.put('/:id', PacienteController.atualizar);


module.exports = router;