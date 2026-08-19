import express from 'express';
const rutaUsufructos = express.Router();

// Middleware de autorización por roles
import verificarRol from '../middlewares/autorizacion.js';

// Controlador correspondiente
import { crearUsufructoControlador } from '../controladores/crearUsufructoControlador.js';

/* Ruta POST para crear usufructo protegida por roles (1: admin, 2: fiscal, 4: digitador/operador) */
rutaUsufructos.post('/crearUsufructo', verificarRol([1, 2, 4]), crearUsufructoControlador);

export default rutaUsufructos;