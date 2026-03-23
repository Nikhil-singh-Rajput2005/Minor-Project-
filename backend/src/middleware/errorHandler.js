// Custom error class for API errors
class ApiError extends Error {
  constructor(statusCode, message, details = null) {
    super(message);
    this.statusCode = statusCode;
    this.details = details;
    Error.captureStackTrace(this, this.constructor);
  }
}

// Centralized error handler middleware
const logger = require('../utils/logger');
const errorHandler = (err, req, res, next) => {
  const isDevelopment = process.env.NODE_ENV === 'development';

  // Log all errors for debugging
  logger.error(`[${req.method} ${req.originalUrl}] ${err.stack || err}`);

  // Handle known API errors
  if (err instanceof ApiError) {
    logger.error(`[API ERROR] ${JSON.stringify(err.details)}`);
    return res.status(err.statusCode).json({
      success: false,
      message: err.message,
      data: err.details ? { errors: [{ message: err.message, details: err.details }] } : undefined,
      ...(isDevelopment && { stack: err.stack }),
    });
  }

  // Handle MongoDB validation errors
  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors).map((e) => ({
      field: e.path,
      message: e.message,
    }));
    logger.error(`[MONGOOSE VALIDATION] ${JSON.stringify(errors)}`);
    return res.status(400).json({
      success: false,
      message: 'Validation error',
      data: { errors },
    });
  }

  // Handle MongoDB duplicate key errors
  if (err.code === 11000) {
    const field = Object.keys(err.keyPattern)[0];
    logger.error(`[DUPLICATE KEY] ${field}`);
    return res.status(409).json({
      success: false,
      message: `${field.charAt(0).toUpperCase() + field.slice(1)} already exists`,
      data: { 
        errors: [{ 
          field,
          message: `${field.charAt(0).toUpperCase() + field.slice(1)} already exists`
        }] 
      },
    });
  }

  // Handle JWT errors
  if (err.name === 'JsonWebTokenError') {
    logger.error(`[JWT ERROR] ${err.message}`);
    return res.status(401).json({
      success: false,
      message: 'Invalid token',
    });
  }

  if (err.name === 'TokenExpiredError') {
    logger.error(`[JWT EXPIRED] ${err.message}`);
    return res.status(401).json({
      success: false,
      message: 'Token expired',
    });
  }

  // Default error response
  logger.error(`[UNHANDLED ERROR] ${err.message}`);
  return res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || 'Internal server error',
    ...(isDevelopment && { stack: err.stack, error: err }),
  });
};

// Wrap async controller functions to catch errors
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

module.exports = {
  ApiError,
  errorHandler,
  asyncHandler,
};
