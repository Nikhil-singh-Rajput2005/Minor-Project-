const express = require('express');
const router = express.Router();
const { signup, login, getMe, refreshToken, changePassword } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');
const { validate } = require('../validation/schemas');
const { authSchemas } = require('../validation/schemas');

// Public routes with validation
router.post('/signup', validate(authSchemas.signup), signup);
router.post('/login', validate(authSchemas.login), login);
router.post('/refresh', refreshToken);

// Protected routes
router.get('/me', protect, getMe);
router.post('/change-password', protect, validate(authSchemas.changePassword), changePassword);

module.exports = router;