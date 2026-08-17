import { Router } from 'express';
import { obtenerDashboardData } from '../controladores/dashboardControlador.js';

const router = Router();

// GET /api/dashboard
router.get('/dashboard', obtenerDashboardData);

export default router;