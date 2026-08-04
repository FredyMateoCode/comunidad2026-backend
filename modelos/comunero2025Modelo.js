import pool from '../configuracion/conexion.js';

// Función para obtener los datos completos de un comunero por su número de DNI
export const obtenerDatosComuneroPorDNI = async (dni) => {
    try {
        // Ejecutamos la consulta SQL buscando coincidencia exacta con el DNI
        const [lineas] = await pool.query(
            'SELECT nombres_com, apellidos_com, dni_com, caserio_com, majada_com, carne_com, condicion_com FROM comuneros2025 WHERE dni_com = ?', 
            [dni]
        );
        
        // Retornamos el primer registro encontrado (o undefined si no existe)
        return lineas[0];
    } catch (error) {
        console.error("Error en el modelo al buscar comunero por DNI:", error);
        throw error;
    }
};