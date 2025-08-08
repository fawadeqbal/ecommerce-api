const products = require('../data/products');
const { generateId } = require('../utils/helpers');

// Get all products
const getAllProducts = () => {
  return products;
};

// Get product by ID
const getProductById = (id) => {
  return products.find(p => p.id === id);
};

// Filter products by category
const filterProductsByCategory = (category) => {
  return products.filter(product => 
    product.category.toLowerCase() === category.toLowerCase()
  );
};

// Create new product
const createProduct = (productData) => {
  const newProduct = {
    id: generateId(),
    ...productData,
    price: parseFloat(productData.price),
    stock: parseInt(productData.stock),
    rating: 0,
    createdAt: new Date().toISOString()
  };
  
  products.push(newProduct);
  return newProduct;
};

module.exports = {
  getAllProducts,
  getProductById,
  filterProductsByCategory,
  createProduct
}; 