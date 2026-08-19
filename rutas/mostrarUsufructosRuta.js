// Creamos la ruta para mostrar todos los caseríos de la tabla caserios
// 1. Importamos Express para usar y gestionar el sistema de rutas de forma modularizada:
import express from 'express';
const rutaUsufructos = express.Router();

// 2. Importamos el middleware de autorización (Verificación de Roles)
import verificarRol from '../middlewares/autorizacion.js';

// 3. Importamos el controlador correspondiente usando la sintaxis moderna
import { obtenerUsufructos } from '../controladores/mostrarUsufructosControlador.js';

/* Definimos una ruta de tipo GET que obtiene los datos desde la DB
   • Añadimos el middleware 'verificarRol' para proteger la ruta
   • Permitimos el acceso según los roles del sistema (1 administrador, 2 fiscal, 4 digitador/operador) */
rutaUsufructos.get('/usufructos', verificarRol([1, 2, 4,7]), obtenerUsufructos);

// 4. Exportamos el router (ruta) para poder acceder desde el archivo principal (app.js)
export default rutaUsufructos;