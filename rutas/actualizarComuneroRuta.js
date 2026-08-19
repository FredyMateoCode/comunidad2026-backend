// Ruta para actualizar datos del Comunero 2026 en base a su DNI -> 🖋️ Editar
import express from 'express';
import verificarRol from '../middlewares/autorizacion.js';
import { actualizarComunero } from '../controladores/actualizarComuneroControlador.js';
import { uploadFotoCrearComunero } from '../middlewares/uploadCrearComuneroMiddleware.js';

const routerActualizarComunero = express.Router();

// PUT /api/actualizarComuneros/:dni
// Nota: 'foto' debe coincidir con el campo que envías en el FormData desde React
routerActualizarComunero.put(
  '/actualizarComunero/:dni', 
  verificarRol([1, 2, 4, 7, 8]), 
  uploadFotoCrearComunero.single('foto'), 
  actualizarComunero
);

export default routerActualizarComunero;