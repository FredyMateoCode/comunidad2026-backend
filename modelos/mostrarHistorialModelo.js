import pool from '../configuracion/conexion.js';

export const mostrarHistorial = async () => {
    try {
        const [lineas] = await pool.query(
            `SELECT 
                h.id_historial, 
                h.dni_com, 
                h.tipo_operacion, 
                h.datos_anteriores, 
                h.datos_nuevos, 
                h.id_us, 
                h.fecha_registro,
                u.dni_us,
                u.nombres_us
            FROM historial_cambios h
            LEFT JOIN usuarios u ON h.id_us = u.id_us
            ORDER BY h.fecha_registro DESC`
        );
        
        console.log("Datos de la base de datos:", lineas[0]); // 👈 Verifica las llaves en la consola
        return lineas;
    } catch (error) {
        console.error("Error en el modelo para mostrar Historial de Cambios", error);
        throw error;
    }
};