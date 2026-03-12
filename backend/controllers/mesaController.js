const { poolPromise, sql } = require('../config/db');

const getMesas = async (req, res) => {
    try {
        const pool = await poolPromise;
        const result = await pool.request().query('SELECT * FROM Mesas');
        res.json(result.recordset);
    } catch (err) {
        res.status(500).json({ error: "Error al obtener las mesas", details: err.message });
    }
};

// Nueva función para cambiar el estado (abrir/cerrar mesa)
const toggleMesa = async (req, res) => {
    const { id, nuevoEstado } = req.body; // Recibimos el ID y el estado (0 o 1)
    try {
        const pool = await poolPromise;
        await pool.request()
            .input('id', sql.Int, id)
            .input('estado', sql.Bit, nuevoEstado)
            .query('UPDATE Mesas SET Estado = @estado WHERE Id = @id');
        
        res.json({ message: "Estado de mesa actualizado" });
    } catch (err) {
        res.status(500).json({ error: "Error al actualizar la mesa", details: err.message });
    }
};

module.exports = { getMesas, toggleMesa };