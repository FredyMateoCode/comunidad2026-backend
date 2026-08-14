// Controlador para procesar la actualización del estado de un comunero

// ✅ 1. Importamos la función del modelo
import { actualizarEstadoComunero2026 } from '../modelos/estadoComuneroModelo.js';

/* Definimos el controlador de express:
   • req = requerimiento HTTP desde el frontend (React).
   • res = respuesta HTTP del servidor que se enviará al frontend. */
const cambiarEstadoComunero2026 = async (req, res) => {
    const { dni } = req.params;
    const { estado_com, id_us } = req.body;

    // Validación básica de parámetros requeridos
    if (estado_com === undefined || !id_us) {
        return res.status(400).json({ 
            error: 'Faltan datos requeridos (estado_com e id_us son obligatorios).' 
        });
    }

    try {
        // ✅ 2. Esperamos a que el modelo ejecute la actualización en la base de datos
        const resultado = await actualizarEstadoComunero2026(dni, estado_com, id_us);

        if (resultado.affectedRows === 0) {
            return res.status(404).json({ error: 'No se encontró el comunero especificado.' });
        }

        /* De no existir error, se envía la confirmación en formato JSON al frontend */
        res.json({ 
            mensaje: 'Estado del comunero actualizado correctamente.',
            dni_com: dni,
            nuevo_estado: estado_com 
        });

    } catch (error) {
        // ⚠️ 3. Si el modelo arroja un error cae aquí
        console.error('Error interno en el servidor:', error);
        return res.status(500).json({ 
            error: 'Hubo un error al cambiar el estado del Comunero 2026' 
        });
    }
};

// ✅ 4. Exportamos la función de manera moderna para que las rutas la utilicen
export { cambiarEstadoComunero2026 };