const express = require('express');
const router = express.Router();
const { login, getDashboard } = require('../controllers/authController');
const authMiddleware = require('../middleware/authMiddleware');

/**
 * Authentication Routes
 * 
 * POST /api/auth/login - User login endpoint
 * POST /api/auth/dashboard - Get dashboard data (protected)
 */

// Login route - public endpoint
// Expects: { username, password }
// Returns: JWT token on success
router.post('/login', login);

// Dashboard route - protected endpoint
// Requires: Valid JWT token in Authorization header
// Returns: User data and transactions
router.get('/dashboard', authMiddleware, getDashboard);

module.exports = router;
