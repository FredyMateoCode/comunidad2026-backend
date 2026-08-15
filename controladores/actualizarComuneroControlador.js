import fs from 'fs';
import path from 'path';
import { supabase } from '../configuracion/supabaseClient.js';
import { comuneroModel } from '../modelos/actualizarComuneroModelo.js';

export const actualizarComunero = async (req, res) => {
  try {
    const archivoImagen = req.file;

    // 1. Unificamos req.params y req.body
    const datosUnificados = {
      ...req.body,
      ...req.params,
      id_us: req.usuario?.id_usu || req.body.id_us
    };

    const dniComunero = datosUnificados.dni || datosUnificados.dni_com;

    // 2. Validación básica
    if (!dniComunero) {
      return res.status(400).json({ 
        ok: false, 
        mensaje: 'El DNI del comunero es obligatorio.' 
      });
    }

    // ─────────────────────────────────────────────────────────────────
    // 🟢 GESTIÓN DINÁMICA DE FOTO SEGÚN ENTORNO
    // ─────────────────────────────────────────────────────────────────
    if (archivoImagen) {
      const nombreFoto = `${dniComunero}.jpg`;

      // Se verifica si está en producción (por NODE_ENV o la variable automática RENDER)
      const esProduccion = process.env.NODE_ENV === 'production' || process.env.RENDER === 'true';

      if (esProduccion) {
        // PRODUCCIÓN (Render -> Supabase Storage)
        console.log(`☁️ Subiendo foto ${nombreFoto} a Supabase Storage...`);

        const { data: dataSupabase, error: errorSupabase } = await supabase.storage
          .from('comunidad')
          .upload(nombreFoto, archivoImagen.buffer, {
            contentType: archivoImagen.mimetype || 'image/jpeg',
            upsert: true // Reemplaza la foto si ya existe
          });

        if (errorSupabase) {
          console.error("❌ ERROR CRÍTICO DE SUPABASE:", errorSupabase);
          return res.status(500).json({
            ok: false,
            mensaje: 'Error al subir la foto a Supabase Storage',
            error: errorSupabase.message
          });
        }

        console.log(`✅ Foto ${nombreFoto} actualizada en Supabase exitosamente.`);

      } else {
        // DESARROLLO (Local -> Assets)
        const rutaDestino = path.join(process.cwd(), '../frontend/src/assets/imagenes/fotos', nombreFoto);
        fs.writeFileSync(rutaDestino, archivoImagen.buffer);
        console.log(`✅ Foto ${nombreFoto} sobrescrita localmente en assets.`);
      }

      datosUnificados.foto = nombreFoto;
    }
    // ─────────────────────────────────────────────────────────────────

    delete datosUnificados.dni_conyuge;

    // 3. Ejecución en el modelo
    const comuneroActualizado = await comuneroModel.actualizarComunero(datosUnificados);

    return res.status(200).json({
      ok: true,
      mensaje: 'Comunero actualizado correctamente',
      data: comuneroActualizado,
      imagenRecibida: archivoImagen ? `${dniComunero}.jpg` : null
    });

  } catch (error) {
    console.error('Error en actualizarComunero:', error);
    return res.status(500).json({
      ok: false,
      mensaje: 'Error interno del servidor al actualizar el comunero',
      error: error.message
    });
  }
};

export default actualizarComunero;