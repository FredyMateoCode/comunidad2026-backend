import { mostrarAsambleas } from '../modelos/mostrarAsambleasModelo.js'; // Ajusta la ruta a tu modelo

export const obtenerAsambleas = async (req, res) => {
    try {
        const asambleas = await mostrarAsambleas();
        res.json(asambleas);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener los Asambleas' });
    }
};
