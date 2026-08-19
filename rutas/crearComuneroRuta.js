import express from 'express';
import verificarRol from '../middlewares/autorizacion.js';
import { crearComuneroControlador } from '../controladores/crearComuneroControlador.js';
import { uploadFotoCrearComunero } from '../middlewares/uploadCrearComuneroMiddleware.js';

const routerCrearComunero = express.Router();

// ✅ CORRECTO: Solo '/crearComunero' (sin '/api')
routerCrearComunero.post(
  '/crearComunero', 
  verificarRol([1, 2, 4, 7, 8]), 
  uploadFotoCrearComunero.single('foto'), 
  crearComuneroControlador
);

export default routerCrearComunero;