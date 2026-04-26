const express = require('express');
const router = express.Router();
const { getDashboardStats, getAllUsers, toggleAdminStatus } = require('../controllers/adminController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.get('/dashboard', protect, adminOnly, getDashboardStats);
router.get('/users', protect, adminOnly, getAllUsers);
router.put('/users/:id/toggle-admin', protect, adminOnly, toggleAdminStatus);

module.exports = router;
