import multer from 'multer';
import path from 'path';
import fs from 'fs';

// 1. Configuración del Almacenamiento en Disco
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    // Apuntamos a la carpeta física de fotos del frontend en desarrollo
    const dir = path.join(process.cwd(), '../frontend/src/assets/imagenes/fotos');

    // Crea el directorio si aún no existe
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    cb(null, dir);
  },
  filename: (req, file, cb) => {
    // Captura el DNI de los parámetros URL (:dni) o del cuerpo de la petición
    const dni = req.params.dni || req.body.dni_com;

    if (!dni) {
      return cb(new Error('No se especificó un DNI para renombrar la imagen'));
    }

    // Fuerza que se guarde como {DNI}.jpg (ejemplo: 47576696.jpg)
    cb(null, `${dni}.jpg`);
  }
});

// 2. Filtro de Seguridad (Solo aceptar formatos de imagen válidos)
const fileFilter = (req, file, cb) => {
  const tiposPermitidos = /jpeg|jpg|png|webp/;
  const extensionValida = tiposPermitidos.test(path.extname(file.originalname).toLowerCase());
  const mimeTypeValido = tiposPermitidos.test(file.mimetype);

  if (extensionValida && mimeTypeValido) {
    return cb(null, true);
  } else {
    cb(new Error('Formato no soportado. Solo se permiten archivos JPG, JPEG, PNG o WEBP.'));
  }
};

// 3. Exportar el Middleware con límite de 5MB
export const uploadFotoComunero = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 } // 5 MegaBytes
});