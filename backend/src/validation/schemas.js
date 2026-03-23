const joi = require('joi');

// Validation schemas
const authSchemas = {
  signup: joi.object({
    name: joi.string().min(2).max(50).required().messages({
      'string.min': 'Name must be at least 2 characters',
      'string.max': 'Name cannot exceed 50 characters',
      'any.required': 'Name is required',
    }),
    email: joi
      .string()
      .email()
      .required()
      .messages({
        'string.email': 'Please provide a valid email address',
        'any.required': 'Email is required',
      }),
    password: joi
      .string()
      .min(6)
      .pattern(/[0-9]/, 'digit')
      .required()
      .messages({
        'string.min': 'Password must be at least 6 characters',
        'string.pattern.name': 'Password must contain {#label}',
        'any.required': 'Password is required',
      }),
  }),

  login: joi.object({
    email: joi
      .string()
      .email()
      .required()
      .messages({
        'string.email': 'Please provide a valid email address',
        'any.required': 'Email is required',
      }),
    password: joi.string().required().messages({
      'any.required': 'Password is required',
    }),
  }),

  updateProfile: joi.object({
    name: joi.string().min(2).max(50),
    bio: joi.string().max(500),
    phone: joi.string().pattern(/^[0-9]{10}$/),
    major: joi.string(),
    semester: joi.number().min(1).max(8),
    interests: joi.array().items(joi.string()),
  }),

  changePassword: joi.object({
    currentPassword: joi.string().required(),
    newPassword: joi
      .string()
      .min(6)
      .pattern(/[0-9]/)
      .required()
      .invalid(joi.ref('currentPassword'))
      .messages({
        'string.min': 'Password must be at least 6 characters',
        'string.pattern.name': 'Password must contain {#label}',
        'any.invalid': 'New password must be different from current password',
      }),
    confirmPassword: joi.string().valid(joi.ref('newPassword')).required(),
  }),
};

const eventSchemas = {
  create: joi.object({
    title: joi.string().min(3).max(100).required(),
    description: joi.string().min(10).max(1000).required(),
    date: joi.date().iso().required(),
    time: joi.string().required(),
    location: joi.string().required(),
    category: joi.string().valid('tech', 'sports', 'cultural', 'academic', 'social'),
    image: joi.string().uri(),
  }),

  update: joi.object({
    title: joi.string().min(3).max(100),
    description: joi.string().min(10).max(1000),
    date: joi.date().iso(),
    time: joi.string(),
    location: joi.string(),
    category: joi.string().valid('tech', 'sports', 'cultural', 'academic', 'social'),
  }),
};

const postSchemas = {
  create: joi.object({
    content: joi.string().min(1).max(5000).required(),
    image: joi.string().uri(),
    type: joi.string().valid('text', 'image', 'link', 'poll'),
  }),

  update: joi.object({
    content: joi.string().min(1).max(5000),
    image: joi.string().uri(),
  }),
};

const marketplaceSchemas = {
  create: joi.object({
    name: joi.string().min(3).max(200).required(),
    description: joi.string().min(10).max(1000).required(),
    price: joi.number().min(0).required(),
    category: joi.string().valid('textbooks', 'electronics', 'furniture', 'clothing', 'notes', 'other'),
    image: joi.string().uri(),
  }),

  update: joi.object({
    name: joi.string().min(3).max(200),
    description: joi.string().min(10).max(1000),
    price: joi.number().min(0),
    category: joi.string().valid('textbooks', 'electronics', 'furniture', 'clothing', 'notes', 'other'),
  }),
};

// Validate function with options
const validate = (schema, options = {}) => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true,
      ...options,
    });

    if (error) {
      const details = error.details.map((err) => ({
        field: err.path.join('.'),
        message: err.message,
      }));

      return res.status(400).json({
        success: false,
        message: 'Validation error',
        data: {
          errors: details,
        }
      });
    }

    // Replace request body with validated value
    req.body = value;
    next();
  };
};

module.exports = {
  authSchemas,
  eventSchemas,
  postSchemas,
  marketplaceSchemas,
  validate,
};
