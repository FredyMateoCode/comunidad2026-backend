// 1. IMPORTACIÓN DE LAS DEPENDENCIAS PARA EL USO POSTERIOR:
import 'dotenv/config'; // Hacemos accesible las variables de entorno ubicadas en .env (SERVIDOR).
import express from 'express'; // Para crear el servidor backend (SERVIDOR).

import cors from 'cors'; // Para que acepte peticiones del frontend


// 2. IMPORTACIÓN DE LAS RUTAS DEL PROYECTO:
// (Recuerda incluir siempre la extensión .js al importar tus propios archivos locales)
//2.1. Rutas en Funcionamiento
import autenticarUsuarioRuta from './rutas/autenticarUsuarioRuta.js'; // Ruta encargada del inicio de sesión y generación de tokens JWT.
import comuneros2025Ruta from './rutas/mostrarComuneros2025Ruta.js'; //Ruta para mostrar todos los comuneros de comuneros2025
import comuneroRuta from './rutas/comunero2025Ruta.js'; // Ruta para mostrar el perfil del comunero según comunero2025
import comuneros2026Ruta from './rutas/mostrarComuneros2026Ruta.js'; //Ruta para mostrar todos los comuneros de comuneros2026 (datos principales)
import fichaComuneroRuta from './rutas/fichaComuneroRuta.js';//Ruta para ver le ficha completa del comunero
import editarComunero2026Ruta from './rutas/editarComunero2026Ruta.js';//Ruta para mostrar datos del comunero antes de editar
import mostrarCaseriosRuta from './rutas/mostrarCaseriosRuta.js';//Ruta para mostrar caseríos
import mostrarUsufructos from './rutas/mostrarUsufructosRuta.js';//Ruta para mostrar usufructos
import actualizarComuneroRuta from './rutas/actualizarComuneroRuta.js';//Ruta para actualizar comunero
import crearComuneroRuta from './rutas/crearComuneroRuta.js';//Ruta para crear/insertar comunero
import estadoComuneroRuta from './rutas/estadoComuneroRuta.js';//Ruta para act/des comunero
import mostrarUsuariosRuta from './rutas/mostrarUsuariosRuta.js';//Ruta para mostrar usuarios
import dashboardRuta from './rutas/dashboardRuta.js';//Ruta para dashboard
import crearUsuarioRuta from './rutas/crearUsuarioRuta.js';//Ruta para crear un nuevo usuario
import actualizarUsuarioRuta from './rutas/actualizarUsuarioRuta.js';//Ruta para actualizar un nuevo usuario
import mostrarAsambleasRuta from './rutas/mostrarAsambleasRuta.js';//Ruta para mostrar asambleas.
import mostrarFaenasRuta from './rutas/mostrarFaenasRuta.js';//Ruta para mostrar faenas.
import crearUsufructosRuta from './rutas/crearUsufructoRuta.js';//Ruta para crear usufructo.
import actualizarUsufructosRuta from './rutas/actualizarUsufructoRuta.js';//Ruta para actualizar usufructo.

// 2.2. Rutas Nuevas para su comprobación
import mostrarHistorialRuta from './rutas/mostrarHistorialRuta.js';//Ruta para mostrar HIstorial.

import verificapeRoutes from './rutas/verificapeRoutes.js';

const app = express(); // Instancia para que el servidor maneje rutas y peticiones HTTP (SERVIDOR).
// 👈 Coloca esta configuración ANTES de app.use('/api', ...)
app.use(cors({
  origin: '*', // Permite peticiones desde cualquier origen (React)
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true })); // Para que acepte peticiones del frontend
const PORT = process.env.PORT || 4000; // Utilizará el puerto asignado por render ó el puerto local 4000 (SERVIDOR).


// 3. MIDDLEWARES GLOBALES INDISPENSABLES:
app.use(express.json()); // Permite al servidor entender e interpretar datos en formato JSON.


// 4. VINCULACIÓN DE LAS RUTAS CON LA APLICACIÓN:
// Añadimos prefijos específicos para mantener las rutas del backend organizadas y profesionales
//4.1. Puntos de acceso enpoints funcionando
app.use('/api/auth', autenticarUsuarioRuta); // Endpoint de autenticación quedará expuesto en: http://localhost:4000/api/auth/login
app.use('/api', comuneros2025Ruta); // muestra todos los comuneros de comuneros2025 (ej: http://localhost:4000/api/comuneros2025)
app.use('/api', comuneroRuta); // Endpoints pide datos de un comunero por DNI (ej: http://localhost:4000/api/perfil)
app.use('/api', comuneros2026Ruta); // muestra todos los comuneros de comuneros2026 (ej: http://localhost:4000/api/comuneros2026)
app.use('/api', fichaComuneroRuta);//Endpoint para mostrar ficha del comunero (ej: http://localhost:4000/api/ficha/dni_com)
app.use('/api', editarComunero2026Ruta);//Endpoint para mostrar/editar datos del comunero (ej: http://localhost:4000/api/editar/dni_com)
app.use('/api', mostrarCaseriosRuta);//Endpoint para mostrar/editar datos del comunero (ej: http://localhost:4000/api/caserios)
app.use('/api', mostrarUsufructos);//Endpoint para mostrar/editar datos del comunero (ej: http://localhost:4000/api/usufructos)
app.use('/api', actualizarComuneroRuta);//Endpoint para actualizar comunero (ej: http://localhost:4000/api/actualizarComunero)
app.use('/api', crearComuneroRuta);//Endpoint para crear comunero nuevo (ej: http://localhost:4000/api/crearComunero)
app.use('/api', estadoComuneroRuta);//Endpoint para act/des comunero (ej: http://localhost:4000/api/estadoComunero)
app.use('/api', mostrarUsuariosRuta);//Endpoint para mostrar usuarios (ej: http://localhost:4000/api/usuarios)
app.use('/api', dashboardRuta);//Endpoint para dashboard (ej: http://localhost:4000/api/dashboard)
app.use('/api', crearUsuarioRuta);//Endpoint para crear usuario (ej: http://localhost:4000/api/crearUsuario)
app.use('/api', actualizarUsuarioRuta);//Endpoint para actualizar usuario (ej: http://localhost:4000/api/actualizarUsuario)
app.use('/api', mostrarAsambleasRuta);//Endpoint para mostrar asamblea (ej: http://localhost:4000/api/asambleas)
app.use('/api', mostrarFaenasRuta);//Endpoint para mostrar asamblea (ej: http://localhost:4000/api/faenas)
app.use('/api', crearUsufructosRuta);//Endpoint para crear usufructos (ej: http://localhost:4000/api/crearUsufructo)
app.use('/api', actualizarUsufructosRuta);//Endpoint para actualizar usufructos (ej: http://localhost:4000/api/actualizarUsufructo)

//4.2. Puntos de acceso enpoints nuevas para su comprobación
app.use('/api', mostrarHistorialRuta);//Endpoint para mostrar Historial(ej: http://localhost:4000/api/mostrarHIstorial)

app.use('/api/verificape', verificapeRoutes);//Ruta para la obtencion de datos des VerificaPE.com

// Netamente configuración del servidor con puerto dinámico para render y un puerto específico local: (SERVIDOR).
app.get('/', (req, res) => {
	res.send('Servidor de la Comunidad 2026 Funcionando 🚀🖥');
});

app.listen(PORT, '0.0.0.0', () => {
	console.log(`Servidor de la Comunidad <<comunidad2026>> ejecutandose en el puerto ${PORT}`);
});