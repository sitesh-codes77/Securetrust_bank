const User = require('../models/User');
const jwt = require('jsonwebtoken');

/**
 * Login Controller
 * Handles user authentication:
 * 1. Validate input
 * 2. Find user in database
 * 3. Compare passwords using bcrypt
 * 4. Generate JWT token if credentials are valid
 */

// Login endpoint
const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    // Validate input - check if username and password are provided
    if (!username || !password) {
      return res.status(400).json({ 
        success: false,
        message: 'Username and password are required' 
      });
    }

    // Find user in MongoDB by username
    const user = await User.findOne({ username: username.toLowerCase() });

    // Check if user exists
    if (!user) {
      return res.status(401).json({ 
        success: false,
        message: 'Invalid username or password' 
      });
    }

    // Compare entered password with hashed password in database
    const isPasswordValid = await user.comparePassword(password);

    if (!isPasswordValid) {
      return res.status(401).json({ 
        success: false,
        message: 'Invalid username or password' 
      });
    }

    // Create JWT token with user info
    // Token expires in 24 hours
    const token = jwt.sign(
      { 
        userId: user._id, 
        username: user.username,
        email: user.email 
      },
      process.env.JWT_SECRET || 'your-secret-key-change-in-production',
      { expiresIn: '24h' }
    );

    // Send successful response with token
    res.status(200).json({
      success: true,
      message: 'Login successful',
      token: token,
      user: {
        userId: user._id,
        username: user.username,
        email: user.email
      }
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Server error during login' 
    });
  }
};

/**
 * Get User Dashboard Data
 * Protected route - requires valid JWT token
 * Returns user info and dummy transactions
 */
const getDashboard = async (req, res) => {
  try {
    // User info is attached to request by authMiddleware
    const user = await User.findById(req.user.userId).select('-password');

    if (!user) {
      return res.status(404).json({ 
        success: false,
        message: 'User not found' 
      });
    }

    // Dummy recent transactions
    const dummyTransactions = [
      {
        id: 1,
        description: 'Grocery Shopping',
        amount: -45.99,
        date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        type: 'debit'
      },
      {
        id: 2,
        description: 'Salary Deposit',
        amount: 3000,
        date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
        type: 'credit'
      },
      {
        id: 3,
        description: 'Utility Bill',
        amount: -120,
        date: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
        type: 'debit'
      },
      {
        id: 4,
        description: 'Restaurant',
        amount: -65.50,
        date: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
        type: 'debit'
      },
      {
        id: 5,
        description: 'Transfer Received',
        amount: 250,
        date: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000),
        type: 'credit'
      }
    ];

    res.status(200).json({
      success: true,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        accountBalance: user.accountBalance
      },
      transactions: dummyTransactions
    });

  } catch (error) {
    console.error('Dashboard error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Error fetching dashboard data' 
    });
  }
};

module.exports = {
  login,
  getDashboard
};
