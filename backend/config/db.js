const sql = require('mssql');
require('dotenv').config();

const dbConfig = {
    server: process.env.SQL_SERVER,
    database: process.env.SQL_DATABASE,
    options: {
        encrypt: true, // Si usas Azure o local con SSL
        trustServerCertificate: true, // Necesario para desarrollo local
        trustedConnection: true // ESTO activa la Autenticación de Windows
    },
    driver: 'msnodesqlv8' // Driver específico para Windows Auth sin usuario/pass
};

const poolPromise = new sql.ConnectionPool(dbConfig)
    .connect()
    .then(pool => {
        console.log('✅ Conectado a SQL Server (RellenitosDB)');
        return pool;
    })
    .catch(err => {
        console.error('❌ Error de conexión a SQL:', err);
        process.exit(1);
    });

module.exports = { sql, poolPromise };