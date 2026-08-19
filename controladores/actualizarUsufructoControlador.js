import { actualizarUsufructoModelo } from '../modelos/actualizarUsufructoModelo.js';

export const actualizarUsufructoControlador = async (req, res) => {
  try {
    const { id } = req.params;
    const datosUsufructo = req.body;

    if (!id) {
      return res.status(400).json({
        ok: false,
        mensaje: 'Se requiere el ID del usufructo a actualizar'
      });
    }

    await actualizarUsufructoModelo(id, datosUsufructo);

    return res.status(200).json({
      ok: true,
      mensaje: 'Usufructo actualizado correctamente'
    });
  } catch (error) {
    console.error('Error al actualizar usufructo:', error);

    if (error.message === 'USUFRUCTO_NO_ENCONTRADO') {
      return res.status(404).json({
        ok: false,
        mensaje: 'El usufructo solicitado no existe'
      });
    }

    return res.status(500).json({
      ok: false,
      mensaje: 'Error interno del servidor al actualizar usufructo'
    });
  }
};