# E-commerce RESTful API

A simple RESTful API for an e-commerce platform built with Node.js and Express.js.

## Tech Stack

- **Node.js** - JavaScript runtime environment
- **Express.js** - Web application framework for Node.js
- **Express Validator** - Input validation and sanitization
- **CORS** - Cross-Origin Resource Sharing middleware
- **Helmet** - Security middleware for Express

## How to Run the Project

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the server:**
   ```bash
   npm start
   ```

3. **For development (with auto-restart):**
   ```bash
   npm run dev
   ```

The server will start on `http://localhost:3000`

## API Endpoints

### Base URL
```
http://localhost:3000/api
```

### 1. Get All Products
**GET** `/products`

Returns a list of all products.

**Response:**
```json
{
  "success": true,
  "count": 10,
  "data": [
    {
      "id": "1",
      "title": "Nike Air Max 270",
      "description": "Comfortable running shoes with excellent cushioning",
      "price": 129.99,
      "category": "Apparel",
      "imageUrl": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
      "brand": "Nike",
      "rating": 4.5,
      "stock": 25
    }
  ]
}
```

### 2. Get Product by ID
**GET** `/products/:id`

Returns a single product by its ID.

**Parameters:**
- `id` (string) - Product ID

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "1",
    "title": "Nike Air Max 270",
    "description": "Comfortable running shoes with excellent cushioning",
    "price": 129.99,
    "category": "Apparel",
    "imageUrl": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
    "brand": "Nike",
    "rating": 4.5,
    "stock": 25
  }
}
```

### 3. Filter Products by Category
**GET** `/products?category=Apparel`

Returns products filtered by category.

**Query Parameters:**
- `category` (string) - Category name (case-insensitive)

**Response:**
```json
{
  "success": true,
  "count": 4,
  "data": [
    {
      "id": "1",
      "title": "Nike Air Max 270",
      "category": "Apparel",
      // ... other fields
    }
  ]
}
```

### 4. Create New Product (Optional/Bonus)
**POST** `/products`

Creates a new product with input validation.

**Request Body:**
```json
{
  "title": "New Product",
  "description": "Product description (10-500 characters)",
  "price": 99.99,
  "category": "Electronics",
  "brand": "Brand Name",
  "stock": 50,
  "imageUrl": "https://example.com/image.jpg"
}
```

**Validation Rules:**
- `title`: Required, 1-100 characters
- `description`: Required, 10-500 characters
- `price`: Required, positive number
- `category`: Required, non-empty string
- `brand`: Required, non-empty string
- `stock`: Required, non-negative integer
- `imageUrl`: Required, valid URL

**Response:**
```json
{
  "success": true,
  "message": "Product created successfully",
  "data": {
    "id": "generated-id",
    "title": "New Product",
    "description": "Product description",
    "price": 99.99,
    "category": "Electronics",
    "brand": "Brand Name",
    "stock": 50,
    "imageUrl": "https://example.com/image.jpg",
    "rating": 0,
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

## Sample Requests

### Using cURL

1. **Get all products:**
   ```bash
   curl -X GET http://localhost:3000/api/products
   ```

2. **Get product by ID:**
   ```bash
   curl -X GET http://localhost:3000/api/products/1
   ```

3. **Filter by category:**
   ```bash
   curl -X GET "http://localhost:3000/api/products?category=Apparel"
   ```

4. **Create new product:**
   ```bash
   curl -X POST http://localhost:3000/api/products \
     -H "Content-Type: application/json" \
     -d '{
       "title": "Test Product",
       "description": "This is a test product description",
       "price": 49.99,
       "category": "Electronics",
       "brand": "Test Brand",
       "stock": 25,
       "imageUrl": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400"
     }'
   ```

### Using Postman

1. **Get all products:**
   - Method: `GET`
   - URL: `http://localhost:3000/api/products`

2. **Get product by ID:**
   - Method: `GET`
   - URL: `http://localhost:3000/api/products/1`

3. **Filter by category:**
   - Method: `GET`
   - URL: `http://localhost:3000/api/products?category=Apparel`

4. **Create new product:**
   - Method: `POST`
   - URL: `http://localhost:3000/api/products`
   - Headers: `Content-Type: application/json`
   - Body (raw JSON):
   ```json
   {
     "title": "Test Product",
     "description": "This is a test product description",
     "price": 49.99,
     "category": "Electronics",
     "brand": "Test Brand",
     "stock": 25,
     "imageUrl": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400"
   }
   ```

## Error Responses

### 404 - Product Not Found
```json
{
  "success": false,
  "message": "Product not found"
}
```

### 400 - Validation Error
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    {
      "type": "field",
      "value": "",
      "msg": "Title is required and must be between 1 and 100 characters",
      "path": "title",
      "location": "body"
    }
  ]
}
```

### 500 - Server Error
```json
{
  "success": false,
  "message": "Something went wrong!",
  "error": "Error details"
}
```

## Project Structure

```
ecommerce-api/
├── controllers/
│   └── productController.js # Product business logic
├── data/
│   └── products.js          # Mock data
├── middleware/
│   ├── validation.js        # Input validation
│   └── errorHandler.js      # Error handling
├── routes/
│   └── products.js          # Product routes
├── services/
│   └── productService.js    # Data operations
├── utils/
│   └── helpers.js           # Helper functions
├── package.json             # Dependencies and scripts
├── server.js               # Main server file
└── README.md               # API documentation
```

## Features

- ✅ RESTful API design with MVC architecture
- ✅ Separation of concerns (Routes, Controllers, Services, Middleware)
- ✅ Input validation with express-validator
- ✅ Centralized error handling middleware
- ✅ Reusable helper functions
- ✅ CORS enabled
- ✅ Security headers with Helmet
- ✅ Mock data with realistic product information
- ✅ Category filtering
- ✅ Product creation with validation
- ✅ Comprehensive API documentation

## Available Categories

- **Apparel**: Clothing, shoes, accessories
- **Electronics**: Phones, laptops, headphones
- **Books**: Fiction, non-fiction, educational

## Notes

- This is a mock API using in-memory data storage
- Data persists only during server runtime
- No database connection required
- Perfect for testing and development 