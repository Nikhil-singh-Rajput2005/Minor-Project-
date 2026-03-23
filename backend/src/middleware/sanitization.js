const xss = require('xss');

// Sanitize string inputs to prevent XSS
const sanitizeString = (str) => {
  if (!str || typeof str !== 'string') return str;
  return xss(str, {
    whiteList: {},
    stripIgnoredTag: true,
  });
};

// Sanitize object properties
const sanitizeObject = (obj) => {
  if (!obj || typeof obj !== 'object') return obj;

  const sanitized = {};
  for (const [key, value] of Object.entries(obj)) {
    if (typeof value === 'string') {
      sanitized[key] = sanitizeString(value);
    } else if (typeof value === 'object' && value !== null) {
      sanitized[key] = sanitizeObject(value);
    } else {
      sanitized[key] = value;
    }
  }
  return sanitized;
};

// Sanitize middleware
const sanitizeMiddleware = (req, res, next) => {
  if (req.body && typeof req.body === 'object') {
    req.body = sanitizeObject(req.body);
  }
  next();
};

module.exports = {
  sanitizeString,
  sanitizeObject,
  sanitizeMiddleware,
};
