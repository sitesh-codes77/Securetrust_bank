# 🎯 SETUP VERIFICATION & GETTING STARTED

## Pre-Installation Checklist

Before you start, verify you have everything:

- [ ] Node.js installed (v14+)?
  ```bash
  node --version  # Should show v14.x.x or higher
  npm --version   # Should show 6.x.x or higher
  ```

- [ ] MongoDB installed or MongoDB Atlas account?
  - **Local:** `mongod --version`
  - **Cloud:** [Create MongoDB Atlas Account](https://www.mongodb.com/cloud/atlas)

- [ ] Code editor installed (VS Code recommended)?

- [ ] Git installed (optional but recommended)?
  ```bash
  git --version
  ```

---

## 🚀 Installation Steps

### Step 1: Backend Setup (Terminal 1)

```bash
# Navigate to backend folder
cd backend

# Install all dependencies
npm install

# Initialize database with dummy user
node initDB.js

# Expected output:
# ✓ Connected to MongoDB
# ✓ Cleared existing users
# ✓ Dummy user created successfully
# Username: demo23
# Password: passworddemo321

# Start the server
npm start

# Expected output:
# ✓ MongoDB connected successfully
# 🏦 SecureTrust Bank Backend Running on http://localhost:5000
```

**If backend fails to start:**
- ❌ MongoDB error? Make sure `mongod` is running
- ❌ Port 5000 in use? Change PORT in .env.local
- ❌ Missing dependencies? Run `npm install` again

---

### Step 2: Frontend Setup (Terminal 2)

```bash
# Navigate to frontend folder
cd frontend

# Install all dependencies
npm install

# Start the React development server
npm start

# Expected output:
# Compiled successfully!
# You can now view securetrust-bank-frontend in the browser.
# Local: http://localhost:3000
```

**If frontend fails to start:**
- ❌ Port 3000 in use? Change PORT in terminal or wait a moment
- ❌ Missing dependencies? Run `npm install` again
- ❌ Module not found? Check for typos in package.json

---

## 🧪 Test the Application

### Test 1: Home Page
1. Open `http://localhost:3000` in browser
2. You should see:
   - Navigation bar with SecureTrust Bank logo ✅
   - Hero section with "Welcome to SecureTrust Bank" ✅
   - Services section with 4 cards ✅
   - About section ✅
   - Footer with contact info ✅

### Test 2: Login Page
1. Click "Get Started Now" button
2. You should see:
   - Login form ✅
   - Username field ✅
   - Password field ✅
   - Remember Me checkbox ✅
   - Demo credentials hint ✅

3. Test form validation:
   - Leave username empty, click Login → Error message ✅
   - Leave password empty, click Login → Error message ✅
   - Enter short password (< 6 chars) → Error message ✅

### Test 3: Successful Login
1. Enter credentials:
   - Username: `demo23`
   - Password: `passworddemo321`
2. Click Login button
3. You should see:
   - Dashboard loading ✅
   - Welcome message with your username ✅
   - Account balance: $10,000.00 ✅
   - 5 transactions listed ✅
   - Feature cards ✅
   - Logout button ✅

### Test 4: Logout
1. Click "Logout" button on dashboard
2. You should see:
   - Redirect to login page ✅
   - Can login again with same credentials ✅

---

## 📊 Architecture Visualization

### User Registration/Login Flow
```
┌─────────────────────────────────────────────────┐
│                   USER LOGIN                     │
└─────────────┬───────────────────────────────────┘
              │
              ↓
         [React Form]
         username: demo23
         password: passworddemo321
              │
              ↓
      [Client-side Validation]
      • Username not empty? ✓
      • Password >= 6 chars? ✓
              │
              ↓
    [API Request: POST /api/auth/login]
    axios.post('/api/auth/login', {username, password})
              │
              ↓
    ┌─────────────────────────────────────┐
    │     BACKEND EXPRESS SERVER          │
    │  ┌───────────────────────────────┐ │
    │  │  Route: POST /api/auth/login │ │
    │  │  ↓                            │ │
    │  │  Controller: login()          │ │
    │  │  • Validate input             │ │
    │  │  • Find user in DB            │ │
    │  │  • Compare password (bcrypt)  │ │
    │  │  ↓                            │ │
    │  │  Password Valid?              │ │
    │  │  ✓ YES → Generate JWT        │ │
    │  │  ✗ NO → Return 401            │ │
    │  │  ↓                            │ │
    │  │  Return {token, user}        │ │
    │  └───────────────────────────────┘ │
    └─────────────┬───────────────────────┘
                  ↓
         [JWT Token Received]
    {
      "token": "eyJhbGciOiJIUzI1NiIsI...",
      "user": {"username": "demo23", ...}
    }
                  ↓
         [Store Token in localStorage]
    localStorage.setItem('authToken', token)
                  ↓
         [Redirect to Dashboard]
    navigate('/dashboard')
                  ↓
         [Dashboard Loaded]
         Fetch data with JWT token in header
                  ↓
      [Protected Route Access]
      Authorization: Bearer <jwt_token>
                  ↓
    ┌─────────────────────────────┐
    │  Middleware: authMiddleware │
    │  • Extract token            │
    │  • Verify signature         │
    │  • Check expiration         │
    │  ✓ Valid → Allow access    │
    │  ✗ Invalid → Return 401    │
    └─────────────────────────────┘
                  ↓
         [Return Dashboard Data]
    {
      "user": {...},
      "transactions": [...]
    }
                  ↓
         [Display on Dashboard]
    ✓ Account balance
    ✓ Transactions
    ✓ Feature cards
    ✓ Logout button
```

### Password Security Flow
```
┌──────────────────────┐
│  User Password       │
│  passworddemo321     │
└──────────┬───────────┘
           │
           ↓
    [Bcrypt 10 rounds]
    • Generate random salt
    • Hash(password + salt)
    • Create hash
           │
           ↓
    ┌──────────────────────┐
    │   Hashed Password    │
    │ $2a$10$SaltAndHashxx│
    │ xxxxxxxxxxxxxxxxxxx  │
    └──────────┬───────────┘
               │
               ↓
        [Store in DB]
    User.password = Hash
               │
               ↓
        [On Login]
    Bcrypt.compare(
      enteredPassword,
      storedHash
    )
               │
               ├─→ Match? → ✓ Valid
               └─→ No Match? → ✗ Invalid
```

### JWT Token Structure
```
┌────────────────────────────────────────────────┐
│  JWT Token = Header.Payload.Signature          │
└────────────────────────────────────────────────┘

┌────────────────────────────────────────────────┐
│  Header                                        │
├────────────────────────────────────────────────┤
│  {                                             │
│    "alg": "HS256",                            │
│    "typ": "JWT"                               │
│  }                                             │
└────────────────────────────────────────────────┘
                      │
                      ↓
          [Base64 Encode Header]
   eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9

┌────────────────────────────────────────────────┐
│  Payload (Claims)                              │
├────────────────────────────────────────────────┤
│  {                                             │
│    "userId": "507f1f77bcf86cd799439011",     │
│    "username": "demo23",                      │
│    "email": "demo@securetrust.com",          │
│    "iat": 1708095000,      (issued at)       │
│    "exp": 1708181400       (expires in 24h)  │
│  }                                             │
└────────────────────────────────────────────────┘
                      │
                      ↓
          [Base64 Encode Payload]
   eyJ1c2VySWQiOiI1MDdmMWY3N2JjZjg2Y2Q3OTk...

┌────────────────────────────────────────────────┐
│  Signature (Security)                          │
├────────────────────────────────────────────────┤
│  HMACSHA256(                                   │
│    Header.Payload,                            │
│    "your-secret-key"                         │
│  )                                             │
└────────────────────────────────────────────────┘
                      │
                      ↓
          [Generate Signature]
    SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c

┌────────────────────────────────────────────────┐
│  Complete JWT Token                            │
├────────────────────────────────────────────────┤
│  eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.       │
│  eyJ1c2VySWQiOiI1MDdmMWY3N2JjZjg2Y2Q3OTk...  │
│  SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c │
└────────────────────────────────────────────────┘
```

### Database Schema
```
┌─────────────────────────────────┐
│    MongoDB Users Collection     │
├─────────────────────────────────┤
│ _id: ObjectId("...")            │
│                                 │
│ username: "demo23"              │
│ • String, required              │
│ • Unique index                  │
│ • Used for login                │
│                                 │
│ password: "$2a$10$..."          │
│ • String, required              │
│ • BCRYPT HASHED (never plain!)  │
│ • Cannot be reversed            │
│                                 │
│ email: "demo@securetrust.com"   │
│ • String, required              │
│ • Unique index                  │
│ • Contact email                 │
│                                 │
│ accountBalance: 10000           │
│ • Number, default: 0            │
│ • User's account funds          │
│                                 │
│ createdAt: 2024-02-16T10:00Z    │
│ • Date, auto-set                │
│ • Account creation time         │
└─────────────────────────────────┘
```

---

## 📱 Page Structure

### Home Page Layout
```
┌─────────────────────────────────┐
│     NAVIGATION BAR              │
│  [Logo] [Home] [About] [Login]  │
└─────────────────────────────────┘
┌─────────────────────────────────┐
│      HERO SECTION (blue)        │
│  Welcome to SecureTrust Bank    │
│  [Get Started Now Button]       │
└─────────────────────────────────┘
┌─────────────────────────────────┐
│    SERVICES SECTION (4 cards)   │
│  💳 Digital Banking             │
│  🔒 Secure Transactions         │
│  💰 Savings Accounts            │
│  📊 Investment Services         │
└─────────────────────────────────┘
┌─────────────────────────────────┐
│      ABOUT SECTION              │
│  Company information            │
│  ✓ Secure  ✓ Fast  ✓ Reliable  │
└─────────────────────────────────┘
┌─────────────────────────────────┐
│      FOOTER                     │
│  Contact & Links                │
└─────────────────────────────────┘
```

### Login Page Layout
```
┌─────────────────────────────────┐
│     NAVIGATION BAR              │
└─────────────────────────────────┘
┌─────────────────────────────────┐
│   [LOGIN FORM BOX]              │
│                                 │
│   Login to SecureTrust Bank    │
│                                 │
│   [Username Input]              │
│   🔴 Error: Required            │
│                                 │
│   [Password Input]              │
│   🔴 Error: Too short           │
│                                 │
│   ☑ Remember Me                 │
│                                 │
│   [LOGIN BUTTON]                │
│                                 │
│   Demo Credentials:             │
│   Username: demo23              │
│   Password: passworddemo321     │
│                                 │
│   [Back to Home Link]           │
└─────────────────────────────────┘
┌─────────────────────────────────┐
│      FOOTER                     │
└─────────────────────────────────┘
```

### Dashboard Layout
```
┌─────────────────────────────────┐
│     NAVIGATION BAR              │
└─────────────────────────────────┘
┌──────────────────────────────┬──┐
│ Welcome, demo23! 👋           │  │
│ Here's your account overview  │  │
│                               │  │
│              [LOGOUT BUTTON]  │  │
└──────────────────────────────┴──┘
┌─────────────────────────────────┐
│  [BALANCE CARD]                 │
│  Account Balance                │
│  $10,000.00                     │
│  demo@securetrust.com          │
└─────────────────────────────────┘
┌─────────────────────────────────┐
│ [QUICK ACTIONS]                 │
│ [Transfer] [Pay Bills]          │
│ [Req $] [View Reports]          │
└─────────────────────────────────┘
┌─────────────────────────────────┐
│ RECENT TRANSACTIONS             │
│ ┌─────────────────────────────┐ │
│ │ Description │ Date │ Amount│ │
│ ├─────────────────────────────┤ │
│ │ 📤 Grocery  │ 2/14 │ -45.99│ │
│ │ 📥 Salary   │ 2/09 │+3000  │ │
│ │ 📤 Utility  │ 2/06 │ -120  │ │
│ │ 📤 Rest.    │ 2/01 │ -65.5 │ │
│ │ 📥 Transfer │ 1/27 │ +250  │ │
│ └─────────────────────────────┘ │
└─────────────────────────────────┘
┌─────────────────────────────────┐
│  [FEATURES]                     │
│  🔒 High Security               │
│  ⚡ Fast Transactions           │
│  📱 Mobile Banking              │
│  💬 24/7 Support                │
└─────────────────────────────────┘
┌─────────────────────────────────┐
│      FOOTER                     │
└─────────────────────────────────┘
```

---

## 🎯 Success Indicators

### ✅ Backend is Running Correctly When:
- Console shows: "MongoDB connected successfully"
- Console shows: "SecureTrust Bank Backend Running on http://localhost:5000"
- You can access http://localhost:5000 in browser
- Response shows: `{ "message": "SecureTrust Bank API", ... }`

### ✅ Frontend is Running Correctly When:
- Console shows: "Compiled successfully!"
- Browser opens http://localhost:3000 automatically
- Page loads without errors
- Logo and navigation visible

### ✅ Database is Ready When:
- DB initialization shows: "✓ Dummy user created successfully"
- Username: demo23 can login successfully
- Dashboard loads with balance $10,000

---

## 🆘 Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| Backend won't start | Make sure MongoDB is running: `mongod` |
| Port 5000 in use | Change PORT in `.env.local` |
| Frontend won't start | Delete `node_modules`, run `npm install` again |
| Login fails | Run `node initDB.js` to create demo user |
| CORS errors | Ensure backend is running on port 5000 |
| Cannot find module | Run `npm install` in the folder with missing module |
| Blank dashboard | Check browser console for errors (F12) |
| Token not persisting | Clear browser cookies/cache |

---

## 🎓 Next Steps

1. **Understand the code:**
   - Read comments in each file
   - Review AUTHENTICATION.md for security details
   - Check PROJECT_STRUCTURE.md for file organization

2. **Test the application:**
   - Follow tests in TESTING.md
   - Try all validation scenarios
   - Test on mobile (DevTools device emulation)

3. **Customize the application:**
   - Change company name "SecureTrust Bank"
   - Update colors (edit CSS files)
   - Add more features

4. **Deploy the application:**
   - Follow deployment guidelines in README.md
   - Use MongoDB Atlas for production database
   - Deploy backend to Heroku/Railway
   - Deploy frontend to Vercel/Netlify

---

## 📚 Learning Path

1. **Day 1: Setup & Testing**
   - Install and run the application
   - Test all features
   - Verify everything works

2. **Day 2: Understanding Backend**
   - Read server.js
   - Study User model
   - Review authController.js
   - Understand authMiddleware.js

3. **Day 3: Understanding Frontend**
   - Read App.js
   - Study pages (Home, Login, Dashboard)
   - Review components
   - Understand routing

4. **Day 4: Security Deep Dive**
   - Read AUTHENTICATION.md
   - Understand bcrypt hashing
   - Learn JWT tokens
   - Study password comparison

5. **Day 5: Customization**
   - Change styling/colors
   - Add new fields
   - Implement new features
   - Deploy to production

---

🎉 **Your SecureTrust Bank is ready to use! Happy coding!**
