const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/pacienteController');

router.get('/', ctrl.index);
router.post('/', ctrl.store);
router.put('/:id', ctrl.update);
router.delete('/:id', ctrl.delete);

module.exports = router;
