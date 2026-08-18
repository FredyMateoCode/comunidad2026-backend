import pool from '../configuracion/conexion.js';

// Función para obtener los usuarios
export const mostrarUsuarios = async () => {
    try {
        const [lineas] = await pool.query(
            `SELECT 
              u.id_us,
              u.dni_us,
              u.nombres_us,
              u.apellidos_us,
              u.celular_us,
              u.usuario_us,
              u.id_rol,
              r.nombre_rol,
              u.fecha_us,
              u.estado_us
            FROM usuarios u
            INNER JOIN roles r ON u.id_rol = r.id_rol
            WHERE u.id_rol <> 8
            ORDER BY u.id_us ASC;` 
        );
        
        // Retornamos todo el arreglo de Usuarios
        return lineas;
    } catch (error) {
        console.error("Error en el modelo para mostrar Usuarios", error);
        throw error;
    }
};