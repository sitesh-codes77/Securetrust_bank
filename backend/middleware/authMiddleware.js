const jwt = require('jsonwebtoken');

/**
 * JWT Authentication Middleware
 * Verifies the JWT token in the request header
 * If valid, adds user info to request object
 * If invalid, returns 401 Unauthorized
 */
const authMiddleware = (req, res, next) => {
  // Get token from Authorization header (format: Bearer <token>)
  const token = req.header('Authorization')?.replace('Bearer ', '');

  // Check if token exists
  if (!token) {
    return res.status(401).json({ message: 'No authentication token provided' });
  }

  try {
    // Verify token using the same secret key
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key-change-in-production');
    
    // Attach user info to request object for use in route handlers
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
};

module.exports = authMiddleware;
