//Ruta para mostrar la Ficha del Comunero 2026 en base a su DNI -> 👁️ Ver Ficha
import express from 'express';
import verificarRol from '../middlewares/autorizacion.js';
import { verMiFichaPersonal } from '../controladores/fichaComuneroControlador.js';

const routerFichaComunero = express.Router();

/* Definimos la ruta GET para el perfil del comunero logueado
   • Protegido por el middleware pasándole el ID de rol numérico (3 = Comunero)
   • Si el administrador (1) también debe ver su propio perfil, puedes poner verificarRol([1, 3]) */
routerFichaComunero.get('/ficha/:dni', verificarRol([1,2,4,7,8]), verMiFichaPersonal);

export default routerFichaComunero;