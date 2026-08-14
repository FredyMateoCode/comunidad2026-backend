// Modelo para actualizar el estado del comunero y registrar la auditoría en historial_cambios

import pool from '../configuracion/conexion.js';

export const actualizarEstadoComunero2026 = async (dni_com, estado_com, id_us) => {
    // 1. Consulta para actualizar el estado del comunero
    const sqlComunero = 'UPDATE comuneros2026 SET estado_com = ? WHERE dni_com = ?';
    
    // 2. Consulta para insertar el registro en el historial de cambios
    const sqlHistorial = `
        INSERT INTO historial_cambios (dni_com, tipo_operacion, datos_anteriores, datos_nuevos, id_us)
        VALUES (?, ?, ?, ?, ?)
    `;

    const accionTexto = Number(estado_com) === 1 ? 'ACTIVAR' : 'DESACTIVAR';
    const datosNuevos = JSON.stringify({ estado_com });

    try {
        // Ejecutamos la actualización en comuneros2026
        const [resultado] = await pool.query(sqlComunero, [estado_com, dni_com]);

        // Si la actualización fue exitosa, registramos en el historial
        if (resultado.affectedRows > 0) {
            await pool.query(sqlHistorial, [
                dni_com,
                `CAMBIO_ESTADO_${accionTexto}`,
                null, // o el JSON con el estado anterior si lo manejas
                datosNuevos,
                id_us
            ]);
        }

        return resultado;

    } catch (error) {
        throw error;
    }
};