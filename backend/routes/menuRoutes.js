const express = require('express');
const router = express.Router();
const { getMenu, getMenuParaModal } = require('../controllers/menuController');

// Cuando el frontend pida /api/menu, ejecutamos getMenu
router.get('/menu', getMenu);
router.get('/menu-completo', getMenuParaModal);

module.exports = router;