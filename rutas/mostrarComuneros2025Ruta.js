// 1. Importamos Express para usar y gestionar el sistema de rutas de forma modularizada:
import express from 'express';
const rutaComuneros2025 = express.Router(); // Renombramos a 'router' para mayor claridad

//2. Importamos el middleware de autorización (Verificación de Roles)
import verificarRol from '../middlewares/autorizacion.js';

// 3. Importamos el controlador correspondiente usando la sintaxis moderna
import { mostrarComuneros2025 } from '../controladores/mostrarComuneros2025Controlador.js';

/* Definimos una ruta de tipo GET que obtiene los datos desde la DB
   • Añadimos el middleware 'verificarRol' para proteger la ruta
   • Permitimos el acceso según los roles de tu sistema (por ejemplo: administrador y el rol 5 del comunero) */
rutaComuneros2025.get('/comuneros2025', verificarRol([1,2,4]), mostrarComuneros2025);

// 4. Exportamos el router para poder acceder desde el archivo principal (app.js)
export default rutaComuneros2025;