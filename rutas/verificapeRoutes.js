// backend/rutas/verificapeRoutes.js
import express from 'express';
import { consultarDni } from '../controladores/verificapeController.js';
import { validarDni } from '../middlewares/verificarDni.js';

const router = express.Router();

// GET /api/verificape/consultar-dni/:dni
router.get('/consultar-dni/:dni', validarDni, consultarDni);

export default router;