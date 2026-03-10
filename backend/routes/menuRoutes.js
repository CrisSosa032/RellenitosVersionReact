const express = require('express');
const router = express.Router();
const { getMenu } = require('../controllers/menuController');

// Cuando el frontend pida /api/menu, ejecutamos getMenu
router.get('/menu', getMenu);

module.exports = router;