import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uploadDir = path.join(__dirname, '..', 'uploads');

const useMemoryStorage = Boolean(process.env.VERCEL || process.env.CLOUDINARY_CLOUD_NAME);

let storage;
if (useMemoryStorage) {
  storage = multer.memoryStorage();
} else {
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }
  storage = multer.diskStorage({
    destination(req, file, cb) {
      cb(null, uploadDir);
    },
    filename(req, file, cb) {
      const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
      const ext = path.extname(file.originalname).toLowerCase();
      cb(null, `shoe-${uniqueSuffix}${ext}`);
    },
  });
}

// File filter (Only allow images: jpeg, jpg, png, webp, svg, gif)
const checkFileType = (file, cb) => {
  const filetypes = /jpe?g|png|webp|svg|gif/;
  const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = filetypes.test(file.mimetype);

  if (extname && mimetype) {
    return cb(null, true);
  }
  cb(new Error('Only shoe image files (jpg, jpeg, png, webp, svg) are allowed!'));
};

export const uploadSingleShoeImage = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter(req, file, cb) {
    checkFileType(file, cb);
  },
}).single('image');
