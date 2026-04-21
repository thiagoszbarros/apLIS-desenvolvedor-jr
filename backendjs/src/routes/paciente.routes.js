const express = require('express');
const controller = require('../controllers/paciente.controller');

const router = express.Router();

router.get('/pacientes', controller.index);
router.post('/pacientes', controller.store);

module.exports = router;