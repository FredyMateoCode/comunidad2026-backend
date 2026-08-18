import pool from '../configuracion/conexion.js';
import bcrypt from 'bcryptjs'; // 👈 Importas bcryptjs

export const crearUsuarioModelo = async (datosUsuario) => {
  const {
    nombres_us,
    apellidos_us,
    dni_us,
    celular_us,
    usuario_us,
    password_us,
    id_rol,
    estado_us,
    id_us // ID del usuario auditor
  } = datosUsuario;

  const conexion = await pool.getConnection();

  try {
    await conexion.beginTransaction();

    // 🔴 Encriptar la contraseña antes de guardar
    const saltRounds = 10;
    const passwordHash = await bcrypt.hash(password_us, saltRounds);

    // 1. Insertar el registro en la tabla 'usuarios'
    const queryUsuario = `
      INSERT INTO usuarios 
      (nombres_us, apellidos_us, dni_us, celular_us, usuario_us, password_us, id_rol, estado_us)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const [resUsuario] = await conexion.query(queryUsuario, [
      nombres_us,
      apellidos_us,
      dni_us,
      celular_us,
      usuario_us,
      passwordHash, // 👈 Pasas la contraseña encriptada (Hash)
      id_rol,
      estado_us ?? 1
    ]);

    // 2. Preparar los datos del usuario recién creado para el JSON de auditoría
    // (Por seguridad, NO guardamos el hash de la contraseña en los logs de auditoría)
    const datosNuevosJson = JSON.stringify({
      id_us_creado: resUsuario.insertId,
      nombres_us,
      apellidos_us,
      dni_us,
      celular_us,
      usuario_us,
      id_rol,
      estado_us: estado_us ?? 1
    });

    // 3. Registrar en 'historial_cambios'
    const queryHistorial = `
      INSERT INTO historial_cambios 
      (dni_com, tipo_operacion, datos_anteriores, datos_nuevos, id_us)
      VALUES (?, ?, ?, ?, ?)
    `;

    await conexion.query(queryHistorial, [
      null,                 // dni_com
      'INSERT_USUARIO',     // tipo_operacion
      null,                 // datos_anteriores
      datosNuevosJson,      // datos_nuevos
      id_us                 // id_us del usuario auditor
    ]);

    await conexion.commit();
    return resUsuario;

  } catch (error) {
    await conexion.rollback();
    throw error;
  } finally {
    conexion.release();
  }
};