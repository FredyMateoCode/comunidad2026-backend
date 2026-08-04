// ✅ 1. Importamos la función del modelo usando la sintaxis moderna
import { obtenerComuneros2025 } from '../modelos/mostrarComuneros2025Modelo.js';

/* Definimos el controlador de express:
   • req = requerimiento HTTP desde el frontend (React).
   • res = respuesta HTTP del servidor que se enviará al frontend.
   • Usamos "async" porque llamaremos a una función que consulta la base de datos. */
const mostrarComuneros2025 = async (req, res) => {
    try {
        // ✅ 2. Esperamos a que el modelo traiga los datos de la base de datos
        const resultados = await obtenerComuneros2025();
        
        /* De no existir error, se envían los resultados en formato JSON al frontend */
        res.json(resultados);
        
    } catch (error) {
        // ⚠️ 3. Si el modelo arroja un error (fallo de conexión, consulta mal escrita, etc.) cae aquí
        console.error('Error interno en el servidor:', error); // Esto solo se ve en tu consola de backend
        return res.status(500).json({ 
            error: 'Hubo un error al obtener la lista de Comuneros 2025' 
        });
    }
};

// ✅ 4. Exportamos la función de manera moderna para que las rutas la utilicen
export { mostrarComuneros2025 };