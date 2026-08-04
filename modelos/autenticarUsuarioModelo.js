// backend/modelos/autenticarUsuarioModelo.js
import pool from '../configuracion/conexion.js';

export const obtenerUsuarioPorNombre = async (usuario) => {
    const consulta = `
        SELECT 
            u.id_us, 
            u.dni_us,
            u.usuario_us, 
            u.password_us,
            u.id_rol, 
            r.nombre_rol AS rol_nombre 
        FROM usuarios u
        INNER JOIN roles r ON u.id_rol = r.id_rol
        WHERE u.usuario_us = ?
    `;

    try {
        // Ejecuta la consulta usando promesas de forma directa
        const [results] = await pool.query(consulta, [usuario]);
        return results[0]; 
    } catch (error) {
        throw error;
    }
};