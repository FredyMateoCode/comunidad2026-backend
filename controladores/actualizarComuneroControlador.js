import fs from 'fs';
import path from 'path';
import { supabase } from '../configuracion/supabaseClient.js';
import { comuneroModel } from '../modelos/actualizarComuneroModelo.js';

export const actualizarComunero = async (req, res) => {
  try {

    //Ver qué llega desde el frontend:
    console.log("📥 REQUET BODY RECIBIDO EN BACKEND:", req.body);

    const archivoImagen = req.file;

    // 1. Capturamos los datos enviados
    const datosUnificados = {
      ...req.body,
      ...req.params,
      id_us: req.usuario?.id_usu || req.body.id_us
    };

    const dniComunero = datosUnificados.dni || datosUnificados.dni_com;

    if (!dniComunero) {
      return res.status(400).json({ 
        ok: false, 
        mensaje: 'El DNI del comunero es obligatorio.' 
      });
    }

    // ─────────────────────────────────────────────────────────────────
    // 🟢 SUBIDA FÍSICA DE LA FOTO (Solo si enviaron un archivo)
    // ─────────────────────────────────────────────────────────────────
    if (archivoImagen && archivoImagen.buffer) {
      const nombreFoto = `${dniComunero}.jpg`;
      const esProduccion = process.env.NODE_ENV === 'production' || process.env.RENDER === 'true';

      if (esProduccion) {
        // PRODUCCIÓN: Guardar en Supabase Storage
        console.log(`☁️ Subiendo foto ${nombreFoto} a Supabase...`);

        const { error: errorSupabase } = await supabase.storage
          .from('comunidad')
          .upload(nombreFoto, archivoImagen.buffer, {
            contentType: archivoImagen.mimetype || 'image/jpeg',
            upsert: true
          });

        if (errorSupabase) {
          console.error("❌ Error en Supabase:", errorSupabase.message);
          return res.status(500).json({
            ok: false,
            mensaje: 'Error al subir la foto a Supabase Storage',
            error: errorSupabase.message
          });
        }
        console.log(`✅ Foto ${nombreFoto} subida a Supabase exitosamente.`);

      } else {
        // DESARROLLO: Guardar en carpeta física local
        try {
          const carpetaFotos = path.join(process.cwd(), '../frontend/src/assets/imagenes/fotos');

          if (!fs.existsSync(carpetaFotos)) {
            fs.mkdirSync(carpetaFotos, { recursive: true });
          }

          fs.writeFileSync(path.join(carpetaFotos, nombreFoto), archivoImagen.buffer);
          console.log(`✅ Foto ${nombreFoto} guardada en assets local.`);

        } catch (errFotoLocal) {
          console.error("⚠️ Error guardando archivo local:", errFotoLocal.message);
        }
      }
    }
    // ─────────────────────────────────────────────────────────────────

    // Limpieza de campos extras antes de pasar a MySQL
    delete datosUnificados.dni_conyuge;


    // 🔍 VER QUÉ SE LE ENVÍA EXACTAMENTE AL MODELO:
    console.log("📤 DATOS ENVIADOS AL MODELO:", datosUnificados);

    // 2. Actualización directa de los datos en MySQL
    const comuneroActualizado = await comuneroModel.actualizarComunero(datosUnificados);

    return res.status(200).json({
      ok: true,
      mensaje: 'Comunero actualizado correctamente',
      data: comuneroActualizado
    });

  } catch (error) {
    console.error('❌ Error en actualizarComunero:', error);
    return res.status(500).json({
      ok: false,
      mensaje: 'Error interno del servidor al actualizar el comunero',
      error: error.message
    });
  }
};

export default actualizarComunero;