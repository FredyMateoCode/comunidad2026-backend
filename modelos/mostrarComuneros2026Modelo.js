// Modelo para mostrar todos lo comuneros antes de ingresar a su ficha (consulta pequeña) para Buscador.

// ✅ 1. Importación la conexiona a la base de datos emdiante el archivo conexion.js (Importacion moderana siempre incluir .js)
import pool from '../configuracion/conexion.js';

// ✅ 2. Creamos una función asíncrona (async / await)
export const obtenerComuneros2026 = async () => {
    const consulta = 'SELECT dni_com, ap_paterno_com, ap_materno_com, nombres_com FROM comuneros2026';
    
    try {
        const [resultados] = await pool.query(consulta);
        return resultados;
    } catch (error) {
        // Si hay un error con la base de datos, lo lanzamos para que el controlador lo capture
        throw error;
    }
};