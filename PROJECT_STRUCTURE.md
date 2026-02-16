# PROJECT STRUCTURE - SecureTrust Bank MERN Stack

## Complete File Tree

```
securetrust-bank/
│
├── 📄 README.md                        ← Main documentation (START HERE!)
├── 📄 PROJECT_SUMMARY.md               ← Project overview
├── 📄 QUICK_START.md                   ← Quick setup guide
├── 📄 AUTHENTICATION.md                ← Security & auth explanation
├── 📄 TESTING.md                       ← Testing guide & checklist
├── 📄 .gitignore                       ← Git ignore rules
│
│
├── 📁 backend/                         ← Express.js + MongoDB backend
│   │
│   ├── 📄 server.js                    ← Express server & MongoDB setup
│   ├── 📄 initDB.js                    ← Create demo user in database
│   ├── 📄 package.json                 ← Backend dependencies
│   ├── 📄 .env.local                   ← Environment variables
│   ├── 📄 .env.example                 ← Template for .env
│   ├── 📄 .gitignore                   ← Backend git ignore
│   │
│   ├── 📁 models/
│   │   └── 📄 User.js                  ← MongoDB user schema
│   │       • Password hashing with bcrypt
│   │       • comparePassword method
│   │       • Email and username uniqueness
│   │
│   ├── 📁 controllers/
│   │   └── 📄 authController.js        ← Login & dashboard logic
│   │       • login() - Authenticate user
│   │       • getDashboard() - Get user data
│   │
│   ├── 📁 routes/
│   │   └── 📄 authRoutes.js            ← API endpoints
│   │       • POST /api/auth/login
│   │       • GET /api/auth/dashboard
│   │
│   └── 📁 middleware/
│       └── 📄 authMiddleware.js        ← JWT verification
│           • Verify token
│           • Attach user to request
│           • Return 401 if invalid
│
│
└── 📁 frontend/                        ← React.js frontend
    │
    ├── 📄 package.json                 ← Frontend dependencies
    ├── 📄 .gitignore                   ← Frontend git ignore
    │
    ├── 📁 public/
    │   └── 📄 index.html               ← HTML entry point
    │       • React root div
    │       • Meta tags
    │
    └── 📁 src/
        │
        ├── 📄 index.js                 ← React entry point
        ├── 📄 App.js                   ← Main app component
        │   • Routing setup
        │   • Authentication state
        │   • Protected routes
        │
        ├── 📁 pages/
        │   ├── 📄 HomePage.js          ← Landing page
        │   │   • Hero section
        │   │   • Services overview
        │   │   • About section
        │   │
        │   ├── 📄 LoginPage.js         ← Login page
        │   │   • Form validation
        │   │   • Error handling
        │   │   • API integration
        │   │
        │   └── 📄 DashboardPage.js     ← Protected dashboard
        │       • Account balance
        │       • Transaction history
        │       • Feature cards
        │       • Logout button
        │
        ├── 📁 components/
        │   ├── 📄 Navigation.js        ← Header component
        │   │   • Logo
        │   │   • Navigation menu
        │   │   • Responsive navbar
        │   │
        │   └── 📄 Footer.js            ← Footer component
        │       • Contact info
        │       • Quick links
        │       • Social media
        │
        └── 📁 styles/
            ├── 📄 index.css            ← Global styles
            │   • Reset & defaults
            │   • Font setup
            │
            ├── 📄 App.css              ← App container styles
            ├── 📄 Navigation.css       ← Header styles
            │   • Gradient background
            │   • Menu animations
            │   • Responsive design
            │
            ├── 📄 Footer.css           ← Footer styles
            │   • Dark background
            │   • Link styling
            │
            ├── 📄 HomePage.css         ← Home page styles
            │   • Hero section
            │   • Services grid
            │   • Animations
            │
            ├── 📄 LoginPage.css        ← Login form styles
            │   • Form styling
            │   • Input fields
            │   • Error messages
            │
            └── 📄 DashboardPage.css    ← Dashboard styles
                • Account card
                • Transaction table
                • Responsive layout
```

---

## File Descriptions

### Documentation Files
| File | Purpose |
|------|---------|
| README.md | Complete project documentation with setup & API info |
| PROJECT_SUMMARY.md | Quick overview of what's included |
| QUICK_START.md | Step-by-step setup for absolute beginners |
| AUTHENTICATION.md | Deep dive into JWT & bcrypt implementation |
| TESTING.md | 50+ test cases and testing guide |

### Backend Structure

#### Server Setup
```
server.js
├── Express app initialization
├── CORS middleware
├── Body parser middleware
├── MongoDB connection
├── Route mounting
└── Error handling
```

#### Models (Database)
```
User.js
├── Schema definition
├── Password hashing pre-save hook
├── comparePassword method
└── Indexes for performance
```

#### Controllers (Business Logic)
```
authController.js
├── login(req, res)
│   ├── Validate input
│   ├── Find user
│   ├── Compare passwords
│   ├── Generate JWT
│   └── Return token
│
└── getDashboard(req, res)
    ├── Find user (already authenticated)
    ├── Get user data
    ├── Prepare transactions
    └── Return dashboard data
```

#### Routes (API Endpoints)
```
authRoutes.js
├── POST /api/auth/login
│   └── Public endpoint
│
└── GET /api/auth/dashboard
    └── Protected with authMiddleware
```

