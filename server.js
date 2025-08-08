const express = require('express');
const cors = require('cors');
const helmet = require('helmet');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Import routes and middleware
const productRoutes = require('./routes/products');
const { notFoundHandler, globalErrorHandler } = require('./middleware/errorHandler');

// Routes
app.use('/api', productRoutes);

// Health check endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'E-commerce API is running! 🚀',
    version: '1.0.0',
    endpoints: {
      products: '/api/products',
      productById: '/api/products/:id',
      productsByCategory: '/api/products?category=Apparel',
      createProduct: '/api/products (POST)'
    }
  });
});

// 404 handler
app.use('*', notFoundHandler);

// Error handler
app.use(globalErrorHandler);

app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
  console.log(`📖 API Documentation: http://localhost:${PORT}`);
}); 