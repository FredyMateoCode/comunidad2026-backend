// Ruta: modelos/crearUsufructoModelo.js
import pool from '../configuracion/conexion.js';

export const crearUsufructoModelo = async (datosUsufructo) => {
  const {
    nombre_usu,
    id_cas,
    id_us // ID del usuario auditor
  } = datosUsufructo;

  const conexion = await pool.getConnection();

  try {
    await conexion.beginTransaction();

    // 1. Insertar el registro en la tabla 'usufructos'
    const queryUsufructo = `
      INSERT INTO usufructos 
      (nombre_usu, id_cas)
      VALUES (?, ?)
    `;

    const [resUsufructo] = await conexion.query(queryUsufructo, [
      nombre_usu,
      id_cas
    ]);

    // 2. Preparar el JSON de auditoría con los datos insertados
    const datosNuevosJson = JSON.stringify({
      id_usu: resUsufructo.insertId,
      nombre_usu,
      id_cas
    });

    // 3. Registrar la operación en 'historial_cambios'
    const queryHistorial = `
      INSERT INTO historial_cambios 
      (dni_com, tipo_operacion, datos_anteriores, datos_nuevos, id_us)
      VALUES (?, ?, ?, ?, ?)
    `;

    await conexion.query(queryHistorial, [
      null,                 // dni_com
      'INSERT_USUFRUCTO',   // tipo_operacion
      null,                 // datos_anteriores
      datosNuevosJson,      // datos_nuevos
      id_us                 // id_us del usuario auditor
    ]);

    await conexion.commit();
    return resUsufructo;

  } catch (error) {
    await conexion.rollback();
    throw error;
  } finally {
    conexion.release();
  }
};