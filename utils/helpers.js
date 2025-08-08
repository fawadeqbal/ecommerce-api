// Generate unique ID
const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

// Format response
const formatResponse = (success, data, message = '', count = null) => {
  const response = {
    success,
    data
  };
  
  if (message) response.message = message;
  if (count !== null) response.count = count;
  
  return response;
};

// Format error response
const formatErrorResponse = (message, error = null) => {
  const response = {
    success: false,
    message
  };
  
  if (error) response.error = error;
  
  return response;
};

module.exports = {
  generateId,
  formatResponse,
  formatErrorResponse
}; 