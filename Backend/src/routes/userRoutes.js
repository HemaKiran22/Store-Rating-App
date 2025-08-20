// src/routes/userRoutes.js
const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { authMiddleware, checkRole } = require('../middleware/authMiddleware');

// Route to get stores (accessible by Normal User and Store Owner)
// It uses authMiddleware to verify the token and checkRole to ensure authorization
router.get('/stores', authMiddleware, checkRole(['Normal User', 'Store Owner']), userController.getStores);

// Route to update password (accessible by any authenticated user)
router.put('/password', authMiddleware, userController.updatePassword);

// Route to submit/modify a rating (accessible by Normal User)
router.post('/stores/:storeId/rate', authMiddleware, checkRole(['Normal User']), userController.submitRating);

module.exports = router;