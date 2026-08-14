import { comuneroModel } from '../modelos/actualizarComuneroModelo.js';

export const actualizarComunero = async (req, res) => {
  try {
    const archivoImagen = req.file;

    // 1. Unificamos req.params (DNI de la URL) y req.body
    const datosUnificados = {
      ...req.body,
      ...req.params, // 👈 AQUÍ LLEGA EL DNI DE LA URL (dni_com)
      id_us: req.usuario?.id_usu || req.body.id_us
    };

    // 2. Validación básica
    if (!datosUnificados.dni_com) {
      return res.status(400).json({ 
        ok: false, 
        mensaje: 'El DNI del comunero es obligatorio.' 
      });
    }

    // 🛑 LIMPIEZA FORZOSA EN EL CONTROLADOR: 
    // Nos aseguramos de eliminar la propiedad suelta 'dni_conyuge' si se coló en req.body
    delete datosUnificados.dni_conyuge;

    // 3. Ejecución en el modelo
    const comuneroActualizado = await comuneroModel.actualizarComunero(datosUnificados);

    // Respuesta exitosa
    return res.status(200).json({
      ok: true,
      mensaje: 'Comunero actualizado correctamente',
      data: comuneroActualizado,
      imagenRecibida: archivoImagen ? archivoImagen.filename : null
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