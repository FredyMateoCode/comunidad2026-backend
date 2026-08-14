import { mostrarCaserios } from '../modelos/mostrarCaseriosModelo.js'; // Ajusta la ruta a tu modelo

export const obtenerCaserios = async (req, res) => {
    try {
        const caserios = await mostrarCaserios();
        res.json(caserios);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener los caseríos' });
    }
};