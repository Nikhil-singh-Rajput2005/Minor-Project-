const User = require('../models/User');
const jwt = require('jsonwebtoken');
const { ApiError, asyncHandler } = require('../middleware/errorHandler');
const { sendSuccess } = require('../utils/responseHandler');
const { validatePasswordStrength } = require('../utils/helpers');
const logger = require('../utils/logger');
const { SUCCESS_MESSAGES, ERROR_MESSAGES } = require('../constants');

// Generate JWT Token
const generateToken = (id, type = 'accessToken') => {
  const secret = type === 'refreshToken' 
    ? process.env.JWT_REFRESH_SECRET 
    : process.env.JWT_SECRET;
  const expiresIn = type === 'refreshToken' 
    ? process.env.JWT_REFRESH_EXPIRE 
    : process.env.JWT_EXPIRE;

  return jwt.sign({ id, type }, secret, {
    expiresIn,
  });
};

// @desc    Register a new user
// @route   POST /api/auth/signup
// @access  Public
exports.signup = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  // Validate password strength
  const passwordValidation = validatePasswordStrength(password);
  if (!passwordValidation.isValid) {
    throw new ApiError(400, ERROR_MESSAGES.VALIDATION_ERROR, {
      field: 'password',
      errors: passwordValidation.errors,
    });
  }

  // Check if user already exists
  const userExists = await User.findOne({ email });
  if (userExists) {
    logger.warn(`Signup attempt for existing email: ${email}`);
    throw new ApiError(409, ERROR_MESSAGES.USER_ALREADY_EXISTS);
  }

  // Create user
  const user = await User.create({
    name,
    email,
    password,
  });

  // Generate tokens
  const accessToken = generateToken(user._id, 'accessToken');
  const refreshToken = generateToken(user._id, 'refreshToken');

  logger.info(`New user registered: ${email}`);

  res.status(201).json({
    success: true,
    message: SUCCESS_MESSAGES.SIGNUP_SUCCESS,
    data: {
      accessToken,
      refreshToken,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    },
  });
});

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
exports.login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  // Check if user exists (include password field)
  const user = await User.findOne({ email }).select('+password');
  if (!user) {
    logger.warn(`Login attempt for non-existent user: ${email}`);
    throw new ApiError(401, ERROR_MESSAGES.INVALID_CREDENTIALS);
  }

  // Check password
  const isPasswordCorrect = await user.comparePassword(password);
  if (!isPasswordCorrect) {
    logger.warn(`Failed login attempt for: ${email}`);
    throw new ApiError(401, ERROR_MESSAGES.INVALID_CREDENTIALS);
  }

  // Update last login
  user.lastLogin = new Date();
  await user.save();

  // Generate tokens
  const accessToken = generateToken(user._id, 'accessToken');
  const refreshToken = generateToken(user._id, 'refreshToken');

  logger.info(`User logged in: ${email}`);

  res.status(200).json({
    success: true,
    message: SUCCESS_MESSAGES.LOGIN_SUCCESS,
    data: {
      accessToken,
      refreshToken,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    },
  });
});

// @desc    Get current user
// @route   GET /api/auth/me
// @access  Private
exports.getMe = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.id);

  if (!user) {
    throw new ApiError(404, ERROR_MESSAGES.USER_NOT_FOUND);
  }

  res.status(200).json({
    success: true,
    data: {
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        phone: user.phone,
        major: user.major,
        semester: user.semester,
        bio: user.bio,
        avatar: user.avatar,
        createdAt: user.createdAt,
      },
    },
  });
});

// @desc    Refresh access token
// @route   POST /api/auth/refresh
// @access  Public
exports.refreshToken = asyncHandler(async (req, res) => {
  const { refreshToken } = req.body;

  if (!refreshToken) {
    throw new ApiError(401, ERROR_MESSAGES.TOKEN_REQUIRED);
  }

  try {
    const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);

    if (decoded.type !== 'refreshToken') {
      throw new ApiError(401, ERROR_MESSAGES.INVALID_TOKEN);
    }

    const user = await User.findById(decoded.id);
    if (!user) {
      throw new ApiError(404, ERROR_MESSAGES.USER_NOT_FOUND);
    }

    const newAccessToken = generateToken(user._id, 'accessToken');

    res.status(200).json({
      success: true,
      data: {
        accessToken: newAccessToken,
      },
    });
  } catch (error) {
    throw new ApiError(401, ERROR_MESSAGES.INVALID_TOKEN);
  }
});

// @desc    Change password
// @route   POST /api/auth/change-password
// @access  Private
exports.changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;

  const user = await User.findById(req.user.id).select('+password');

  // Verify current password
  const isPasswordCorrect = await user.comparePassword(currentPassword);
  if (!isPasswordCorrect) {
    throw new ApiError(401, ERROR_MESSAGES.INVALID_CREDENTIALS);
  }

  // Validate new password strength
  const passwordValidation = validatePasswordStrength(newPassword);
  if (!passwordValidation.isValid) {
    throw new ApiError(400, ERROR_MESSAGES.VALIDATION_ERROR, {
      field: 'newPassword',
      errors: passwordValidation.errors,
    });
  }

  // Update password
  user.password = newPassword;
  await user.save();

  logger.info(`Password changed for user: ${user.email}`);

  res.status(200).json({
    success: true,
    message: 'Password changed successfully',
  });
});