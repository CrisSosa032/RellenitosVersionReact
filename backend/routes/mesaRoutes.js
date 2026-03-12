const express = require('express');
const router = express.Router();
const { getMesas, toggleMesa } = require('../controllers/mesaController');

router.get('/mesas', getMesas);
router.put('/mesas/toggle', toggleMesa); // Usamos PUT para actualizar datos existentes

module.exports = router;