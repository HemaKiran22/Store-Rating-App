// src/routes/adminRoutes.js
const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { authMiddleware, checkRole } = require('../middleware/authMiddleware');

const isAdmin = checkRole(['System Administrator']);

router.get('/dashboard-stats', authMiddleware, isAdmin, adminController.getDashboardStats);
router.get('/stores', authMiddleware, isAdmin, adminController.getStores);
router.get('/users', authMiddleware, isAdmin, adminController.getUsers);
router.post('/users', authMiddleware, isAdmin, adminController.addUser);
router.post('/stores', authMiddleware, isAdmin, adminController.addStore);

module.exports = router;