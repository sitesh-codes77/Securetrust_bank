# 🔐 Authentication & Architecture Documentation

## Overview

SecureTrust Bank implements a modern JWT (JSON Web Token) based authentication system with bcrypt password hashing, ensuring secure user authentication and authorization.

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                         CLIENT (React)                       │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Login Page → Submit Credentials → localStorage     │  │
│  │  Dashboard → Send JWT Token → Protected Routes      │  │
│  └──────────────────────────────────────────────────────┘  │
└────────────────────┬────────────────────────────────────────┘
                     │ HTTP Requests
                     ↓
┌─────────────────────────────────────────────────────────────┐
│                    SERVER (Express.js)                       │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │    Routes    │→ │ Controllers  │→ │   Models    │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
│         ↑                ↑                    ↓             │
│         └────┬───────────┴────────────────────┘             │
│              │ Middleware                                   │
│         ┌────┴──────────────┐                              │
│         │ authMiddleware.js │ (JWT Verification)          │
│         └───────────────────┘                              │
└─────────────────┬──────────────────────────────────────────┘
                  │
                  ↓
┌─────────────────────────────────────────────────────────────┐
│              DATABASE (MongoDB)                              │
│  Users Collection: { username, hashedPassword, email... }  │
└─────────────────────────────────────────────────────────────┘
```

## Authentication Flow

### 1. User Registration (on first setup)
```
User Data
   ↓
Validate Input
   ↓
Hash Password (bcrypt with 10 salt rounds)
   ↓
Save to MongoDB
   ↓
Confirmation
```

### 2. User Login Flow
```
User Credentials (username + password)
   ↓
Server receives: POST /api/auth/login
   ↓
Find user in MongoDB by username
   ↓
User found? → Compare passwords using bcrypt
   ↓
Password match? → Generate JWT Token
   ↓
Send token to client
   ↓
Client saves token to localStorage
   ↓
Redirect to Dashboard
```

### 3. Protected Route Access
```
User requests protected route
   ↓
Client sends request with JWT token in header:
Authorization: Bearer <token>
   ↓
Server receives request → authMiddleware.js
   ↓
Middleware extracts and verifies token
   ↓
Token valid? → Allow access to route
   ↓
Token invalid/expired? → Return 401 Unauthorized
   ↓
User redirected to login page
```

## Security Implementation

### Password Hashing with Bcrypt

**Why Bcrypt?**
- One-way hashing (cannot be reversed)
- Slow by design (resistant to brute force)
- Salt included (prevents rainbow table attacks)
- Adaptive (can increase difficulty as computing power increases)

**Implementation:**
```javascript
// User Model (User.js)
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  // Generate salt with 10 rounds
  const salt = await bcrypt.genSalt(10);
  
  // Hash password
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Compare during login
userSchema.methods.comparePassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};
```

**Flow:**
1. User enters password: "passworddemo321"
2. Server generates random salt
3. Salt + password → hash using bcrypt algorithm
4. Hash stored in database (original password never stored)
5. On login, entered password + stored salt → new hash
6. Compare new hash with stored hash
7. If match → authentication successful

### JWT Token Authentication

**Token Structure:**
```
Header.Payload.Signature
```

**Header:**
```json
{
  "alg": "HS256",
  "typ": "JWT"
}
```

**Payload:**
```json
{
  "userId": "user_id_from_database",
  "username": "demo23",
  "email": "demo@securetrust.com",
  "iat": 1708095000,
  "exp": 1708181400  // 24 hours later
}
```

**Signature:**
```
HMACSHA256(
  base64UrlEncode(header) + "." +
  base64UrlEncode(payload),
  'your-secret-key-change-in-production'
)
```

**Implementation:**
```javascript
// Generate token (authController.js)
const token = jwt.sign(
  { 
    userId: user._id,
    username: user.username,
    email: user.email
  },
  process.env.JWT_SECRET,
  { expiresIn: '24h' }
);

// Verify token (authMiddleware.js)
const decoded = jwt.verify(token, process.env.JWT_SECRET);
req.user = decoded; // User info available in route handler
```

**Token Expiration:**
- Set to 24 hours for security
- If expired, user must login again to get new token
- Cannot extend token without re-authentication

### Environment Security

**Never commit secrets to version control!**

```env
# .env.local (NOT committed to git)
JWT_SECRET=securetrust-demo-secret-key-2024
MONGODB_URI=mongodb://localhost:27017/securetrust-bank
```

**Production Recommendations:**
- Generate strong random JWT_SECRET (32+ characters)
- Use environment variable management service
- Never log credentials or sensitive data
- Use HTTPS only (TLS encryption for data in transit)

## Database Schema

### User Model

```javascript
{
  _id: ObjectId("..."),
  username: "demo23",           // Unique username
  password: "$2a$10$...",       // Bcrypt hash
  email: "demo@securetrust.com",
  accountBalance: 10000,        // Starting balance
  createdAt: "2024-02-16T10:00:00Z"
}
```

**Field Details:**
- `username`: Unique identifier for login
- `password`: Bcrypt hashed (never stored in plain text)
- `email`: Contact email
- `accountBalance`: Account funds (dummy data)
- `createdAt`: Account creation timestamp

## API Endpoints

### POST /api/auth/login
**Public endpoint** - No authentication required

**Request:**
```http
POST /api/auth/login
Content-Type: application/json

{
  "username": "demo23",
  "password": "passworddemo321"
}
```

**Response Success (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "userId": "507f1f77bcf86cd799439011",
    "username": "demo23",
    "email": "demo@securetrust.com"
  }
}
```

