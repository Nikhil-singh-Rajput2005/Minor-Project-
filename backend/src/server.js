const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const logger = require('./utils/logger');
const { errorHandler } = require('./middleware/errorHandler');
const { sanitizeMiddleware } = require('./middleware/sanitization');
const { apiLimiter, authLimiter } = require('./middleware/rateLimiter');

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

// Initialize Express app
const app = express();

// Security Middleware
app.use(helmet()); // Set various HTTP headers for security
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  credentials: true,
}));

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Sanitization middleware
app.use(sanitizeMiddleware);

// Rate limiting middleware
// Temporarily disabled for testing - uncomment when moving to production
// app.use('/api/', apiLimiter); // General API rate limiting
// app.use('/api/auth/signup', authLimiter); // Specific rate limiting for signup
// app.use('/api/auth/login', authLimiter); // Specific rate limiting for login

// Request logging middleware
app.use((req, res, next) => {
  logger.http(`${req.method} ${req.path} - IP: ${req.ip}`);
  next();
});

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/users', require('./routes/usersRoutes'));
app.use('/api/posts', require('./routes/postsRoutes'));
app.use('/api/events', require('./routes/eventsRoutes'));
app.use('/api/groups', require('./routes/groupsRoutes'));
app.use('/api/roommates', require('./routes/roommatesRoutes'));
app.use('/api/notes', require('./routes/notesRoutes'));
app.use('/api/marketplace', require('./routes/marketplaceRoutes'));
app.use('/api/search', require('./routes/searchRoutes'));

// Health check route
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'College Connect API is running',
    timestamp: new Date().toISOString(),
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
  });
});

// Error handling middleware (must be last)
app.use(errorHandler);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  logger.info(`🚀 Server running on port ${PORT}`);
  logger.info(`📍 API available at http://localhost:${PORT}/api`);
});

module.exports = app;
