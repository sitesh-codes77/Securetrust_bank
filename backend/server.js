const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

// Import routes
const authRoutes = require('./routes/authRoutes');

// Initialize Express app
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

/**
 * MongoDB Connection
 * Connects to MongoDB database
 * Update MONGODB_URI in .env file with your MongoDB connection string
 */
const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/securetrust-bank';
    await mongoose.connect(mongoURI);
    console.log('✓ MongoDB connected successfully');
  } catch (error) {
    console.error('✗ MongoDB connection error:', error);
    process.exit(1);
  }
};

// Connect to database
connectDB();

/**
 * API Routes
 */
app.use('/api/auth', authRoutes);

/**
 * Home endpoint
 */
app.get('/', (req, res) => {
  res.json({
    message: 'SecureTrust Bank API',
    version: '1.0.0',
    endpoints: {
      login: 'POST /api/auth/login',
      dashboard: 'GET /api/auth/dashboard (requires JWT token)'
    }
  });
});

/**
 * Error handling middleware
 */
app.use((error, req, res, next) => {
  console.error('Error:', error);
  res.status(error.status || 500).json({
    success: false,
    message: error.message || 'Internal server error'
  });
});

/**
 * Start Server
 */
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`\n🏦 SecureTrust Bank Backend Running on http://localhost:${PORT}`);
  console.log(`\nAPI Documentation:`);
  console.log(`- POST /api/auth/login - Login with credentials`);
  console.log(`- GET /api/auth/dashboard - Get dashboard data (needs JWT token)`);
  console.log(`\nTest credentials:`);
  console.log(`- Username: demo23`);
  console.log(`- Password: passworddemo321\n`);
});

module.exports = app;
