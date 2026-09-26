import pool from '../configuracion/conexion.js';

export const comuneroModel = {
  actualizarComunero: async (datos) => {
    console.log("📥 LO QUE RECIBE EL MODELO:", datos.ap_paterno_com);
    const {
      dni_com,
      id_us,
      datos_conyuge,
      lista_hijos,
      lista_cargos,
      lista_antepasados,
      ...camposComunero
    } = datos;

    // 🛑 1. PARSEO OBLIGATORIO DE JSONS
    const conyuge = typeof datos_conyuge === 'string' 
      ? JSON.parse(datos_conyuge || '{}') 
      : (datos_conyuge || {});

    let hijos = typeof lista_hijos === 'string' 
      ? JSON.parse(lista_hijos || '[]') 
      : (lista_hijos || []);

    let cargos = typeof lista_cargos === 'string' 
      ? JSON.parse(lista_cargos || '[]') 
      : (lista_cargos || []);

    let antepasados = typeof lista_antepasados === 'string' 
      ? JSON.parse(lista_antepasados || '[]') 
      : (lista_antepasados || []);

    const connection = await pool.getConnection();

    try {
      await connection.beginTransaction();

      // 1. Obtener estado anterior del comunero para Auditoría
      const [filasAnt] = await connection.query('SELECT * FROM comuneros2026 WHERE dni_com = ?', [dni_com]);
      if (filasAnt.length === 0) throw new Error('El comunero no existe.');
      const datosAnteriores = filasAnt[0];

      // 2. LISTA BLANCA DE COLUMNAS EN TU TABLA
      const camposValidosComunero = [
        'dni_com', 
        'num_carne_com',
        'nombres_com', 
        'ap_paterno_com', 
        'ap_materno_com',
        'fecha_nac_com', 
        'celular_com', 
        'domicilio_com',
        'est_civil_com', 
        'id_caserio_com', 
        'id_condicion_com', 
        'condicion_com', 
        'foto_com', 
        'genero_com', 
        'g_instruccion_com', 
        'ocupacion_com',
        'anio_ingreso_com', 
        'lugar_nacimiento_com',
        'reempadronamiento_com',
        'estado_com',
        'id_usu'
      ];

      const asignaciones = [];
      const valoresCrudos = [];
      const datosNuevosObj = {};

      Object.keys(camposComunero).forEach((key) => {
        if (
          camposValidosComunero.includes(key) &&
          camposComunero[key] !== undefined &&
          camposComunero[key] !== null
        ) {
          let valor = camposComunero[key];

          if (key.includes('ap_')) {
            console.log(`🚨 [${key}] Tipo: ${typeof valor} | Valor: "${valor}" | Longitud: ${String(valor).length}`);
          }

          // Corrección: Validar estrictamente formato de fecha ISO (ej: 2026-09-26T...) en lugar de buscar letras sueltas
          if (typeof valor === 'string' && /^\d{4}-\d{2}-\d{2}T/.test(valor)) {
            valor = valor.split('T')[0];
          }

          asignaciones.push(`${key} = ?`);
          valoresCrudos.push(valor);
          datosNuevosObj[key] = valor;
        }
      });

      // Creamos el array final copiando explícitamente para bloquear cualquier mutación externa
      const valores = [...valoresCrudos];
      console.log("🔥 APELLIDO ANTES DE MYSQL:", valores[2]);
      console.log("🔥 SEGUNDO APELLIDO ANTES DE MYSQL:", valores[3]);

      // Ejecutar UPDATE en comuneros2026
      if (asignaciones.length > 0) {
        valores.push(dni_com);

        console.log("SQL A EJECUTAR:", `UPDATE comuneros2026 SET ${asignaciones.join(', ')} WHERE dni_com = ?`);
        console.log("VALORES FINALES AISLADOS PARA MYSQL:", valores);

        await connection.query(
          `UPDATE comuneros2026 SET ${asignaciones.join(', ')} WHERE dni_com = ?`,
          valores
        );
      }
      
      // ─────────────────────────────────────────────────────────────────
      // 🟢 3. PROCESAR CÓNYUGE
      // ─────────────────────────────────────────────────────────────────
      await connection.query('DELETE FROM conyuges WHERE dni_com = ?', [dni_com]);

      const dniConyugeVal = conyuge.dni_con || conyuge.dni || conyuge.dni_conyuge || '';

      if (dniConyugeVal || conyuge.nombres_con || conyuge.nombre) {
        const nombresVal = conyuge.nombres_con || conyuge.nombres || conyuge.nombre || '';
        const apPaternoVal = conyuge.ap_paterno_con || conyuge.ap_paterno || '';
        const apMaternoVal = conyuge.ap_materno_con || conyuge.ap_materno || '';
        const celularVal = conyuge.celular_con || conyuge.celular || '';

        let fechaNacVal = conyuge.fecha_nac_con || conyuge.fecha_nac || null;
        if (typeof fechaNacVal === 'string' && /^\d{4}-\d{2}-\d{2}T/.test(fechaNacVal)) {
          fechaNacVal = fechaNacVal.split('T')[0];
        }
        if (!fechaNacVal || String(fechaNacVal).trim() === '') fechaNacVal = null;

        const lugarNacVal = conyuge.lugar_nac_con || conyuge.lugar_nac || null;
        const estCivilVal = conyuge.est_civil_con || conyuge.est_civil || null;
        const gradoVal = conyuge.grado_con || conyuge.grado || null;

        await connection.query(`
          INSERT INTO conyuges (
            dni_com, 
            dni_con, 
            nombres_con, 
            ap_paterno_con, 
            ap_materno_con, 
            celular_con,
            fecha_nac_con,
            lugar_nac_con,
            est_civil_con,
            grado_con
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `, [
          dni_com,
          dniConyugeVal,
          nombresVal,
          apPaternoVal,
          apMaternoVal,
          celularVal,
          fechaNacVal,
          lugarNacVal,
          estCivilVal,
          gradoVal
        ]);
      }

      // 4. Procesar HIJOS
      if (Array.isArray(hijos) && hijos.length > 0) {
        await connection.query('DELETE FROM hijos WHERE dni_com = ?', [dni_com]);

        const valoresHijos = hijos.map(hijo => {
          let fechaHijo = hijo.fecha_nac_hijo || hijo.fecha_nac || hijo.fechanac || null;
          if (typeof fechaHijo === 'string' && /^\d{4}-\d{2}-\d{2}T/.test(fechaHijo)) {
            fechaHijo = fechaHijo.split('T')[0];
          }

          const apellidos = hijo.apellidos_hijo || hijo.apellidos || hijo.apellido || '';
          const nombres = hijo.nombres_hijo || hijo.nombres || hijo.nombre || '';
          const dniHijo = hijo.dni_hijo || hijo.dni || null;

          return [apellidos, nombres, fechaHijo, dniHijo, dni_com];
        });

        const hijosValidos = valoresHijos.filter(h => h[0] !== '' || h[1] !== '');

        if (hijosValidos.length > 0) {
          await connection.query(
            'INSERT INTO hijos (apellidos_hijo, nombres_hijo, fecha_nac_hijo, dni_hijo, dni_com) VALUES ?',
            [hijosValidos]
          );
        }
      }

      // 5. Procesar CARGOS
      if (Array.isArray(cargos) && cargos.length > 0) {
        await connection.query('DELETE FROM cargos WHERE dni_com = ?', [dni_com]);

        const valoresCargos = cargos.map(cargo => {
          const nombreCargo = cargo.nombre_cargo || cargo.cargo || cargo.nombre || '';
          const anioCargo = cargo.anio_cargo || cargo.anio || cargo.periodo || new Date().getFullYear();
          return [nombreCargo, anioCargo, dni_com];
        });

        const cargosValidos = valoresCargos.filter(c => c[0] !== '');

        if (cargosValidos.length > 0) {
          await connection.query(
            'INSERT INTO cargos (nombre_cargo, anio_cargo, dni_com) VALUES ?',
            [cargosValidos]
          );
        }
      }

      // 6. Procesar ANTEPASADOS
      if (Array.isArray(antepasados) && antepasados.length > 0) {
        await connection.query('DELETE FROM antepasados WHERE dni_com = ?', [dni_com]);

        const valoresAntepasados = antepasados.map(ant => {
          const apellidos = ant.apellidos_ant || ant.apellidos || '';
          const nombres = ant.nombres_ant || ant.nombres || ant.nombre || ''; 
          const tipo = ant.tipo_ant || ant.tipo || ant.parentesco || '';
          const vive = ant.vive_ant !== undefined ? ant.vive_ant : (ant.vive !== undefined ? ant.vive : 1);

          return [apellidos, nombres, tipo, vive, dni_com];
        });

        const antepasadosValidos = valoresAntepasados.filter(a => a[0] !== '' || a[1] !== '');

        if (antepasadosValidos.length > 0) {
          await connection.query(
            'INSERT INTO antepasados (apellidos_ant, nombres_ant, tipo_ant, vive_ant, dni_com) VALUES ?',
            [antepasadosValidos]
          );
        }
      }

      // 7. Registrar AUDITORÍA
      await connection.query(`
        INSERT INTO historial_cambios (dni_com, tipo_operacion, datos_anteriores, datos_nuevos, id_us)
        VALUES (?, ?, ?, ?, ?)
      `, [
        dni_com,
        'ACTUALIZAR_COMUNERO',
        JSON.stringify(datosAnteriores),
        JSON.stringify(datosNuevosObj),
        id_us || null
      ]);

      await connection.commit();
      return { status: 'success', message: 'Ficha del comunero actualizada correctamente' };

    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  }
};