const { formatErrorResponse } = require('../utils/helpers');

// 404 handler
const notFoundHandler = (req, res) => {
  res.status(404).json(formatErrorResponse('Route not found'));
};

// Global error handler
const globalErrorHandler = (err, req, res, next) => {
  console.error(err.stack);
  
  const errorMessage = process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong!';
  
  res.status(500).json(formatErrorResponse(errorMessage, 
    process.env.NODE_ENV === 'development' ? err.message : {}
  ));
};

module.exports = {
  notFoundHandler,
  globalErrorHandler
}; 