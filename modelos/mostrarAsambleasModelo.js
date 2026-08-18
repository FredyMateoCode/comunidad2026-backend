import pool from '../configuracion/conexion.js';

// Función para obtener los usuarios
export const mostrarAsambleas = async () => {
    try {
        const [lineas] = await pool.query(
            `SELECT
                id_asamblea,
                nombre_asamblea,
                tipo_asamblea,
                fecha_asamblea,
                multa_inasistencia,
                reg_asamblea
            FROM asambleas;
            ` 
        );
        
        // Retornamos todo el arreglo de Usuarios
        return lineas;
    } catch (error) {
        console.error("Error en el modelo para mostrar Asambleas", error);
        throw error;
    }
};