// backend/rutas/autenticarUsuarioRuta.js
import express from 'express';
import { verificarCredenciales } from '../controladores/autenticarUsuarioControlador.js';

const router = express.Router();

// Definimos el punto de acceso POST para el inicio de sesión
router.post('/login', verificarCredenciales);

export default router;