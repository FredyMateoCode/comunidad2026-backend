import pool from '../configuracion/conexion.js';

// Función para obtener los caseríos
export const mostrarUsufructos = async () => {
    try {
        const [lineas] = await pool.query(
            'SELECT id_usu, nombre_usu, id_cas, reg_usu FROM usufructos'
        );
        
        // Retornamos todo el arreglo de caseríos
        return lineas;
    } catch (error) {
        console.error("Error en el modelo para mostrar caseríos", error);
        throw error;
    }
};