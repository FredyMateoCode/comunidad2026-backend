import pool from '../configuracion/conexion.js';

export const crearComuneroModelo = async (datos) => {
  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    const {
      dni_com,
      nombres_com,
      ap_paterno_com,
      ap_materno_com,
      num_carne_com,
      condicion_com,
      fecha_nac_com,
      genero_com,
      domicilio_com,
      anio_ingreso_com,
      lugar_nacimiento_com,
      est_civil_com,
      g_instruccion_com,
      celular_com,
      id_usu,
      estado_com,
      id_us,
      
      // Datos provenientes de los Tabs (pestañas)
      datos_conyuge,
      lista_hijos,
      lista_cargos,
      lista_antepasados
    } = datos;

    // 1. Insertar Comunero en la tabla principal
    const queryComunero = `
      INSERT INTO comuneros2026 (
        num_carne_com, condicion_com, dni_com, ap_paterno_com,
        ap_materno_com, nombres_com, fecha_nac_com, genero_com,
        domicilio_com, anio_ingreso_com, lugar_nacimiento_com,
        est_civil_com, g_instruccion_com, celular_com, id_usu, estado_com
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const valuesComunero = [
      num_carne_com ?? null,
      condicion_com ?? null,
      dni_com ?? null,
      ap_paterno_com ?? null,
      ap_materno_com ?? null,
      nombres_com ?? null,
      fecha_nac_com ?? null,
      genero_com ?? null,
      domicilio_com ?? null,
      anio_ingreso_com ?? null,
      lugar_nacimiento_com ?? null,
      est_civil_com ?? null,
      g_instruccion_com ?? null,
      celular_com ?? null,
      id_usu ? Number(id_usu) : null,
      estado_com !== undefined ? Number(estado_com) : 1
    ];

    const [resultadoComunero] = await connection.execute(queryComunero, valuesComunero);

    // -------------------------------------------------------------
    // 2. TAB CÓNYUGE: Insertar si existen datos del cónyuge
    // -------------------------------------------------------------
    if (datos_conyuge && (datos_conyuge.dni || datos_conyuge.nombre)) {
      const queryConyuge = `
        INSERT INTO conyuges (
          dni_com, dni_con, nombres_con, ap_paterno_con, ap_materno_con, celular_con
        ) VALUES (?, ?, ?, ?, ?, ?)
      `;
      const valuesConyuge = [
        dni_com,
        datos_conyuge.dni || datos_conyuge.dni_con || null,
        datos_conyuge.nombre || datos_conyuge.nombres || datos_conyuge.nombres_con || null,
        datos_conyuge.ap_paterno || datos_conyuge.ap_paterno_con || null,
        datos_conyuge.ap_materno || datos_conyuge.ap_materno_con || null,
        datos_conyuge.celular || datos_conyuge.celular_con || null
      ];
      await connection.execute(queryConyuge, valuesConyuge);
    }

    // -------------------------------------------------------------
    // 3. TAB HIJOS: Iterar e insertar cada hijo
    // -------------------------------------------------------------
    if (Array.isArray(lista_hijos) && lista_hijos.length > 0) {
      const queryHijos = `
        INSERT INTO hijos (
          dni_com, dni_hijo, nombres_hijo, apellidos_hijo, fecha_nac_hijo
        ) VALUES (?, ?, ?, ?, ?)
      `;
      for (const hijo of lista_hijos) {
        if (hijo.nombre || hijo.dni || hijo.apellidos) {
          await connection.execute(queryHijos, [
            dni_com,
            hijo.dni || hijo.dni_hijo || null,
            hijo.nombre || hijo.nombres || hijo.nombres_hijo || null,
            hijo.apellidos || hijo.apellidos_hijo || null,
            hijo.fecha_nac || hijo.fecha_nac_hijo || null
          ]);
        }
      }
    }

    // -------------------------------------------------------------
    // 4. TAB CARGOS: Iterar e insertar cada cargo
    // -------------------------------------------------------------
    if (Array.isArray(lista_cargos) && lista_cargos.length > 0) {
      const queryCargos = `
        INSERT INTO cargos (
          dni_com, anio_cargo, nombre_cargo
        ) VALUES (?, ?, ?)
      `;
      for (const cargo of lista_cargos) {
        if (cargo.cargo || cargo.anio) {
          await connection.execute(queryCargos, [
            dni_com,
            cargo.anio || cargo.anio_cargo || null,
            cargo.cargo || cargo.cargo_car || null
          ]);
        }
      }
    }

    // -------------------------------------------------------------
    // 5. TAB ANTEPASADOS: Iterar e insertar cada antepasado
    // -------------------------------------------------------------
    if (Array.isArray(lista_antepasados) && lista_antepasados.length > 0) {
      const queryAntepasados = `
        INSERT INTO antepasados (
          dni_com, tipo_ant, vive_ant, nombres_ant, apellidos_ant
        ) VALUES (?, ?, ?, ?, ?)
      `;
      for (const ante of lista_antepasados) {
        if (ante.nombre || ante.tipo) {
          await connection.execute(queryAntepasados, [
            dni_com,
            ante.tipo || ante.tipo_ant || null,
            ante.vive !== undefined ? Number(ante.vive) : 1,
            ante.nombre || ante.nombres || ante.nombres_ant || null,
            ante.apellidos || ante.apellidos_ant || null
          ]);
        }
      }
    }

    // -------------------------------------------------------------
    // 6. HISTORIAL DE CAMBIOS
    // -------------------------------------------------------------
    if (id_us) {
      const queryHistorial = `
        INSERT INTO historial_cambios (
          dni_com, 
          tipo_operacion, 
          datos_anteriores, 
          datos_nuevos, 
          id_us
        ) VALUES (?, ?, ?, ?, ?)
      `;

      const datosNuevosGuardados = {
        dni_com,
        nombres_com,
        ap_paterno_com,
        ap_materno_com,
        num_carne_com,
        condicion_com,
        id_usu,
        estado_com,
        datos_conyuge,
        lista_hijos,
        lista_cargos,
        lista_antepasados
      };

      await connection.execute(queryHistorial, [
        dni_com,
        'CREAR',
        null,
        JSON.stringify(datosNuevosGuardados),
        Number(id_us)
      ]);
    }

    // Confirmar la transacción completa
    await connection.commit();
    return resultadoComunero;

  } catch (error) {
    // Si algo falla, revertimos todas las inserciones
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
};