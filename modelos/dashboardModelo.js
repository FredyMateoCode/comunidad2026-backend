import pool from '../configuracion/conexion.js';

export const obtenerEstadisticasDashboard = async () => {
  try {
    // 1. Total y estado de comuneros
    const [[kpisComuneros]] = await pool.query(
      `SELECT 
        COUNT(*) AS totalComuneros,
        SUM(CASE WHEN estado_com = 1 THEN 1 ELSE 0 END) AS comunerosActivos,
        SUM(CASE WHEN estado_com = 0 THEN 1 ELSE 0 END) AS comunerosInactivos
       FROM comuneros2026`
    );

    // 2. Total de usuarios
    const [[kpisUsuarios]] = await pool.query(
      `SELECT COUNT(*) AS totalUsuarios FROM usuarios`
    );

    // 3. Distribución de comuneros por condición (Ej. Empadronado, Posicionario, etc.)
    const [comunerosPorCondicion] = await pool.query(
      `SELECT 
        condicion_com AS condicion,
        COUNT(codigo_com) AS cantidad
       FROM comuneros2026
       GROUP BY condicion_com
       ORDER BY cantidad DESC;`
    );

    // 4. Distribución de usuarios por rol
    const [usuariosPorRol] = await pool.query(
      `SELECT 
        r.nombre_rol AS rol,
        COUNT(u.id_us) AS cantidad
       FROM usuarios u
       INNER JOIN roles r ON u.id_rol = r.id_rol
       GROUP BY u.id_rol, r.nombre_rol;`
    );

    // 5. Total Comuneros por Caserío y Condición (¡Ahora ejecutándose correctamente!)
    const [comunerosPorCaserio] = await pool.query(
      `SELECT 
        c.nombre_cas AS caserio,
        co.condicion_com,
        COUNT(co.dni_com) AS total_comuneros
       FROM comuneros2026 co
       JOIN usufructos u ON co.id_usu = u.id_usu
       JOIN caserios c ON u.id_cas = c.id_cas
       GROUP BY c.nombre_cas, co.condicion_com
       ORDER BY c.nombre_cas, co.condicion_com;`
    );

    return {
      kpis: {
        totalComuneros: kpisComuneros.totalComuneros || 0,
        comunerosActivos: kpisComuneros.comunerosActivos || 0,
        comunerosInactivos: kpisComuneros.comunerosInactivos || 0,
        totalUsuarios: kpisUsuarios.totalUsuarios || 0,
      },
      comunerosPorCondicion,
      usuariosPorRol,
      comunerosPorCaserio, // <--- Añadido aquí para que viaje al frontend
    };
  } catch (error) {
    console.error("Error en el modelo del Dashboard", error);
    throw error;
  }
};