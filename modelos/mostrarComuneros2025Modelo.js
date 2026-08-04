// backend/src/models/comuneroModel.js

// ✅ 1. Importación moderna (Recuerda incluir la extensión .js en tus archivos locales)
import pool from '../configuracion/conexion.js';

// ✅ 2. Convertimos la función a una función asíncrona (async / await)
export const obtenerComuneros2025 = async () => {
    const consulta = 'SELECT * FROM comuneros2025';
    
    try {
        const [resultados] = await pool.query(consulta);
        return resultados;
    } catch (error) {
        // Si hay un error con la base de datos, lo lanzamos para que el controlador lo capture
        throw error;
    }
};