import { crearUsuarioModelo } from '../modelos/crearUsuarioModelo.js'; // Ajusta la ruta de tu modelo

export const crearUsuarioControlador = async (req, res) => {
  try {
    const datosUsuario = req.body;

    // Validación básica de campos recibidos
    if (!datosUsuario.usuario_us || !datosUsuario.password_us) {
      return res.status(400).json({ 
        ok: false, 
        mensaje: 'Faltan campos obligatorios' 
      });
    }

    const resultado = await crearUsuarioModelo(datosUsuario);

    return res.status(201).json({
      ok: true,
      mensaje: 'Usuario creado exitosamente',
      id_insertado: resultado.insertId
    });
  } catch (error) {
    console.error('Error al crear usuario:', error);
    return res.status(500).json({
      ok: false,
      mensaje: 'Error interno del servidor al crear usuario'
    });
  }
};