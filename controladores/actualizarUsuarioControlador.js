import { actualizarUsuarioModelo } from '../modelos/actualizarUsuarioModelo.js';

export const actualizarUsuarioControlador = async (req, res) => {
  try {
    const { id } = req.params;
    const datosUsuario = req.body;

    if (!id) {
      return res.status(400).json({
        ok: false,
        mensaje: 'Se requiere el ID del usuario a actualizar'
      });
    }

    await actualizarUsuarioModelo(id, datosUsuario);

    return res.status(200).json({
      ok: true,
      mensaje: 'Usuario actualizado correctamente'
    });
  } catch (error) {
    console.error('Error al actualizar usuario:', error);

    if (error.message === 'USUARIO_NO_ENCONTRADO') {
      return res.status(404).json({
        ok: false,
        mensaje: 'El usuario solicitado no existe'
      });
    }

    return res.status(500).json({
      ok: false,
      mensaje: 'Error interno del servidor al actualizar usuario'
    });
  }
};