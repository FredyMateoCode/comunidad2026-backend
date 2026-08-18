// backend/controladores/autenticarUsuarioControlador.js
import { obtenerUsuarioPorNombre } from '../modelos/autenticarUsuarioModelo.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export const verificarCredenciales = async (req, res) => {
    const { usuario, password } = req.body;
    
    try {
        // 1. Buscamos al usuario en la base de datos usando el modelo
        const validarUsuario = await obtenerUsuarioPorNombre(usuario);

        // Si el usuario no existe en la base de datos
        if (!validarUsuario) {
            return res.status(401).json({ message: 'Usuario o contraseña incorrectos.' });
        }

        // 🔴 2. Verificación de estado activo (Bloquea el acceso si esta inactivo)
        if (validarUsuario.estado_us !== 1) {
            return res.status(403).json({ 
                message: 'Tu cuenta se encuentra desactivada. Contacta al administrador.' 
            });
        }

        // 3. Comparamos la contraseña recibida con el hash de la base de datos
        const passwordMatch = await bcrypt.compare(password, validarUsuario.password_us);

        if (!passwordMatch) {
            return res.status(401).json({ message: 'Usuario o contraseña incorrectos.' });
        }

        // 4. Generamos el token JWT incluyendo el nombre de rol obtenido con el INNER JOIN
        const token = jwt.sign(
            { 
                id: validarUsuario.id_us, 
                usuario: validarUsuario.usuario_us,
                dni: validarUsuario.dni_us, 
                rol: validarUsuario.id_rol 
            },
            process.env.JWT_SECRET,
            { expiresIn: '2h' } // El token vencerá en 2 horas
        );

        // 5. Enviamos la respuesta exitosa al cliente junto con su token y su rol
        res.status(200).json({ 
            message: 'Inicio de sesión exitoso.', 
            token, 
            rol: validarUsuario.id_rol 
        });

    } catch (error) {
        console.error("Error en el proceso de login:", error);
        res.status(500).json({ message: 'Error interno del servidor.' });
    }
};