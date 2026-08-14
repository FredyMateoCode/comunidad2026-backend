// backend/src/config/conexion.js
import 'dotenv/config'; // importamos las variables de entorno
import mysql from 'mysql2/promise'; // Agregamos '/promise' para poder usar async/await después

// Configuración del Pool de conexiones
const pool = mysql.createPool({
  host: process.env.MYSQLHOST,
  user: process.env.MYSQLUSER,
  password: process.env.MYSQLPASSWORD,
  database: process.env.MYSQLDATABASE,
  port: process.env.MYSQLPORT,
  waitForConnections: true,  // El pool esperará si todas las conexiones están en uso.
  connectionLimit: 10,       // Número máximo de conexiones simultáneas.
  queueLimit: 0,             // No hay límite para la cola de espera de peticiones.
  
  // ⚡ OPCIONES PARA EVITAR 'ECONNRESET' Y CONEXIONES CAÍDAS
  enableKeepAlive: true,        // Mantiene la TCP Connection activa enviando pings periódicos
  keepAliveInitialDelay: 10000, // Envía el primer ping a los 10 segundos de inactividad
  connectTimeout: 20000         // Límite de tiempo (20s) para reintentar conectar si la red falla
});

// ✅ Exportamos el pool con la sintaxis moderna
export default pool;