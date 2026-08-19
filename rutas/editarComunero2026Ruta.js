//Ruta para cargar los fatos antes de la edición Comunero 2026 en base a su DNI -> 🖋️ Editar
import express from 'express';
import verificarRol from '../middlewares/autorizacion.js';
import { cargarDatosPersonales } from '../controladores/editarComunero2026Controlador.js';

const routerDatosComunero = express.Router();

/* Definimos la ruta GET para el perfil del comunero logueado
   • Protegido por el middleware pasándole el ID de rol numérico (3 = Comunero)
   • Si el administrador (1) también debe ver su propio perfil, puedes poner verificarRol([1, 3]) */
routerDatosComunero.get('/editar/:dni', verificarRol([1,2,4,7,8]), cargarDatosPersonales);

export default routerDatosComunero;