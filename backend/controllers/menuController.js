const { poolPromise } = require('../config/db');

const getMenu = async (req, res) => {
    try {
        const pool = await poolPromise;
        // Hacemos un Join para traer el nombre de la categoría junto al producto
        const result = await pool.request().query(`
            SELECT p.Id, p.Nombre, p.Precio, c.Nombre as Categoria 
            FROM Productos p
            INNER JOIN Categorias c ON p.CategoriaId = c.Id
        `);
        res.json(result.recordset);
    } catch (err) {
        res.status(500).send(err.message);
    }
};

module.exports = { getMenu };