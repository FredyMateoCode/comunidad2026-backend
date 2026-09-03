// Modelo que consulta todos los datos de los comuneros - Ficha del Comunero 2026
import pool from '../configuracion/conexion.js';

// Función para obtener los datos completos de un comunero por su número de DNI
export const obtenerFichaComuneroPorDNI = async (dni) => {
  try {
    const query = `
      SELECT 
        c.*,
        u.nombre_usu AS nombre_usufructo,
        cas.nombre_cas AS nombre_caserio,

        -- 1. Hijos registrados
        (SELECT JSON_ARRAYAGG(
                    JSON_OBJECT('id', id_hijo, 'nombre', nombres_hijo, 'apellidos', apellidos_hijo, 'dni', dni_hijo, 'fecha_nac', fecha_nac_hijo)
                ) 
         FROM hijos WHERE dni_com = c.dni_com) AS lista_hijos,
         
        -- 2. Cónyuge
          (SELECT JSON_OBJECT(
              'nombre', nombres_con, 
              'ap_paterno', ap_paterno_con, 
              'ap_materno', ap_materno_con, 
              'dni', dni_con, 
              'celular', celular_con,
              'fecha_nac', fecha_nac_con,
              'lugar_nac', lugar_nac_con,
              'est_civil', est_civil_con,
              'grado', grado_con
          ) FROM conyuges WHERE dni_com = c.dni_com LIMIT 1) AS datos_conyuge,
         
        -- 3. Cargos desempeñados
        (SELECT JSON_ARRAYAGG(
                    JSON_OBJECT('cargo', nombre_cargo, 'anio', anio_cargo)
                ) 
         FROM cargos WHERE dni_com = c.dni_com) AS lista_cargos,
         
        -- 4. Antepasados
        (SELECT JSON_ARRAYAGG(
                    JSON_OBJECT('tipo', tipo_ant, 'nombre', nombres_ant, 'apellidos', apellidos_ant, 'vive', vive_ant)
                ) 
         FROM antepasados WHERE dni_com = c.dni_com) AS lista_antepasados,

        -- 5. Asistencia a Asambleas
        (SELECT JSON_ARRAYAGG(
                    JSON_OBJECT('asamblea', a.nombre_asamblea, 'fecha', a.fecha_asamblea, 'asistio', aa.asistio, 'observacion', aa.observacion)
                ) 
         FROM asistencia_asambleas aa
         INNER JOIN asambleas a ON aa.id_asamblea = a.id_asamblea
         WHERE aa.dni_com = c.dni_com) AS historial_asambleas,

        -- 6. Cumplimiento de Faenas
        (SELECT JSON_ARRAYAGG(
                    JSON_OBJECT('faena', f.nombre_faena, 'lugar', f.lugar_faena, 'fecha', f.fecha_faena, 'estado', cf.estado_cumplimiento, 'observacion', cf.observacion)
                ) 
         FROM cumplimiento_faenas cf
         INNER JOIN faenas f ON cf.id_faena = f.id_faena
         WHERE cf.dni_com = c.dni_com) AS historial_faenas,

        -- 7. Antecedentes directos del comunero
        (SELECT JSON_ARRAYAGG(
                    JSON_OBJECT('id_ant', id_ant_com, 'fecha', fecha_incidente, 'motivo', motivo, 'estado', estado)
                ) 
         FROM antecedentes_comuneros WHERE dni_com = c.dni_com) AS antecedentes_comunero,

        -- 8. Antecedentes de los hijos del comunero
        (SELECT JSON_ARRAYAGG(
                    JSON_OBJECT('dni_hijo', ah.dni_hijo, 'fecha', ah.fecha_incidente, 'motivo', ah.motivo, 'estado', ah.estado)
                ) 
         FROM antecedentes_hijos ah
         INNER JOIN hijos h ON ah.dni_hijo = h.dni_hijo
         WHERE h.dni_com = c.dni_com) AS antecedentes_hijos

      FROM comuneros2026 c
      LEFT JOIN usufructos u ON c.id_usu = u.id_usu
      LEFT JOIN caserios cas ON u.id_cas = cas.id_cas
      WHERE c.dni_com = ?
    `;

    // Ejecutamos la consulta pasando el DNI dinámico en el array de valores
    const [lineas] = await pool.query(query, [dni]);

    if (lineas.length === 0) {
      return null;
    }

    const ficha = lineas[0];

    // Ayuda para parsear campos JSON si el driver de Mysql los devuelve como texto
    const parsearJSON = (campo) => {
      if (!campo) return [];
      return typeof campo === 'string' ? JSON.parse(campo) : campo;
    };

    // Aseguramos que los campos relacionales sean arreglos u objetos utilizables en React
    return {
      ...ficha,
      lista_hijos: parsearJSON(ficha.lista_hijos),
      datos_conyuge: typeof ficha.datos_conyuge === 'string' ? JSON.parse(ficha.datos_conyuge) : ficha.datos_conyuge,
      lista_cargos: parsearJSON(ficha.lista_cargos),
      lista_antepasados: parsearJSON(ficha.lista_antepasados),
      historial_asambleas: parsearJSON(ficha.historial_asambleas),
      historial_faenas: parsearJSON(ficha.historial_faenas),
      antecedentes_comunero: parsearJSON(ficha.antecedentes_comunero),
      antecedentes_hijos: parsearJSON(ficha.antecedentes_hijos),
    };

  } catch (error) {
    console.error("Error en el modelo al consultar la ficha completa por DNI:", error);
    throw error;
  }
};