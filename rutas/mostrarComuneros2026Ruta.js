// Creamos la ruta para mostrar todos los comuneros de la tabla comuneros2026
// 1. Importamos Express para usar y gestionar el sistema de rutas de forma modularizada:
import express from 'express';
const rutaComuneros2026 = express.Router(); // Renombramos a 'router' para mayor claridad

//2. Importamos el middleware de autorización (Verificación de Roles)
import verificarRol from '../middlewares/autorizacion.js';

// 3. Importamos el controlador correspondiente usando la sintaxis moderna
import { mostrarComuneros2026 } from '../controladores/mostrarComuneros2026Controlador.js';

/* Definimos una ruta de tipo GET que obtiene los datos desde la DB
   • Añadimos el middleware 'verificarRol' para proteger la ruta
   • Permitimos el acceso según los roles del sistema (1 administrador, 2 fiscal) */
rutaComuneros2026.get('/comuneros2026', verificarRol([1,2,4,7]), mostrarComuneros2026);

// 4. Exportamos el router (ruta) para poder acceder desde el archivo principal (app.js)
export default rutaComuneros2026;