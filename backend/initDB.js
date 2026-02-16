/**
 * Database Initialization Script
 * Creates dummy users in MongoDB for testing
 * 
 * Run this script to populate the database:
 * node initDB.js
 */

const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

const initializeDatabase = async () => {
  try {
    // Connect to MongoDB
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/securetrust-bank';
    await mongoose.connect(mongoURI);
    console.log('✓ Connected to MongoDB');

    // Clear existing users (optional - remove this line to keep existing data)
    await User.deleteMany({});
    console.log('✓ Cleared existing users');

    // Create dummy user with credentials from requirements
    const dummyUser = new User({
      username: 'demo23',
      password: 'passworddemo321', // Will be hashed by the pre-save hook
      email: 'demo@securetrust.com',
      accountBalance: 10000
    });

    // Save user (password will be automatically hashed)
    await dummyUser.save();
    console.log('✓ Dummy user created successfully');
    console.log('\nTest Credentials:');
    console.log('Username: demo23');
    console.log('Password: passworddemo321');
    console.log('Balance: $10,000');

    // Close connection
    await mongoose.connection.close();
    console.log('\n✓ Database initialization complete');
  } catch (error) {
    console.error('✗ Database initialization error:', error);
    process.exit(1);
  }
};

initializeDatabase();
