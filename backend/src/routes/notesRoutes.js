const express = require('express');
const router = express.Router();
const notesController = require('../controllers/notesController');
const { authenticateToken } = require('../middleware/authMiddleware');

// Public routes
router.get('/all', notesController.getAllNotes);
router.get('/:id', notesController.getNoteById);

// Protected routes
router.post('/', authenticateToken, notesController.createNote);
router.put('/:id', authenticateToken, notesController.updateNote);
router.delete('/:id', authenticateToken, notesController.deleteNote);
router.post('/:id/download', authenticateToken, notesController.downloadNote);

module.exports = router;
