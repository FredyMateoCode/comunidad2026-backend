// backend/controladores/verificapeController.js

// Caché simple en memoria (se reinicia al reiniciar el servidor)
const cache = new Map();
const CACHE_TTL_MS = 1000 * 60 * 60; // 1 hora

export const consultarDni = async (req, res) => {
  const { dni } = req.params;

  // 1. Revisar caché
  const enCache = cache.get(dni);
  if (enCache && Date.now() - enCache.timestamp < CACHE_TTL_MS) {
    console.log(`[CACHE HIT] DNI ${dni}`);
    return res.json(enCache.data);
  }

  try {
    // 2. Llamar a VerificaPE
    const url = `${process.env.VERIFICAPE_URL}/${dni}`;
    console.log(`[VerificaPE] Consultando ${url}`);

    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${process.env.VERIFICAPE_TOKEN}`,
        'Accept': 'application/json',
      },
    });

    const data = await response.json();

    // 3. Manejar errores de VerificaPE
    if (!response.ok || data.success === false) {
      return res.status(response.status).json({
        success: false,
        message: data.message || 'No se pudieron obtener los datos del DNI.',
      });
    }

    // 4. Guardar en caché
    cache.set(dni, { data, timestamp: Date.now() });

    // 5. Devolver al frontend tal cual
    return res.json(data);
  } catch (error) {
    console.error('[VerificaPE] Error:', error);
    return res.status(500).json({
      success: false,
      message: 'Error de conexión con el servicio de consulta de DNI.',
    });
  }
};