const express = require('express');
const router = express.Router();
const eventsController = require('../controllers/eventsController');
const { authenticateToken } = require('../middleware/authMiddleware');

// Public routes
router.get('/all', eventsController.getAllEvents);
router.get('/:id', eventsController.getEventById);

// Protected routes
router.post('/', authenticateToken, eventsController.createEvent);
router.post('/:id/attend', authenticateToken, eventsController.attendEvent);
router.post('/:id/cancel', authenticateToken, eventsController.cancelEventAttendance);
router.delete('/:id', authenticateToken, eventsController.deleteEvent);

module.exports = router;
