// src/routes/ownerRoutes.js
const express = require('express');
const router = express.Router();
const ownerController = require('../controllers/ownerController');
const { authMiddleware, checkRole } = require('../middleware/authMiddleware');

const isOwner = checkRole(['Store Owner']);

router.get('/dashboard', authMiddleware, isOwner, ownerController.getDashboardData);

module.exports = router;