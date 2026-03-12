const sql = require('mssql/msnodesqlv8'); // Usamos la versión específica para Windows

const dbConfig = {
    // IMPORTANTE: Cambiá DESKTOP-524VOSG\\CRISTIANSOSA por lo que usás en Management Studio
    connectionString: 'Driver={ODBC Driver 17 for SQL Server};Server=DESKTOP-524VOSG\\CRISTIANSOSA;Database=RellenitosDB;Trusted_Connection=yes;',
};

const poolPromise = new sql.ConnectionPool(dbConfig)
    .connect()
    .then(pool => {
        console.log('✅ ¡CONECTADO! RellenitosDB está lista para recibir pedidos.');
        return pool;
    })
    .catch(err => {
        console.error('❌ Error de conexión:', err);
    });

module.exports = { sql, poolPromise };