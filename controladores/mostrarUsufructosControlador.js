import { mostrarUsufructos } from '../modelos/mostrarUsufructosModelo.js'; // Ajusta la ruta a tu modelo

export const obtenerUsufructos = async (req, res) => {
    try {
        const usufructos = await mostrarUsufructos();
        res.json(usufructos);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener los Usufructos' });
    }
};