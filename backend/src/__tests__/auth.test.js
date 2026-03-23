const { ApiError, asyncHandler } = require('../middleware/errorHandler');
const { validatePasswordStrength } = require('../utils/helpers');

describe('authController', () => {
  describe('validatePasswordStrength', () => {
    it('should reject password without uppercase letter', () => {
      const result = validatePasswordStrength('password123!');
      expect(result.isValid).toBe(false);
      expect(result.errors.some(e => e.includes('uppercase'))).toBe(true);
    });

    it('should reject password without number', () => {
      const result = validatePasswordStrength('Password!');
      expect(result.isValid).toBe(false);
      expect(result.errors.some(e => e.includes('number'))).toBe(true);
    });

    it('should reject password without special character', () => {
      const result = validatePasswordStrength('Password123');
      expect(result.isValid).toBe(false);
      expect(result.errors.some(e => e.includes('special'))).toBe(true);
    });

    it('should accept valid password', () => {
      const result = validatePasswordStrength('Password123!');
      expect(result.isValid).toBe(true);
      expect(result.errors).toHaveLength(0);
    });
  });

  describe('ApiError', () => {
    it('should create error with status code and message', () => {
      const error = new ApiError(400, 'Bad Request', { field: 'email' });
      expect(error.statusCode).toBe(400);
      expect(error.message).toBe('Bad Request');
      expect(error.details.field).toBe('email');
    });
  });
});
