# 🏦 SecureTrust Bank - MERN Stack Banking Website

A professional, responsive banking website built with MongoDB, Express, React, and Node.js featuring secure JWT authentication and bcrypt password hashing.

## 📋 Project Overview

SecureTrust Bank is a full-stack web application that demonstrates modern banking website design with secure user authentication. The application includes:

- **Professional UI** with blue and white banking theme
- **Responsive Design** for mobile and desktop devices  
- **Secure Login** with JWT tokens and bcrypt password hashing
- **Protected Dashboard** showing account balance and transaction history
- **Form Validation** with error handling

## 🎯 Key Features

### Frontend (React)
- ✅ Home page with hero section and services overview
- ✅ Login page with form validation
- ✅ Protected dashboard with account information
- ✅ Dummy transaction history display
- ✅ Responsive design (mobile-first)
- ✅ Navigation and footer components
- ✅ Logout functionality with token clearing

### Backend (Node.js + Express)
- ✅ RESTful API with authentication endpoints
- ✅ JWT token-based authentication
- ✅ Bcrypt password hashing and comparison
- ✅ Protected routes with middleware
- ✅ MongoDB database integration
- ✅ Clear comments explaining authentication flow

## 📁 Project Structure

```
securetrust-bank/
├── backend/
│   ├── models/
│   │   └── User.js               # MongoDB user schema with password hashing
│   ├── routes/
│   │   └── authRoutes.js         # Authentication API routes
│   ├── controllers/
│   │   └── authController.js     # Login and dashboard logic
│   ├── middleware/
│   │   └── authMiddleware.js     # JWT verification middleware
│   ├── package.json              # Backend dependencies
│   ├── server.js                 # Express server setup
│   ├── initDB.js                 # Database initialization script
│   ├── .env.local                # Environment variables
│   └── .env.example              # Example environment file
│
└── frontend/
    ├── public/
    │   └── index.html            # HTML entry point
    ├── src/
    │   ├── pages/
    │   │   ├── HomePage.js       # Landing page
    │   │   ├── LoginPage.js      # Login with validation
    │   │   └── DashboardPage.js  # Protected dashboard
    │   ├── components/
    │   │   ├── Navigation.js     # Header navigation
    │   │   └── Footer.js         # Footer component
    │   ├── styles/
    │   │   ├── index.css         # Global styles
    │   │   ├── App.css           # App styles
    │   │   ├── Navigation.css    # Header styles
    │   │   ├── Footer.css        # Footer styles
    │   │   ├── HomePage.css      # Home page styles
    │   │   ├── LoginPage.css     # Login page styles
    │   │   └── DashboardPage.css # Dashboard styles
    │   ├── App.js               # Main app component with routing
    │   ├── index.js             # React entry point
    │   └── package.json         # Frontend dependencies
    └── README.md                # This file
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14+)
- npm or yarn
- MongoDB (local or MongoDB Atlas)

### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   - Copy `.env.example` to `.env.local`
   - Update MongoDB URI if needed:
     ```
     MONGODB_URI=mongodb://localhost:27017/securetrust-bank
     ```

4. **Initialize database with dummy user**
   ```bash
   node initDB.js
   ```
   This creates the test user with credentials:
   - Username: `demo23`
   - Password: `passworddemo321`

5. **Start the backend server**
   ```bash
   npm start
   # or for development with auto-reload
   npm run dev
   ```
   Server runs on http://localhost:5000

### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the React development server**
   ```bash
   npm start
   ```
   Application opens at http://localhost:3000

## 🔐 Authentication Flow

### Password Security
1. User registers with a password
2. Backend uses **bcrypt** with 10 salt rounds to hash password
3. Hashed password stored in MongoDB
4. During login, entered password compared with hashed version

### JWT Authentication
1. User submits login credentials
2. Backend validates and generates **JWT token** (expires in 24 hours)
3. Token stored in browser's localStorage
4. Token sent with `Authorization: Bearer <token>` header for protected routes
5. Backend middleware verifies token validity
6. Logout clears token from localStorage

### Protected Routes
- `/api/auth/dashboard` requires valid JWT token
- Middleware checks token in request header
- Returns 401 Unauthorized if token is missing or invalid

## 📱 Pages & Features

### Home Page
- Navigation bar with links to all sections
- Hero section with banking tagline and CTA button
- Services section with 4 featured services
- About section with company information
- Responsive footer with contact details

### Login Page
- Username and password input fields
- Remember Me checkbox
- Form validation (empty field checks, password min length)
- Error messages displayed for failed login
- Demo credentials hint displayed
- Responsive design for all screen sizes

### Dashboard (Protected)
- Welcome message with username
- Account balance card with bank-style gradient
- Quick action buttons (Transfer, Pay Bills, etc.)
- Recent transactions list with:
  - Transaction description
  - Date of transaction
  - Amount (credit/debit)
  - Visual indicators for transaction type
- Account features cards
- Logout button that clears session

## 🧪 Test Credentials

```
Username: demo23
Password: passworddemo321
```

Use these credentials to test the login functionality.

## 🎨 Design Features

### Color Scheme
- **Primary Blue**: `#0066cc` - Banking trust and security
- **Dark Blue**: `#0052a3` - Accents and hover states
- **Light Blue**: `#e3f2fd` - Backgrounds
- **White**: `#ffffff` - Primary background
- **Gray**: `#666` - Secondary text

