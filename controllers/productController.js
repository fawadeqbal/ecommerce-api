const productService = require('../services/productService');
const { formatResponse, formatErrorResponse } = require('../utils/helpers');

// Get all products with optional category filter
const getAllProducts = (req, res) => {
  try {
    const { category } = req.query;
    
    let filteredProducts;
    
    // Filter by category if provided
    if (category) {
      filteredProducts = productService.filterProductsByCategory(category);
    } else {
      filteredProducts = productService.getAllProducts();
    }
    
    res.status(200).json(formatResponse(true, filteredProducts, '', filteredProducts.length));
  } catch (error) {
    res.status(500).json(formatErrorResponse('Error fetching products', error.message));
  }
};

// Get product by ID
const getProductById = (req, res) => {
  try {
    const { id } = req.params;
    
    const product = productService.getProductById(id);
    
    if (!product) {
      return res.status(404).json(formatErrorResponse('Product not found'));
    }
    
    res.status(200).json(formatResponse(true, product));
  } catch (error) {
    res.status(500).json(formatErrorResponse('Error fetching product', error.message));
  }
};

// Create new product
const createProduct = (req, res) => {
  try {
    const newProduct = productService.createProduct(req.body);
    
    res.status(201).json(formatResponse(true, newProduct, 'Product created successfully'));
  } catch (error) {
    res.status(500).json(formatErrorResponse('Error creating product', error.message));
  }
};

module.exports = {
  getAllProducts,
  getProductById,
  createProduct
}; 