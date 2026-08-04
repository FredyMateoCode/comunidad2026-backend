import { obtenerDatosComuneroPorDNI } from '../modelos/comunero2025Modelo.js';

export const verMisDatosPersonales = async (req, res) => {
    // 1. Extraemos el DNI que viaja seguro dentro del Token gracias al middleware de autorización
    const dniComunero = req.usuario.dni;

    try {
        // 2. Llamamos al modelo para realizar la búsqueda en la base de datos
        const comunero = await obtenerDatosComuneroPorDNI(dniComunero);

        // Si por alguna razón el DNI del usuario no existe en la tabla de comuneros2025
        if (!comunero) {
            return res.status(404).json({ message: 'No se encontraron datos registrados para este comunero.' });
        }

        // 3. Respondemos con éxito enviando los datos específicos del comunero
        res.status(200).json(comunero);

    } catch (error) {
        console.error("Error en el controlador de perfil comunero:", error);
        res.status(500).json({ message: 'Error interno del servidor al obtener el perfil.' });
    }
};