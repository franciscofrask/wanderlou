import mysql from 'mysql2/promise';

// Creamos un pool de conexiones en lugar de una conexión individual
// El pool es mucho más eficiente para aplicaciones web ya que reutiliza las conexiones
const pool = mysql.createPool({
    host: process.env.DB_HOST,
    port: parseInt(process.env.DB_PORT || '3306'),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

export default pool;
