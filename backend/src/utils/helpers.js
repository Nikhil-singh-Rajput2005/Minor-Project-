// Helper to validate password strength
const validatePasswordStrength = (password) => {
  // Match Joi schema requirements: min 6 chars, at least 1 number
  const minLength = 6;
  const errors = [];

  console.log('[PASSWORD VALIDATION] Testing password:', password);

  if (password.length < minLength) {
    errors.push(`Password must be at least ${minLength} characters long`);
  }

  if (!/[0-9]/.test(password)) {
    errors.push('Password must contain at least one number');
  }

  const result = {
    isValid: errors.length === 0,
    errors,
  };
  
  console.log('[PASSWORD VALIDATION] Result:', result);
  
  return result;
};

// Generate secure random token
const generateSecureToken = () => {
  return require('crypto').randomBytes(32).toString('hex');
};

// Format error response
const formatValidationError = (errors) => {
  return Array.isArray(errors) ? errors : [errors];
};

module.exports = {
  validatePasswordStrength,
  generateSecureToken,
  formatValidationError,
};
