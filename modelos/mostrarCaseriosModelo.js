import pool from '../configuracion/conexion.js';

// Función para obtener los caseríos
export const mostrarCaserios = async () => {
    try {
        const [lineas] = await pool.query(
            'SELECT id_cas, nombre_cas FROM caserios'
        );
        
        // Retornamos todo el arreglo de caseríos
        return lineas;
    } catch (error) {
        console.error("Error en el modelo para mostrar caseríos", error);
        throw error;
    }
};