import pool from '../configuracion/conexion.js';

export const actualizarUsufructoModelo = async (id, datos) => {
  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();

    // 1. Obtener los datos actuales antes de la modificación
    const [rowsAnteriores] = await connection.query(
      'SELECT id_usu, nombre_usu, id_cas FROM usufructos WHERE id_usu = ?',
      [id]
    );

    if (rowsAnteriores.length === 0) {
      throw new Error('USUFRUCTO_NO_ENCONTRADO');
    }

    const datosAnteriores = rowsAnteriores[0];

    // 2. Preparar los campos dinámicos a actualizar en usufructos
    const campos = [];
    const valores = [];

    if (datos.nombre_usu !== undefined) {
      campos.push('nombre_usu = ?');
      valores.push(datos.nombre_usu);
    }
    if (datos.id_cas !== undefined) {
      campos.push('id_cas = ?');
      valores.push(datos.id_cas);
    }

    if (campos.length > 0) {
      valores.push(id);
      const queryUpdate = `UPDATE usufructos SET ${campos.join(', ')} WHERE id_usu = ?`;
      await connection.query(queryUpdate, valores);
    }

    // 3. Obtener el estado final actualizado
    const [rowsNuevos] = await connection.query(
      'SELECT id_usu, nombre_usu, id_cas FROM usufructos WHERE id_usu = ?',
      [id]
    );
    const datosNuevos = rowsNuevos[0];

    // 4. Registrar en la tabla historial_cambios
    const queryHistorial = `
      INSERT INTO historial_cambios (
        dni_com,
        tipo_operacion,
        datos_anteriores,
        datos_nuevos,
        id_us
      ) VALUES (?, ?, ?, ?, ?)
    `;

    const valoresHistorial = [
      null,                                       // dni_com
      'ACTUALIZACION_USUFRUCTO',                  // tipo_operacion
      JSON.stringify(datosAnteriores),           // datos_anteriores
      JSON.stringify(datosNuevos),               // datos_nuevos
      datos.id_us || datos.id_us_actualizador || null // id_us del usuario auditor
    ];

    await connection.query(queryHistorial, valoresHistorial);

    await connection.commit();
    return { affectedRows: 1 };
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
};