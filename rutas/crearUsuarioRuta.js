// Creamos la ruta para registrar un nuevo usuario en la tabla usuarios
// 1. Importamos Express para usar y gestionar el sistema de rutas de forma modularizada:
import express from 'express';
const rutaUsuarios = express.Router();

// 2. Importamos el middleware de autorización (Verificación de Roles)
import verificarRol from '../middlewares/autorizacion.js';

// 3. Importamos el controlador correspondiente usando la sintaxis moderna
import { crearUsuarioControlador } from '../controladores/crearUsuarioControlador.js';

/* Definimos una ruta de tipo POST que envía los datos a la DB
   • Añadimos el middleware 'verificarRol' para proteger la ruta
   • Permitimos el acceso según los roles del sistema (1 administrador, 2 fiscal, 4 digitador/operador) */
rutaUsuarios.post('/crearUsuario', verificarRol([1, 2, 4]), crearUsuarioControlador);

// 4. Exportamos el router (ruta) para poder acceder desde el archivo principal (app.js)
export default rutaUsuarios;