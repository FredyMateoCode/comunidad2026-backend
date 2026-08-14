// Ruta para cambiar el estado (activar/desactivar) de un comunero en la tabla comuneros2026

// 1. Importamos Express para usar y gestionar el sistema de rutas de forma modularizada
import express from 'express';
const estadoComuneroRuta = express.Router();

// 2. Importamos el middleware de autorización (Verificación de Roles)
import verificarRol from '../middlewares/autorizacion.js';

// 3. Importamos el controlador correspondiente usando la sintaxis moderna
import { cambiarEstadoComunero2026 } from '../controladores/estadoComuneroControlador.js';

/* Definimos una ruta de tipo PATCH para actualizaciones parciales
   • Añadimos el middleware 'verificarRol' para proteger la ruta
   • Permitimos el acceso según los roles del sistema (1 administrador, 2 fiscal, 4 digitador) */
// Cambiar .patch por .put
estadoComuneroRuta.put('/comuneros2026/:dni/estado', verificarRol([1, 2, 4]), cambiarEstadoComunero2026);

// 4. Exportamos el router para poder acceder desde el archivo principal (app.js)
export default estadoComuneroRuta;