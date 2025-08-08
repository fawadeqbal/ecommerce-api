const express = require('express');
const router = express.Router();

// Import controller and middleware
const {
  getAllProducts,
  getProductById,
  createProduct
} = require('../controllers/productController');

const {
  productValidationRules,
  handleValidationErrors
} = require('../middleware/validation');

// 1. GET /products - Return all products
router.get('/products', getAllProducts);

// 2. GET /products/:id - Return a single product by ID
router.get('/products/:id', getProductById);

// 3. POST /products - Create a new product
router.post('/products', productValidationRules, handleValidationErrors, createProduct);

module.exports = router; 