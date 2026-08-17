import { mostrarUsuarios } from '../modelos/mostrarUsuariosModelo.js'; // Ajusta la ruta a tu modelo

export const obtenerUsuarios = async (req, res) => {
    try {
        const usuarios = await mostrarUsuarios();
        res.json(usuarios);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener los Usuarios' });
    }
};