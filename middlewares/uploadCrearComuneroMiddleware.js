import multer from 'multer';
import path from 'path';

// Almacenamiento en memoria para que el controlador reciba req.file.buffer
const storage = multer.memoryStorage();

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