### Responsive Breakpoints
- **Desktop**: 1024px and above
- **Tablet**: 768px - 1023px
- **Mobile**: Below 768px

### Key CSS Features
- Flexbox and CSS Grid layouts
- Smooth transitions and animations
- Box shadows for depth
- Gradient backgrounds
- Mobile-first responsive design

## 📡 API Endpoints

### POST /api/auth/login
Login endpoint

**Request:**
```json
{
  "username": "demo23",
  "password": "passworddemo321"
}
```

**Response (Success):**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "userId": "user_id",
    "username": "demo23",
    "email": "demo@securetrust.com"
  }
}
```

### GET /api/auth/dashboard
Get dashboard data (Protected)

**Headers:**
```
Authorization: Bearer <token>
```

**Response (Success):**
```json
{
  "success": true,
  "user": {
    "id": "user_id",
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

## 🔒 Security Features

1. **Password Hashing**: bcrypt with 10 salt rounds
2. **JWT Tokens**: 24-hour expiration for security
3. **Protected Routes**: Middleware verifies authentication
4. **Form Validation**: Client and server-side validation
5. **Error Handling**: Generic error messages for login failures
6. **CORS**: Configured for secure cross-origin requests

## 🎓 Learning Points

This project demonstrates:
- MERN stack integration
- JWT authentication implementation
- Password hashing with bcrypt
- Protected API routes with middleware
- Responsive web design
- Form validation and error handling
- State management with React hooks
- Axios HTTP client usage
- MongoDB schema design
- Express.js routing and middleware

## 🚀 Deployment Tips

### Backend Deployment (Heroku example)
1. Add Procfile: `web: node server.js`
2. Update environment variables with production values
3. Use MongoDB Atlas for cloud database
4. Deploy to Heroku

### Frontend Deployment (Vercel example)
1. Build production bundle: `npm run build`
2. Set API base URL for production environment
3. Deploy using Vercel CLI or GitHub integration

## 📝 Environment Variables

### Backend (.env.local)
```
MONGODB_URI=mongodb://localhost:27017/securetrust-bank
PORT=5000
JWT_SECRET=your-secure-random-key
NODE_ENV=development
```

### Frontend
Uses `proxy` in package.json to route API calls to backend

## 🐛 Troubleshooting

### Backend won't connect to MongoDB
- Ensure MongoDB is running locally: `mongod`
- Check MongoDB URI in .env.local
- Try MongoDB Atlas connection string

### Login fails with "Invalid username or password"
- Verify credentials are correct (demo23 / passworddemo321)
- Check if database was initialized: `node initDB.js`
- Check backend console for errors

### Frontend can't reach backend
- Verify backend is running on port 5000
- Check proxy setting in frontend package.json
- CORS should be enabled on backend

### JWT token expired
- User needs to login again to get new token
- Token has 24-hour expiration

## 📚 Additional Resources

- [MERN Stack Tutorial](https://www.mongodb.com/languages/mern-stack)
- [JWT Documentation](https://jwt.io/)
- [Bcrypt.js Documentation](https://github.com/dcodeIO/bcrypt.js)
- [React Router Documentation](https://reactrouter.com/)
- [Express.js Guide](https://expressjs.com/)

## 📄 License

This project is open source and available for educational purposes.

## 👨‍💻 Author

Created as a demonstration of secure MERN stack banking website implementation.

---

**🎉 Happy Banking! Secure your financial transactions with SecureTrust Bank.**
