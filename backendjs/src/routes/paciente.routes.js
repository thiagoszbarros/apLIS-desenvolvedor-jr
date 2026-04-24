const express = require('express');
const controller = require('../controllers/paciente.controller');

const router = express.Router();

router.get('/pacientes', controller.index.bind(controller));
router.post('/pacientes', controller.store.bind(controller));
router.put('/pacientes/:id', controller.update.bind(controller));
router.delete('/pacientes/:id', controller.delete.bind(controller));

module.exports = router;