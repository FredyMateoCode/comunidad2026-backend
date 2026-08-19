import { mostrarHistorial } from '../modelos/mostrarHistorialModelo.js'; // Ajusta la ruta a tu modelo

export const obtenerHistorial = async (req, res) => {
    try {
        const historial = await mostrarHistorial();
        res.json(historial);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener el Historial de Cambios' });
    }
};