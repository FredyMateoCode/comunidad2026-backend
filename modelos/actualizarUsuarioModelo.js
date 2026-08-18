import pool from '../configuracion/conexion.js';

import bcrypt from 'bcryptjs';

export const actualizarUsuarioModelo = async (id, datos) => {
  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();

    // 1. Obtener los datos actuales antes de la modificación
    const [rowsAnteriores] = await connection.query(
      'SELECT id_us, dni_us, nombres_us, apellidos_us, celular_us, usuario_us, id_rol, estado_us FROM usuarios WHERE id_us = ?',
      [id]
    );

    if (rowsAnteriores.length === 0) {
      throw new Error('USUARIO_NO_ENCONTRADO');
    }

    const datosAnteriores = rowsAnteriores[0];

    // 2. Preparar los campos dinámicos a actualizar en usuarios
    const campos = [];
    const valores = [];

    if (datos.nombres_us !== undefined) { campos.push('nombres_us = ?'); valores.push(datos.nombres_us); }
    if (datos.apellidos_us !== undefined) { campos.push('apellidos_us = ?'); valores.push(datos.apellidos_us); }
    if (datos.dni_us !== undefined) { campos.push('dni_us = ?'); valores.push(datos.dni_us); }
    if (datos.celular_us !== undefined) { campos.push('celular_us = ?'); valores.push(datos.celular_us); }
    if (datos.usuario_us !== undefined) { campos.push('usuario_us = ?'); valores.push(datos.usuario_us); }
    if (datos.id_rol !== undefined) { campos.push('id_rol = ?'); valores.push(datos.id_rol); }
    if (datos.estado_us !== undefined) { campos.push('estado_us = ?'); valores.push(datos.estado_us); }

    // Encriptar contraseña solo si se envía una nueva
    if (datos.password_us) {
      const hashedPassword = await bcrypt.hash(datos.password_us, 10);
      campos.push('password_us = ?');
      valores.push(hashedPassword);
    }

    if (campos.length > 0) {
      valores.push(id);
      const queryUpdate = `UPDATE usuarios SET ${campos.join(', ')} WHERE id_us = ?`;
      await connection.query(queryUpdate, valores);
    }

    // 3. Obtener el estado final actualizado
    const [rowsNuevos] = await connection.query(
      'SELECT id_us, dni_us, nombres_us, apellidos_us, celular_us, usuario_us, id_rol, estado_us FROM usuarios WHERE id_us = ?',
      [id]
    );
    const datosNuevos = rowsNuevos[0];

    // 4. Verificar si el DNI existe en comuneros2026 para cumplir con la Foreign Key
    const [comuneroExiste] = await connection.query(
      'SELECT dni_com FROM comuneros2026 WHERE dni_com = ?',
      [datosNuevos.dni_us]
    );

    const dniParaHistorial = comuneroExiste.length > 0 ? datosNuevos.dni_us : null;

    // 5. Registrar en la tabla historial_cambios (Única declaración de variables)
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
      dniParaHistorial,
      'ACTUALIZACION_USUARIO',
      JSON.stringify(datosAnteriores),
      JSON.stringify(datosNuevos),
      datos.id_us_actualizador || null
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