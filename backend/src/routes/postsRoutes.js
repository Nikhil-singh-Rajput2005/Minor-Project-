const express = require('express');
const router = express.Router();
const postsController = require('../controllers/postsController');
const { authenticateToken } = require('../middleware/authMiddleware');

// Public routes
router.get('/all', postsController.getAllPosts);
router.get('/:id', postsController.getPostById);

// Protected routes
router.post('/', authenticateToken, postsController.createPost);
router.put('/:id', authenticateToken, postsController.updatePost);
router.delete('/:id', authenticateToken, postsController.deletePost);
router.post('/:id/like', authenticateToken, postsController.likePost);
router.post('/:id/comment', authenticateToken, postsController.commentOnPost);

module.exports = router;
