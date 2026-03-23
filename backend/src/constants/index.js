// User roles
const USER_ROLES = {
  STUDENT: 'student',
  ADMIN: 'admin',
  FACULTY: 'faculty',
};

// HTTP Status Codes
const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  INTERNAL_SERVER_ERROR: 500,
};

// Error Messages
const ERROR_MESSAGES = {
  INVALID_CREDENTIALS: 'Invalid email or password',
  USER_ALREADY_EXISTS: 'User already exists with this email',
  USER_NOT_FOUND: 'User not found',
  NOT_AUTHORIZED: 'Not authorized to perform this action',
  INVALID_TOKEN: 'Invalid or expired token',
  TOKEN_REQUIRED: 'No token provided',
  VALIDATION_ERROR: 'Validation error',
  SERVER_ERROR: 'Internal server error',
  RESOURCE_NOT_FOUND: 'Resource not found',
};

// Success Messages
const SUCCESS_MESSAGES = {
  LOGIN_SUCCESS: 'Login successful',
  SIGNUP_SUCCESS: 'User registered successfully',
  LOGOUT_SUCCESS: 'Logged out successfully',
  PROFILE_UPDATED: 'Profile updated successfully',
  RESOURCE_CREATED: 'Resource created successfully',
  RESOURCE_UPDATED: 'Resource updated successfully',
  RESOURCE_DELETED: 'Resource deleted successfully',
};

// Password Requirements
const PASSWORD_RULES = {
  MIN_LENGTH: 8,
  REQUIRE_UPPERCASE: true,
  REQUIRE_LOWERCASE: true,
  REQUIRE_NUMBERS: true,
  REQUIRE_SPECIAL_CHARS: true,
};

// Event Categories
const EVENT_CATEGORIES = ['tech', 'sports', 'cultural', 'academic', 'social', 'other'];

// Post Types
const POST_TYPES = ['text', 'image', 'link', 'poll'];

// Marketplace Categories
const MARKETPLACE_CATEGORIES = ['textbooks', 'electronics', 'furniture', 'clothing', 'notes', 'other'];

// Token Types
const TOKEN_TYPES = {
  ACCESS: 'accessToken',
  REFRESH: 'refreshToken',
  RESET_PASSWORD: 'resetPassword',
  VERIFY_EMAIL: 'verifyEmail',
};

// Request Validation Rules
const VALIDATION_RULES = {
  NAME_MIN_LENGTH: 2,
  NAME_MAX_LENGTH: 50,
  EMAIL_PATTERN: /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
  PHONE_PATTERN: /^[0-9]{10}$/,
  BIO_MAX_LENGTH: 500,
};

// Pagination Defaults
const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 10,
  MAX_LIMIT: 100,
};

module.exports = {
  USER_ROLES,
  HTTP_STATUS,
  ERROR_MESSAGES,
  SUCCESS_MESSAGES,
  PASSWORD_RULES,
  EVENT_CATEGORIES,
  POST_TYPES,
  MARKETPLACE_CATEGORIES,
  TOKEN_TYPES,
  VALIDATION_RULES,
  PAGINATION,
};
