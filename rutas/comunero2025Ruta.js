import express from 'express';
import verificarRol from '../middlewares/autorizacion.js';
import { verMisDatosPersonales } from '../controladores/comunero2025Controlador.js';

const routerComunero = express.Router();

/* Definimos la ruta GET para el perfil del comunero logueado
   • Protegido por el middleware pasándole el ID de rol numérico (3 = Comunero)
   • Si el administrador (1) también debe ver su propio perfil, puedes poner verificarRol([1, 3]) */
routerComunero.get('/perfil', verificarRol([1,2,4,8]), verMisDatosPersonales);

export default routerComunero;