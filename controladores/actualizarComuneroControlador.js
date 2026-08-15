import fs from 'fs';
import path from 'path';
import { supabase } from '../configuracion/supabaseClient.js';
import { comuneroModel } from '../modelos/actualizarComuneroModelo.js';

export const actualizarComunero = async (req, res) => {
  try {
    const archivoImagen = req.file;

    // 1. Unificamos req.params (DNI de la URL) y req.body
    const datosUnificados = {
      ...req.body,
      ...req.params, // Captura el parámetro :dni de la ruta
      id_us: req.usuario?.id_usu || req.body.id_us
    };

    // Obtenemos el DNI que viene de la URL o del body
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

      if (process.env.NODE_ENV === 'production') {
        // PRODUCCIÓN (Render -> Supabase Storage)
        const { error: errorSupabase } = await supabase.storage
          .from('comunidad')
          .upload(nombreFoto, archivoImagen.buffer, {
            contentType: archivoImagen.mimetype || 'image/jpeg',
            upsert: true // Reemplaza la foto existente si ya hay una
          });

        if (errorSupabase) {
          console.error("❌ Error actualizando foto en Supabase:", errorSupabase.message);
        } else {
          console.log(`✅ Foto ${nombreFoto} actualizada en Supabase exitosamente.`);
        }
      } else {
        // DESARROLLO (Local -> Carpeta de Assets)
        const rutaDestino = path.join(process.cwd(), '../frontend/src/assets/imagenes/fotos', nombreFoto);
        
        fs.writeFileSync(rutaDestino, archivoImagen.buffer);
        console.log(`✅ Foto ${nombreFoto} sobrescrita localmente en assets.`);
      }

      // Seteamos el nombre de la foto para el payload
      datosUnificados.foto = nombreFoto;
    }
    // ─────────────────────────────────────────────────────────────────

    // Nos aseguramos de eliminar la propiedad suelta 'dni_conyuge' si se coló
    delete datosUnificados.dni_conyuge;

    // 3. Ejecución en el modelo
    const comuneroActualizado = await comuneroModel.actualizarComunero(datosUnificados);

    // Respuesta exitosa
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