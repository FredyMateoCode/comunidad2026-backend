import { crearUsufructoModelo } from '../modelos/crearUsufructoModelo.js';

export const crearUsufructoControlador = async (req, res) => {
  try {
    const datosUsufructo = req.body;

    // Validación básica de campos obligatorios
    if (!datosUsufructo.nombre_usu || !datosUsufructo.id_cas) {
      return res.status(400).json({ 
        ok: false, 
        mensaje: 'Faltan campos obligatorios: nombre_usu e id_cas son requeridos' 
      });
    }

    const resultado = await crearUsufructoModelo(datosUsufructo);

    return res.status(201).json({
      ok: true,
      mensaje: 'Usufructo creado exitosamente',
      id_insertado: resultado.insertId
    });
  } catch (error) {
    console.error('Error al crear usufructo:', error);
    return res.status(500).json({
      ok: false,
      mensaje: 'Error interno del servidor al crear usufructo'
    });
  }
};