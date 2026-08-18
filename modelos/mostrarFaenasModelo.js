import pool from '../configuracion/conexion.js';

// Función para obtener los usuarios
export const mostrarFaenas = async () => {
    try {
        const [lineas] = await pool.query(
            `SELECT
                id_faena,
                nombre_faena,
                lugar_faena,
                fecha_faena,
                multa_faena,
                reg_faena
            FROM faenas;
            ` 
            
            
            
        );
        
        // Retornamos todo el arreglo de Usuarios
        return lineas;
    } catch (error) {
        console.error("Error en el modelo para mostrar Faenas", error);
        throw error;
    }
};