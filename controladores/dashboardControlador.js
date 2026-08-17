import { obtenerEstadisticasDashboard } from '../modelos/dashboardModelo.js';

export const obtenerDashboardData = async (req, res) => {
  try {
    const data = await obtenerEstadisticasDashboard();
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ 
      mensaje: 'Error interno del servidor al obtener datos del dashboard',
      error: error.message 
    });
  }
};