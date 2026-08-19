// Creamos la ruta para mostrar todos los caseríos de la tabla caserios
// 1. Importamos Express para usar y gestionar el sistema de rutas de forma modularizada:
import express from 'express';
const rutaHistorial = express.Router();

// 2. Importamos el middleware de autorización (Verificación de Roles)
import verificarRol from '../middlewares/autorizacion.js';

// 3. Importamos el controlador correspondiente usando la sintaxis moderna
import { obtenerHistorial } from '../controladores/mostrarHistorialControlador.js';

/* Definimos una ruta de tipo GET que obtiene los datos desde la DB
   • Añadimos el middleware 'verificarRol' para proteger la ruta
   • Permitimos el acceso según los roles del sistema (1 administrador, 2 fiscal, 4 digitador/operador) */
rutaHistorial.get('/mostrarHistorial', verificarRol([1, 2, 4]), obtenerHistorial);

// 4. Exportamos el router (ruta) para poder acceder desde el archivo principal (app.js)
export default rutaHistorial;