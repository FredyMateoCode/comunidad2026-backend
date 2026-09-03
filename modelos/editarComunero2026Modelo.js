// Modelo que consulta todos los datos de los comuneros - Editar Ficha del Comunero 2026
import pool from '../configuracion/conexion.js';

// Función para obtener los datos completos de un comunero por su número de DNI
export const obtenerDatosComuneroPorDNI = async (dni) => {
  try {
    const query = `
      SELECT 
        c.*,
        u.id_cas,
        u.nombre_usu AS nombre_usufructo,
        cas.nombre_cas AS nombre_caserio,

        -- 1. Hijos registrados
        (SELECT JSON_ARRAYAGG(
                    JSON_OBJECT('id', id_hijo, 'nombre', nombres_hijo, 'apellidos', apellidos_hijo, 'dni', dni_hijo, 'fecha_nac', fecha_nac_hijo)
                ) 
         FROM hijos WHERE dni_com = c.dni_com) AS lista_hijos,
         
       -- 2. Cónyuge (incluyendo todos los campos)
          (SELECT JSON_OBJECT(
              'dni', dni_con,
              'dni_con', dni_con,
              'nombre', nombres_con,
              'nombres_con', nombres_con,
              'ap_paterno', ap_paterno_con,
              'ap_paterno_con', ap_paterno_con,
              'ap_materno', ap_materno_con,
              'ap_materno_con', ap_materno_con,
              'celular', celular_con,
              'celular_con', celular_con,
              'fecha_nac', fecha_nac_con,
              'fecha_nac_con', fecha_nac_con,
              'lugar_nac', lugar_nac_con,
              'lugar_nac_con', lugar_nac_con,
              'est_civil', est_civil_con,
              'est_civil_con', est_civil_con,
              'grado', grado_con,
              'grado_con', grado_con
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
         FROM antepasados WHERE dni_com = c.dni_com) AS lista_antepasados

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
    };

  } catch (error) {
    console.error("Error en el modelo al consultar la ficha completa por DNI:", error);
    throw error;
  }
};