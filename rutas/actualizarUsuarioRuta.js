import express from 'express';
import verificarRol from '../middlewares/autorizacion.js';
import { actualizarUsuarioControlador } from '../controladores/actualizarUsuarioControlador.js';

const routerActualizarUsuario = express.Router();

// PUT /api/actualizarUsuario/:id
routerActualizarUsuario.put(
  '/actualizarUsuario/:id',
  verificarRol([1, 2, 4]), // Ajusta los roles con permiso de edición
  actualizarUsuarioControlador
);

export default routerActualizarUsuario;