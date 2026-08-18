import { mostrarFaenas } from '../modelos/mostrarFaenasModelo.js'; // Ajusta la ruta a tu modelo

export const obtenerFaenas = async (req, res) => {
    try {
        const faenas = await mostrarFaenas();
        res.json(faenas);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener los Faenas' });
    }
};
