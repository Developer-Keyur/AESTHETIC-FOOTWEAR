import express from 'express';
import {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} from '../controllers/productController.js';
import { protect, admin } from '../middleware/authMiddleware.js';
import { uploadSingleShoeImage } from '../middleware/uploadMiddleware.js';

const router = express.Router();

router.route('/')
  .get(getProducts)
  .post(protect, admin, uploadSingleShoeImage, createProduct);

router.route('/:id')
  .get(getProductById)
  .put(protect, admin, uploadSingleShoeImage, updateProduct)
  .delete(protect, admin, deleteProduct);

export default router;
