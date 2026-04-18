const router = require('express').Router();
const PacientesController = require('../controllers/PacientesController');

router.get('/', PacientesController.index);
router.post('/', PacientesController.store);
router.get('/:id', PacientesController.show);
router.put('/:id', PacientesController.update);
router.delete('/:id', PacientesController.destroy);

module.exports = router;