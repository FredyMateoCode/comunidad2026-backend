// backend/middlewares/autorizacion.js
import jwt from 'jsonwebtoken';

// Este middleware procesa la autenticación del token y valida los roles permitidos (RBAC)
const verificarRol = (rolesPermitidos) => {
    return (req, res, next) => {
        try {
            // Leer el Header 'Authorization' enviado desde el cliente
            const authHeader = req.header('Authorization');
            
            if (!authHeader || !authHeader.startsWith('Bearer ')) {
                return res.status(401).send('Acceso Denegado. Formato o token no proporcionado.');
            }
        
            // EXTRAER TOKEN: Cortar "Bearer " (7 caracteres)
            const token = authHeader.substring(7);
            
            if (!token) {
                return res.status(401).send('Acceso Denegado. Token no proporcionado.');
            }
            
            // Verificar que el token sea auténtico utilizando la clave secreta del .env
            const verificado = jwt.verify(token, process.env.JWT_SECRET);
            
            // 🔹 CAMBIO AQUÍ: Aseguramos explícitamente las propiedades que usaremos en los controladores
            req.usuario = {
                id: verificado.id,
                rol: verificado.rol,
                dni: verificado.dni // ◄─── Con esto garantizas que req.usuario.dni exista
            };

            // Validar si el rol del usuario se encuentra dentro de los permitidos para esta ruta
            // Nota: Cambiado a verificar con enteros o strings según guardes tus roles (ej: [1, 2, 3])
            if (!req.usuario || !req.usuario.rol || !rolesPermitidos.includes(req.usuario.rol)) {
                return res.status(403).send('Acceso Prohibido. No tiene el rol necesario.');
            }

            next(); // El token y el rol son válidos, permitimos continuar al controlador

        } catch (error) {
            res.status(400).send('Token inválido o expirado.');
        }
    };
};

export default verificarRol;