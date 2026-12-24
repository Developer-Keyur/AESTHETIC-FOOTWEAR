
import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import connectDB from './config/db.js';
import userRoutes from './routes/userRoutes.js';
import productRoutes from './routes/productRoutes.js';
import orderRoutes from './routes/orderRoutes.js';

// Setup environment variables
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Initialize DB connection eagerly for local dev; serverless requests also await via /api middleware
connectDB().catch((err) => {
  console.error(`Initial MongoDB Connection Error: ${err.message}`);
});

const app = express();

// Middleware
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static shoe uploads folder
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Root API Info Route
app.get('/', (req, res) => {
  res.json({
    status: 'ok',
    name: 'DK Kicks Footwear API',
    message: 'API is running',
    frontend: 'https://dk-kicks-frontend.onrender.com',
    endpoints: {
      health: '/api/health',
      products: '/api/products',
      users: '/api/users',
      orders: '/api/orders',
    },
  });
});

// Health Route (registered before DB middleware so deployment health reports independently)
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    name: 'DK Kicks Footwear API',
    time: new Date()
  });
});

// Ensure DB connection before handling all other API requests (serverless-safe)
app.use('/api', async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    next(err);
  }
});

// API Routes
app.use('/api/users', userRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);

// Error Handling Middleware
app.use((req, res, next) => {
  res.status(404).json({
    message: `Not Found - ${req.originalUrl}`
  });
});

app.use((err, req, res, next) => {
  const isClientError =
    err.name === 'MulterError' ||
    err.message?.includes('Only shoe image');

  const statusCode = err.statusCode
    ? err.statusCode
    : isClientError
      ? 400
      : (res.statusCode === 200 ? 500 : res.statusCode);

  res.status(statusCode).json({
    message: err.message,
    stack: process.env.NODE_ENV === 'production' ? null : err.stack,
  });
});

// Export Express app for Vercel
export default app;

// Start HTTP server on standard Node hosts (local, Render, etc.); skip in Vercel serverless
if (!process.env.VERCEL) {
  const PORT = process.env.PORT || 5000;

  app.listen(PORT, () => {
    console.log(`[DK KICKS Server]: Running on port ${PORT}`);
  });
}
