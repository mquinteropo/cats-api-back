import express from 'express';
import { Application } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './src/config/db';

// Clean Architecture routes
import cleanUserRoutes from './src/presentation/routes/cleanUsers';
import cleanCatRoutes from './src/presentation/routes/cleanCats';

// Cargar variables de entorno
dotenv.config();

const app: Application = express();
const PORT = process.env.PORT || 3000;

// Conectar a MongoDB
connectDB();

// CORS Configuration
const corsOptions = {
  origin: [
    'http://localhost:4200',  // Angular dev server
    'http://localhost:3000',  // Same origin (for testing)
    'http://127.0.0.1:4200',  // Alternative localhost
    'http://127.0.0.1:3000'   // Alternative localhost
  ],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: [
    'Origin',
    'X-Requested-With', 
    'Content-Type',
    'Accept',
    'Authorization',
    'Cache-Control'
  ]
};

// Middleware
app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('./')); // Para servir archivos estáticos como test-auth.html

// Clean Architecture Routes
app.use('/api/users', cleanUserRoutes);
app.use('/api/breeds', cleanCatRoutes);

// Basic health check route
app.get('/', (req, res) => {
  res.json({ 
    message: 'Cat API Server - Clean Architecture', 
    version: '2.0.0',
    endpoints: {
      users: '/api/users',
      breeds: '/api/breeds'
    }
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Clean Architecture Server is running on port ${PORT}`);
  console.log(`📚 API Documentation:`);
  console.log(`   Users: http://localhost:${PORT}/api/users`);
  console.log(`   Breeds: http://localhost:${PORT}/api/breeds`);
});

export default app;