**Response Failure (401):**
```json
{
  "success": false,
  "message": "Invalid username or password"
}
```

### GET /api/auth/dashboard
**Protected endpoint** - Requires valid JWT token

**Request:**
```http
GET /api/auth/dashboard
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Response Success (200):**
```json
{
  "success": true,
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "username": "demo23",
    "email": "demo@securetrust.com",
    "accountBalance": 10000
  },
  "transactions": [
    {
      "id": 1,
      "description": "Grocery Shopping",
      "amount": -45.99,
      "date": "2024-02-14T10:30:00Z",
      "type": "debit"
    }
  ]
}
```

**Response Failure (401):**
```json
{
  "success": false,
  "message": "Invalid or expired token"
}
```

## File-by-File Authentication Explanation

### backend/models/User.js
```javascript
// Password hashing happens automatically before saving
userSchema.pre('save', async function(next) {
  // Only hash if password is modified
  if (!this.isModified('password')) return next();
  
  // Generate salt and hash
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Compare entered password with hashed password
userSchema.methods.comparePassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};
```

**Why two separate methods?**
- `.pre('save')`: Automatically called when saving to DB
- `.comparePassword()`: Called manually during login
- Separation of concerns (storage vs. verification)

### backend/controllers/authController.js
```javascript
const login = async (req, res) => {
  // 1. Validate input
  if (!username || !password) {
    return res.status(400).json({ message: 'Required fields missing' });
  }
  
  // 2. Find user
  const user = await User.findOne({ username });
  if (!user) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }
  
  // 3. Compare passwords (uses bcrypt)
  const isPasswordValid = await user.comparePassword(password);
  if (!isPasswordValid) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }
  
  // 4. Generate JWT token
  const token = jwt.sign(
    { userId: user._id, username: user.username },
    process.env.JWT_SECRET,
    { expiresIn: '24h' }
  );
  
  // 5. Send response
  res.status(200).json({
    success: true,
    token: token,
    user: { username, userId }
  });
};
```

**Security Note:** Generic error messages ("Invalid username or password" instead of "User not found" or "Wrong password") prevent account enumeration attacks.

### backend/middleware/authMiddleware.js
```javascript
const authMiddleware = (req, res, next) => {
  // 1. Extract token from Authorization header
  const token = req.header('Authorization')?.replace('Bearer ', '');
  
  // 2. Check if token exists
  if (!token) {
    return res.status(401).json({ message: 'No token provided' });
  }
  
  try {
    // 3. Verify token signature and expiration
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // 4. Attach user info to request
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Invalid token' });
  }
};
```

**Token Verification Process:**
1. Token must be properly formatted
2. Signature must match (proves server created it)
3. Expiration must be in the future
4. Claims (data) must be intact

### backend/routes/authRoutes.js
```javascript
// Public route
router.post('/login', login);

// Protected route - authMiddleware runs first
router.get('/dashboard', authMiddleware, getDashboard);
```

**Middleware Chain:**
1. Request comes in
2. authMiddleware.js runs (verifies token)
3. If valid, getDashboard function runs
4. If invalid, returns 401 error (never reaches getDashboard)

### frontend/pages/LoginPage.js
```javascript
// 1. Get token from login response
const response = await axios.post('/api/auth/login', credentials);

// 2. Store token in localStorage
localStorage.setItem('authToken', response.data.token);

// 3. Redirect to dashboard
navigate('/dashboard');
```

### frontend/pages/DashboardPage.js
```javascript
// 1. Retrieve token from localStorage
const token = localStorage.getItem('authToken');

// 2. Send token with request
axios.get('/api/auth/dashboard', {
  headers: { 'Authorization': `Bearer ${token}` }
});

// 3. If 401, user logged out
// Clear token and redirect to login
```

## Best Practices Implemented

✅ **Password Security**
- Never store plain text passwords
- Use bcrypt with adequate salt rounds
- Compare using secure comparison function

✅ **Token Security**
- Short expiration time (24 hours)
- Signed with secure secret key
- Verified on every protected request

✅ **Error Handling**
- Generic error messages (prevent enumeration)
- Specific logging for debugging
- Proper HTTP status codes

✅ **Input Validation**
- Check required fields exist
- Verify data types
- Validate format and length

✅ **Protected Routes**
- Middleware checks authentication
- User info attached to request
- Logged actions for security audit

## Testing the Authentication

### Test 1: Invalid Credentials
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"demo23","password":"wrongpassword"}'

# Expected: 401 Unauthorized
```

### Test 2: Successful Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"demo23","password":"passworddemo321"}'

# Expected: 200 OK with token
```

### Test 3: Access Protected Route with Token
```bash
curl -X GET http://localhost:5000/api/auth/dashboard \
  -H "Authorization: Bearer <your_token_here>"

# Expected: 200 OK with dashboard data
```

### Test 4: Access Protected Route without Token
```bash
curl -X GET http://localhost:5000/api/auth/dashboard

# Expected: 401 Unauthorized
```

## Security Hardening (Production)

1. **HTTPS Only** - Encrypt data in transit
2. **Rate Limiting** - Prevent brute force attacks
3. **CORS Configuration** - Restrict origins
4. **Input Sanitization** - Prevent injection attacks
5. **Logging & Monitoring** - Track suspicious activity
6. **Regular Updates** - Keep dependencies updated
7. **Secrets Management** - Use secure key management
8. **Database Backups** - Regular automated backups
9. **SSL Certificates** - Valid HTTPS certificates
10. **Security Headers** - Set proper HTTP headers

---

**This architecture maintains security while remaining beginner-friendly and well-documented.**
