const express = require('express');
const cors = require('cors');
const menuRoutes = require('./routes/menuRoutes');
const mesaRoutes = require('./routes/mesaRoutes');
require('dotenv').config();

const app = express();



// Middlewares
app.use(cors()); // Permite que React (en otro puerto) hable con Node
app.use(express.json()); // Permite recibir datos en formato JSON

// Rutas
app.use('/api', menuRoutes);
app.use('/api', mesaRoutes);



const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});