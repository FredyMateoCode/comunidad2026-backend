import fs from 'fs';
import path from 'path';
import { supabase } from '../configuracion/supabaseClient.js';
import { crearComuneroModelo } from '../modelos/crearComuneroModelo.js';

export const crearComuneroControlador = async (req, res) => {
  try {
    console.log("📥 Body recibido:", req.body);
    if (req.file) {
      console.log("📸 Archivo/Foto recibida:", req.file.originalname);
    }

    const b = req.body;

    // Helper para obtener valores probando distintas variantes
    const obtenerCampo = (...claves) => {
      for (const clave of claves) {
        if (b[clave] !== undefined && b[clave] !== 'undefined' && b[clave] !== 'null' && b[clave] !== '') {
          return b[clave];
        }
      }
      return null;
    };

    // Helper seguro para parsear los JSON de las pestañas
    const parsearJSON = (clave, valorPorDefecto) => {
      const valor = b[clave];
      if (!valor || valor === 'undefined' || valor === 'null') return valorPorDefecto;
      if (typeof valor === 'object') return valor;
      try {
        return JSON.parse(valor);
      } catch (err) {
        console.warn(`Error parseando JSON de ${clave}:`, err.message);
        return valorPorDefecto;
      }
    };

    // Extraer DNI antes para renombrar la foto correctamente
    const dniComunero = obtenerCampo('dni_com', 'dni', 'dniCom');

    // ─────────────────────────────────────────────────────────────────
    // 🟢 GESTIÓN DINÁMICA DE FOTO SEGÚN ENTORNO
    // ─────────────────────────────────────────────────────────────────
    if (req.file && dniComunero) {
      const nombreFoto = `${dniComunero}.jpg`;
      const esProduccion = process.env.NODE_ENV === 'production' || process.env.RENDER === 'true';

      if (esProduccion) {
        // PRODUCCIÓN (Render -> Supabase Storage)
        console.log(`☁️ Subiendo foto ${nombreFoto} a Supabase...`);

        const { error: errorSupabase } = await supabase.storage
          .from('comunidad')
          .upload(nombreFoto, req.file.buffer, {
            contentType: req.file.mimetype || 'image/jpeg',
            upsert: true // Reemplaza la foto si ya existe
          });

        if (errorSupabase) {
          console.error("❌ Error al subir foto a Supabase:", errorSupabase.message);
        } else {
          console.log(`✅ Foto ${nombreFoto} subida a Supabase exitosamente.`);
        }
      } else {
        // DESARROLLO (Local -> Carpeta de Assets)
        try {
          const rutaDestino = path.join(process.cwd(), '../frontend/src/assets/imagenes/fotos', nombreFoto);
          
          fs.writeFileSync(rutaDestino, req.file.buffer);
          console.log(`✅ Foto ${nombreFoto} guardada localmente en assets.`);
        } catch (errLocal) {
          console.error("⚠️ Error al guardar foto local:", errLocal.message);
        }
      }
    }
    // ─────────────────────────────────────────────────────────────────

    const datosPayload = {
      // Datos Generales
      dni_com: dniComunero,
      nombres_com: obtenerCampo('nombres_com', 'nombres', 'nombresCom'),
      ap_paterno_com: obtenerCampo('ap_paterno_com', 'ap_paterno', 'apPaterno', 'paterno'),
      ap_materno_com: obtenerCampo('ap_materno_com', 'ap_materno', 'apMaterno', 'materno'),
      num_carne_com: obtenerCampo('num_carne_com', 'num_carne', 'numCarne', 'carne'),
      condicion_com: obtenerCampo('condicion_com', 'condicion', 'condicionCom'),
      fecha_nac_com: obtenerCampo('fecha_nac_com', 'fecha_nacimiento', 'fechaNac', 'fechaNacimiento'),
      genero_com: obtenerCampo('genero_com', 'genero', 'generoCom'),
      domicilio_com: obtenerCampo('domicilio_com', 'domicilio', 'direccion'),
      anio_ingreso_com: obtenerCampo('anio_ingreso_com', 'anio_ingreso', 'anioIngreso'),
      lugar_nacimiento_com: obtenerCampo('lugar_nacimiento_com', 'lugar_nacimiento', 'lugarNacimiento'),
      
      est_civil_com: obtenerCampo('est_civil_com', 'estado_civil_com', 'est_civil', 'estadoCivil', 'estado_civil'),
      
      g_instruccion_com: obtenerCampo('g_instruccion_com', 'g_instruccion', 'gradoInstruccion', 'grado_instruccion'),
      celular_com: obtenerCampo('celular_com', 'celular', 'telefono'),
      id_usu: obtenerCampo('id_usu', 'id_cas', 'id_caserio', 'caserioId', 'idUsu'),
      id_cas: obtenerCampo('id_cas', 'id_caserio'),
      estado_com: obtenerCampo('estado_com', 'estado') ?? 1,
      id_us: obtenerCampo('id_us', 'id_usuario', 'idUsuario', 'userId'),

      // Parseo y captura de las pestañas (Tabs)
      datos_conyuge: parsearJSON('datos_conyuge', {}),
      lista_hijos: parsearJSON('lista_hijos', []),
      lista_cargos: parsearJSON('lista_cargos', []),
      lista_antepasados: parsearJSON('lista_antepasados', [])
    };

    // Limpiamos la propiedad foto ya que no existe esa columna en MySQL
    delete datosPayload.foto;

    console.log("📦 Payload completo y parseado a enviar a la BD:", datosPayload);

    await crearComuneroModelo(datosPayload);

    return res.status(201).json({
      success: true,
      message: 'Comunero registrado correctamente.'
    });

  } catch (error) {
    console.error("Error en crearComuneroControlador:", error);

    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({
        message: 'El DNI ingresado ya se encuentra registrado.'
      });
    }

    return res.status(500).json({
      message: 'Error interno del servidor al procesar el registro.'
    });
  }
};