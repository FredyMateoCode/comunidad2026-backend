// backend/middlewares/verificarDni.js

export const validarDni = (req, res, next) => {
  const { dni } = req.params;

  if (!dni) {
    return res.status(400).json({
      success: false,
      message: 'Debe proporcionar un DNI.',
    });
  }

  if (!/^\d{8}$/.test(dni)) {
    return res.status(400).json({
      success: false,
      message: 'El DNI debe tener exactamente 8 dígitos numéricos.',
    });
  }

  next();
};