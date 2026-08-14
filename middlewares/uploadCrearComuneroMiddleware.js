import multer from 'multer';
import path from 'path';
import fs from 'fs';

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = path.join(process.cwd(), '../frontend/src/assets/imagenes/fotos');

    // Si la carpeta no existe, la crea
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    cb(null, dir);
  },
  filename: (req, file, cb) => {
    // Si viene el DNI lo usa, si no, usa la fecha actual para no fallar
    const dni = req.body?.dni_com || Date.now();
    cb(null, `${dni}.jpg`);
  }
});

const fileFilter = (req, file, cb) => {
  const tiposPermitidos = /jpeg|jpg|png|webp/;
  const extValida = tiposPermitidos.test(path.extname(file.originalname).toLowerCase());
  const mimeValido = tiposPermitidos.test(file.mimetype);

  if (extValida && mimeValido) {
    cb(null, true);
  } else {
    cb(new Error('Formato no soportado. Solo JPG, PNG o WEBP.'));
  }
};

export const uploadFotoCrearComunero = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }
});