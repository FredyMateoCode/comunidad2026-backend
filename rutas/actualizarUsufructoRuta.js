import express from 'express';
import verificarRol from '../middlewares/autorizacion.js';
import { actualizarUsufructoControlador } from '../controladores/actualizarUsufructoControlador.js';

const routerActualizarUsufructo = express.Router();

// PUT /api/actualizarUsufructo/:id
routerActualizarUsufructo.put(
  '/actualizarUsufructo/:id',
  verificarRol([1, 2, 4]),
  actualizarUsufructoControlador
);

export default routerActualizarUsufructo;