#### Middleware (Authentication)
```
authMiddleware.js
├── Extract token from header
├── Verify signature
├── Check expiration
├── Attach user to request
└── Return 401 if invalid
```

### Frontend Structure

#### Pages (Full-page components)
```
HomePage.js
├── Navigation
├── Hero section
├── Services section
├── About section
└── Footer

LoginPage.js
├── Navigation
├── Login form (with validation)
├── Error display
├── Demo info box
└── Footer

DashboardPage.js
├── Navigation
├── Welcome header
├── Balance card
├── Quick actions
├── Transactions list
├── Feature cards
├── Logout button
└── Footer
```

#### Components (Reusable)
```
Navigation.js
├── Logo/brand
├── Menu items
├── Authentication-based rendering
└── Responsive hamburger (can add)

Footer.js
├── Company info
├── Contact details
├── Quick links
└── Social media
```

#### Styles (CSS)
```
Global Styles
├── Reset defaults
├── Typography
├── Color variables
└── Common utilities

Component Styles
├── Responsive breakpoints
├── Animations
├── Gradients
└── Interactive states
```

### Configuration Files

#### Environment Setup
```
.env.local          ← Development environment (don't commit!)
.env.example        ← Template for .env files
package.json        ← Dependencies & scripts
.gitignore          ← Files to exclude from git
```

---

## Key Relationships

### API Flow
```
Frontend (React)
    ↓ axios.post('/api/auth/login')
Backend (Express)
    ↓ Route handler
Controller
    ↓ Business logic
Model (Mongoose)
    ↓ Query/Validation
Database (MongoDB)
    ↓ Returns data
Controller
    ↓ Formats response
Backend (Express)
    ↓ Sends JSON
Frontend (React)
    ↓ Updates state
UI Updated
```

### Authentication Flow
```
Login Form
    ↓ Submit
Form Validation
    ↓ Valid?
Send API Request
    ↓ Response
Token Received
    ↓ Store
localStorage
    ↓ Redirect
Dashboard
    ↓ Send token
Protected API
    ↓ Verify
Middleware
    ↓ Valid?
Return Data
```

### Component Hierarchy
```
App
├── Navigation
├── Routes
│   ├── HomePage
│   ├── LoginPage
│   └── DashboardPage
└── Footer
```

---

## How to Navigate the Code

### 1. Understanding Authentication
1. Read: AUTHENTICATION.md
2. Review: backend/models/User.js
3. Check: backend/controllers/authController.js
4. Study: backend/middleware/authMiddleware.js

### 2. Understanding Frontend
1. Start: frontend/src/App.js
2. Home: frontend/src/pages/HomePage.js
3. Login: frontend/src/pages/LoginPage.js
4. Dashboard: frontend/src/pages/DashboardPage.js

### 3. Understanding API
1. Routes: backend/routes/authRoutes.js
2. Logic: backend/controllers/authController.js
3. Database: backend/models/User.js

### 4. Understanding Styling
1. Global: frontend/src/styles/index.css
2. Layout: frontend/src/styles/HomePage.css
3. Forms: frontend/src/styles/LoginPage.css
4. Tables: frontend/src/styles/DashboardPage.css

---

## File Dependencies

```
server.js
├── Depends on: routes/authRoutes.js
├── Depends on: mongoose
└── Uses: PORT, JWT_SECRET from .env

authRoutes.js
├── Depends on: controllers/authController.js
├── Depends on: middleware/authMiddleware.js
└── Uses: express.Router()

authController.js
├── Depends on: models/User.js
├── Depends on: jsonwebtoken
└── Uses: bcryptjs (indirectly via User)

User.js
├── Depends on: mongoose
├── Depends on: bcryptjs
└── Exports: User model

authMiddleware.js
├── Depends on: jsonwebtoken
└── Uses: process.env.JWT_SECRET

App.js
├── Depends on: pages (HomePage, LoginPage, DashboardPage)
├── Depends on: react-router-dom
└── Uses: localStorage for tokens

LoginPage.js
├── Depends on: axios
├── Depends on: react-router-dom
└── Calls: POST /api/auth/login

DashboardPage.js
├── Depends on: axios
├── Depends on: react-router-dom
└── Calls: GET /api/auth/dashboard
```

---

## Code Organization Principles

✅ **Separation of Concerns**
- Models handle data & validation
- Controllers handle business logic
- Routes handle HTTP requests
- Middleware handles authentication

✅ **DRY (Don't Repeat Yourself)**
- Reusable components (Navigation, Footer)
- Shared styles
- Common utilities

✅ **Single Responsibility**
- Each file has one main purpose
- Controllers focus on business logic
- Models focus on data
- Components focus on UI

✅ **Clear Structure**
- Logical folder organization
- Meaningful file names
- Consistent naming conventions

---

## Quick Reference

### To find X, look in Y:
- Authentication logic → backend/controllers/authController.js
- User database schema → backend/models/User.js
- API routes → backend/routes/authRoutes.js
- Login page → frontend/src/pages/LoginPage.js
- Dashboard → frontend/src/pages/DashboardPage.js
- Styling → frontend/src/styles/*.css
- Security details → AUTHENTICATION.md

### To run X:
- Start backend → `npm start` in backend folder
- Start frontend → `npm start` in frontend folder
- Initialize DB → `node initDB.js` in backend folder
- Install deps → `npm install` in each folder

---

☀️ **Understanding this structure helps you navigate, modify, and extend the project!**
