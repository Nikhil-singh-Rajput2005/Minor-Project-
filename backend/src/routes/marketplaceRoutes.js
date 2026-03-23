const express = require('express');
const router = express.Router();
const marketplaceController = require('../controllers/marketplaceController');
const { authenticateToken } = require('../middleware/authMiddleware');

// Public routes
router.get('/all', marketplaceController.getAllItems);
router.get('/:id', marketplaceController.getItemById);

// Protected routes
router.post('/', authenticateToken, marketplaceController.createItem);
router.put('/:id', authenticateToken, marketplaceController.updateItem);
router.delete('/:id', authenticateToken, marketplaceController.deleteItem);
router.post('/:id/toggle', authenticateToken, marketplaceController.toggleItemForSale);

module.exports = router;
