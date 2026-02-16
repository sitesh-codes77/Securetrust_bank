# 🚀 Quick Start Guide - SecureTrust Bank

Follow these steps to get the full-stack banking application running in minutes!

## ⚡ Prerequisites

Before starting, make sure you have:
- **Node.js** installed (v14+) - [Download](https://nodejs.org/)
- **MongoDB** installed locally or [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) account
- A terminal/command prompt
- A code editor (VS Code recommended)

## 📦 Installation & Setup

### Step 1: Clone/Extract Project

Navigate to the project folder:
```bash
cd securetrust-bank
```

### Step 2: Backend Setup

```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Initialize database with dummy user
node initDB.js

# Start backend server
npm start
```

✅ Backend running at: `http://localhost:5000`

### Step 3: Frontend Setup (New Terminal)

```bash
# Navigate to frontend folder
cd frontend

# Install dependencies
npm install

# Start React development server
npm start
```

✅ Frontend running at: `http://localhost:3000`

## 🧪 Test the Application

### Test Credentials
```
Username: demo23
Password: passworddemo321
Account Balance: $10,000
```

### Testing Steps

1. **Home Page**
   - Navigate to `http://localhost:3000`
   - See the hero section and services overview
   - Click "Get Started Now" button

2. **Login Page**
   - You'll be directed to login page
   - Enter demo credentials (see above)
   - Form validation will catch empty fields
   - Password must be at least 6 characters

3. **Dashboard**
   - After successful login, see welcome message
   - View account balance ($10,000)
   - Check recent dummy transactions
   - Click action buttons (non-functional for demo)
   - Click "Logout" to end session

## 🗄️ Database

### Using Local MongoDB
```bash
# If you have MongoDB installed locally
mongod

# In another terminal, initialize the database
cd backend
node initDB.js
```

### Using MongoDB Atlas (Cloud)
1. Create free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a cluster and database user
3. Copy connection string
4. Update `backend/.env.local`:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/securetrust-bank
   ```
5. Run `node initDB.js`

## 📁 Project Structure

```
securetrust-bank/
├── backend/          # Express + MongoDB API
│   ├── models/       # Database schemas
│   ├── routes/       # API endpoints
│   ├── controllers/  # Business logic
│   ├── middleware/   # JWT authentication
│   └── server.js     # Main server file
│
└── frontend/         # React application
    ├── src/
    │   ├── pages/    # Home, Login, Dashboard pages
    │   ├── components/ # Navigation, Footer
    │   └── styles/   # CSS styling
    └── public/       # Static files
```

## 🔐 Security Features

- ✅ **Bcrypt**: Password hashing with 10 salt rounds
- ✅ **JWT**: Secure token-based authentication (24-hour expiration)
- ✅ **Protected Routes**: Only authenticated users access dashboard
- ✅ **Form Validation**: Client and server-side validation
- ✅ **Error Handling**: Secure error messages

## 🎨 Features Demo

### Home Page Features
- Responsive navigation bar
- Hero section with call-to-action
- 4 service cards (Digital Banking, Security, Savings, Investment)
- About section with company info
- Professional footer

### Login Page Features
- Username and password fields
- Remember me checkbox
- Form validation (empty field checks)
- Demo credentials hint
- Error message display
- Fully responsive design

### Dashboard Features
- Welcome greeting with username
- Account balance display
- Quick action buttons
- Transaction history (5 dummy transactions)
- Account feature cards
- Responsive layout

## 🌐 Responsive Design

The application is fully responsive and tested on:
- ✅ Desktop (1024px+)
- ✅ Tablet (768px - 1023px)
- ✅ Mobile (below 768px)

## 🐛 Troubleshooting

### Issue: Backend won't start
```
Error: Cannot find module 'mongoose'
```
**Solution:**
```bash
cd backend
npm install
```

### Issue: MongoDB connection error
```
MongooseError: Cannot connect to MongoDB
```
**Solution:**
1. Ensure MongoDB is running: `mongod`
2. Check MongoDB URI in `.env.local`
3. If using Atlas, verify connection string includes password

### Issue: Frontend shows "Cannot connect to API"
**Solution:**
1. Verify backend is running on port 5000
2. Check frontend package.json has: `"proxy": "http://localhost:5000"`
3. Restart frontend server

### Issue: Login always fails
**Solution:**
1. Run database initialization: `node initDB.js`
2. Verify credentials: `demo23` / `passworddemo321`
3. Check backend console for specific error

## 📱 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers

## 🎯 Next Steps (Optional Enhancements)

1. **Add User Registration** - Allow new user accounts
2. **Real Transactions** - Implement actual transaction processing
3. **Bill Payment** - Add bill payment functionality
4. **Money Transfer** - Implement peer-to-peer transfers
5. **2FA** - Add two-factor authentication
6. **Email Verification** - Verify user email on registration
7. **Password Reset** - Allow users to reset forgotten passwords
8. **Account Settings** - Profile customization
9. **Transaction Filters** - Search and filter transactions
10. **Export Reports** - Download transaction statements

## 📚 API Documentation

### Login Endpoint
```http
POST /api/auth/login
Content-Type: application/json

{
  "username": "demo23",
  "password": "passworddemo321"
}
```

**Response:**
```json
{
  "success": true,
  "token": "JWT_TOKEN_HERE",
  "user": {
    "username": "demo23",
    "email": "demo@securetrust.com"
  }
}
```

### Dashboard Endpoint
```http
GET /api/auth/dashboard
Authorization: Bearer JWT_TOKEN_HERE
```

**Response:**
```json
{
  "success": true,
  "user": {
    "username": "demo23",
    "accountBalance": 10000
  },
  "transactions": [...]
}
```

## 🚀 Deployment Checklist

- [ ] Update JWT_SECRET to a secure random string
- [ ] Use MongoDB Atlas for production database
- [ ] Set NODE_ENV to production
- [ ] Enable HTTPS
- [ ] Set CORS to production domain only
- [ ] Use environment variables for all secrets
- [ ] Test all features in production environment
- [ ] Set up error logging and monitoring
- [ ] Configure rate limiting
- [ ] Set up automated backups

## 💡 Tips

- Use Postman to test API endpoints
- Check browser console for frontend errors
- Check terminal console for backend errors
- Use `npm run dev` in backend for auto-restart on changes
- Use React Developer Tools browser extension for debugging

## 📞 Need Help?

1. Check the main [README.md](./README.md) for detailed documentation
2. Review code comments in key files
3. Check terminal output for specific error messages
4. Verify all prerequisites are installed

---

**✅ You're all set! Start exploring SecureTrust Bank** 🏦
