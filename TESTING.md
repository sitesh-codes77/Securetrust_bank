# 🧪 Testing Guide - SecureTrust Bank

Complete testing guide to verify all features of the MERN stack banking application.

## Prerequisites

- Backend running on `http://localhost:5000`
- Frontend running on `http://localhost:3000`
- MongoDB running and initialized with dummy user

## Test Credentials

```
Username: demo23
Password: passworddemo321
```

---

## 🏠 Home Page Tests

### Test 1.1: Page Load
**Steps:**
1. Open `http://localhost:3000`
2. Verify page loads without errors

**Expected Results:**
- ✅ Hero section displays
- ✅ Navigation bar visible at top
- ✅ Services section with 4 cards
- ✅ About section
- ✅ Footer visible at bottom
- ✅ "Get Started Now" button visible

### Test 1.2: Navigation Links
**Steps:**
1. Click "Home" link in navbar
2. Click "About" link (scroll effect)
3. Click "Services" link (scroll effect)
4. Click "Login" link in navbar

**Expected Results:**
- ✅ Home link redirects to home page
- ✅ About link scrolls to about section
- ✅ Services link scrolls to services section
- ✅ Login link redirects to login page

### Test 1.3: Responsive Design
**Steps:**
1. Open DevTools (F12)
2. Toggle device toolbar
3. Test mobile view (375px)
4. Test tablet view (768px)
5. Test desktop view (1024px)

**Expected Results:**
- ✅ Layout adapts to screen size
- ✅ Navigation is readable
- ✅ Text is properly sized
- ✅ Buttons are clickable
- ✅ No horizontal scrolling on mobile

### Test 1.4: CTA Button
**Steps:**
1. Click "Get Started Now" button
2. Verify navigation to login page

**Expected Results:**
- ✅ Redirects to login page
- ✅ URL changes to `/login`

---

## 🔐 Login Page Tests

### Test 2.1: Page Load
**Steps:**
1. Navigate to `http://localhost:3000/login`
2. Verify page displays

**Expected Results:**
- ✅ Login form visible
- ✅ Username field present
- ✅ Password field present
- ✅ Remember Me checkbox present
- ✅ Login button present
- ✅ Demo credentials hint displayed
- ✅ Footer visible

### Test 2.2: Form Validation - Empty Username
**Steps:**
1. Leave username field empty
2. Enter password: `passworddemo321`
3. Click Login button

**Expected Results:**
- ✅ Error message: "Username is required"
- ✅ Username field highlighted in red
- ✅ Not submitted to server
- ✅ Form remains on login page

### Test 2.3: Form Validation - Empty Password
**Steps:**
1. Enter username: `demo23`
2. Leave password field empty
3. Click Login button

**Expected Results:**
- ✅ Error message: "Password is required"
- ✅ Password field highlighted in red
- ✅ Not submitted to server
- ✅ Form remains on login page

### Test 2.4: Form Validation - Short Password
**Steps:**
1. Enter username: `demo23`
2. Enter password: `short`
3. Click Login button

**Expected Results:**
- ✅ Error message: "Password must be at least 6 characters"
- ✅ Password field highlighted
- ✅ Form remains on login page

### Test 2.5: Invalid Credentials
**Steps:**
1. Enter username: `demo23`
2. Enter password: `wrongpassword`
3. Click Login button

**Expected Results:**
- ✅ Server processes request
- ✅ Error message: "Invalid username or password"
- ✅ Global error box appears
- ✅ Form remains visible
- ✅ Fields can be edited again

### Test 2.6: Invalid Username
**Steps:**
1. Enter username: `nonexistent`
2. Enter password: `passworddemo321`
3. Click Login button

**Expected Results:**
- ✅ Error message: "Invalid username or password"
- ✅ (Generic message - doesn't reveal if user exists)

### Test 2.7: Successful Login
**Steps:**
1. Enter username: `demo23`
2. Enter password: `passworddemo321`
3. Click Login button

**Expected Results:**
- ✅ Button shows "Logging in..." state
- ✅ Page redirects to dashboard
- ✅ URL changes to `/dashboard`
- ✅ JWT token stored in localStorage
- ✅ Welcome message displays

### Test 2.8: Remember Me Checkbox
**Steps:**
1. Check "Remember Me" box
2. Login with valid credentials
3. Logout

**Expected Results:**
- ✅ Checkbox can be toggled
- ✅ Login succeeds (checkbox is for future reference)

### Test 2.9: Form Error Clearing
**Steps:**
1. Leave username empty, click Login
2. Error appears
3. Type in username field

**Expected Results:**
- ✅ Error message clears immediately
- ✅ Input field loses red highlight

### Test 2.10: Responsive Login Form
**Steps:**
1. Open login page on mobile (375px)
2. Open login page on tablet (768px)
3. Open login page on desktop (1024px)

**Expected Results:**
- ✅ Form adapts to screen size
- ✅ Input fields are properly sized
- ✅ Login button is clickable
- ✅ Demo info box displays properly

---

## 📊 Dashboard Page Tests

### Test 3.1: Dashboard Load
**Steps:**
1. Login with valid credentials
2. Verify dashboard displays

**Expected Results:**
- ✅ Welcome message: "Welcome, demo23! 👋"
- ✅ Account balance card visible: "$10,000.00"
- ✅ Quick action buttons visible (Transfer, Pay Bills, etc.)
- ✅ Transactions list visible
- ✅ Feature cards displayed
- ✅ Logout button visible

### Test 3.2: Account Balance Display
**Steps:**
1. Access dashboard
2. Check balance card

**Expected Results:**
- ✅ Balance displays as $10,000.00
- ✅ Account info shows email: demo@securetrust.com
- ✅ Blue gradient background visible
- ✅ White text for contrast

### Test 3.3: Transactions Display
**Steps:**
1. Access dashboard
2. Scroll to transactions section
3. Verify each transaction shows

**Expected Results:**
- ✅ 5 dummy transactions displayed
- ✅ Each transaction shows: description, date, amount
- ✅ Credit transactions show + sign (green)
- ✅ Debit transactions show - sign (red)
- ✅ Emoji indicators (📥 for credit, 📤 for debit)
- ✅ Dates formatted properly
- ✅ Amounts formatted with 2 decimals

### Test 3.4: Transaction Details
**Steps:**
1. Check first transaction:
   - Description: "Grocery Shopping"
   - Amount: -$45.99
   - Type: Debit (red)

**Expected Results:**
- ✅ All transaction details correct
- ✅ Amounts properly formatted
- ✅ Types correctly colored

### Test 3.5: Quick Action Buttons
**Steps:**
1. Access dashboard
2. Hover over action buttons
3. Click action buttons

**Expected Results:**
- ✅ Buttons hilight on hover
- ✅ Buttons are clickable (non-functional OK for demo)
- ✅ 4 buttons visible: Transfer, Pay Bills, Request Money, View Reports

### Test 3.6: Features Section
**Steps:**
1. Scroll to features section
2. Verify all 4 feature cards

**Expected Results:**
- ✅ 4 features displayed:
  - 🔒 High Security
  - ⚡ Fast Transactions
  - 📱 Mobile Banking
  - 💬 24/7 Support
- ✅ Each has icon and description
- ✅ Cards lift on hover

### Test 3.7: Logout Functionality
**Steps:**
1. Click Logout button
2. Verify redirect

**Expected Results:**
- ✅ JWT token cleared from localStorage
- ✅ User info cleared from localStorage
- ✅ Redirect to login page
- ✅ URL changes to `/login`
- ✅ Can login again with same credentials

### Test 3.8: Protected Route Access
**Steps:**
1. Logout to clear token
2. Try accessing `/dashboard` directly
3. URL bar: enter `http://localhost:3000/dashboard`

**Expected Results:**
- ✅ Automatically redirects to login page
- ✅ Cannot access dashboard without token

### Test 3.9: Dashboard Responsive Design
**Steps:**
1. Open dashboard on mobile (375px)
2. Open dashboard on tablet (768px)
3. Open dashboard on desktop (1024px)

**Expected Results:**
- ✅ Mobile: Single column layout
- ✅ Tablet: Two column layout
- ✅ Desktop: Three column layout
- ✅ Balance card spans full width
- ✅ Transaction table responsive
- ✅ No horizontal scrolling

### Test 3.10: Session Persistence
**Steps:**
1. Login to dashboard
2. Refresh the page (F5)
3. Verify dashboard still shows

**Expected Results:**
- ✅ Dashboard loads without re-logging in
- ✅ User info preserved
- ✅ Token persists in localStorage

---

## 🔌 Backend API Tests

### Test 4.1: Login Endpoint
**Using Postman or curl:**

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "demo23",
    "password": "passworddemo321"
  }'
```

**Expected Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "userId": "...",
    "username": "demo23",
    "email": "demo@securetrust.com"
  }
}
```

### Test 4.2: Login with Invalid Password
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "demo23",
    "password": "wrongpassword"
  }'
```

**Expected Response (401):**
```json
{
  "success": false,
  "message": "Invalid username or password"
}
```

### Test 4.3: Dashboard Endpoint with Token
```bash
curl -X GET http://localhost:5000/api/auth/dashboard \
  -H "Authorization: Bearer <YOUR_TOKEN_HERE>"
```

**Expected Response (200):**
```json
{
  "success": true,
  "user": {
    "id": "...",
    "username": "demo23",
    "email": "demo@securetrust.com",
    "accountBalance": 10000
  },
  "transactions": [...]
}
```

### Test 4.4: Dashboard without Token
```bash
curl -X GET http://localhost:5000/api/auth/dashboard
```

**Expected Response (401):**
```json
{
  "success": false,
  "message": "No authentication token provided"
}
```

### Test 4.5: Dashboard with Invalid Token
```bash
curl -X GET http://localhost:5000/api/auth/dashboard \
  -H "Authorization: Bearer invalid_token_here"
```

**Expected Response (401):**
```json
{
  "success": false,
  "message": "Invalid or expired token"
}
```

---

## 🐛 Error Handling Tests

### Test 5.1: Network Error Handling
**Steps:**
1. Stop backend server
2. Try to login on frontend
3. Observe error handling

**Expected Results:**
- ✅ Connection error caught
- ✅ Error message displayed to user
- ✅ Form remains available for retry

### Test 5.2: Database Error Handling
**Steps:**
1. Disconnect MongoDB
2. Try to login
3. Observe error response

**Expected Results:**
- ✅ Server returns error response
- ✅ Frontend displays appropriate message
- ✅ Application doesn't crash

### Test 5.3: Invalid Input Handling
**Steps:**
1. Try SQL injection in username field
2. Try script tags in password field

**Expected Results:**
- ✅ No SQL injection possible (uses mongoDB driver)
- ✅ Input validated and sanitized
- ✅ Fails authentication properly

---

## 🔒 Security Tests

### Test 6.1: Password Not Logged
**Steps:**
1. Open browser DevTools Network tab
2. Login
3. Check request/response

**Expected Results:**
- ✅ Password appears in request body (expected)
- ✅ Password NOT in response
- ✅ Only token returned

### Test 6.2: Token in localStorage
**Steps:**
1. Login to dashboard
2. Open DevTools → Application → localStorage
3. Search for "authToken"

**Expected Results:**
- ✅ authToken present in localStorage
- ✅ Value is JWT token (starts with eyJ...)
- ✅ Token contains user information
- ✅ Token includes expiration time

### Test 6.3: Token Expiration
**Steps:**
1. Extract JWT token from localStorage
2. Use online JWT decoder to view expiration
3. Wait until token expires (or edit expiration to test)

**Expected Results:**
- ✅ Token has 24-hour expiration
- ✅ User must re-login when expired
- ✅ Cannot use expired token for auth

---

## 📱 Responsive Design Tests

### Test 7.1: Mobile (375px)
**Steps:**
1. Open DevTools
2. Set width to 375px
3. Test all pages

**Expected Results:**
- ✅ Single column layout
- ✅ Text readable (no zooming needed)
- ✅ Buttons clickable
- ✅ Forms work properly

### Test 7.2: Tablet (768px)
**Steps:**
1. Set DevTools width to 768px
2. Test all pages

**Expected Results:**
- ✅ Two column layouts where appropriate
- ✅ Navigation still visible
- ✅ Content properly aligned

### Test 7.3: Desktop (1024px+)
**Steps:**
1. Set DevTools width to 1024px+
2. Test all pages

**Expected Results:**
- ✅ Full desktop layout
- ✅ All features visible
- ✅ Optimal spacing and alignment

---

## ✅ Complete Test Checklist

**Home Page:**
- [ ] Page loads correctly
- [ ] Navigation links work
- [ ] Services cards display
- [ ] About section reads well
- [ ] Footer shows all info
- [ ] "Get Started Now" directs to login
- [ ] Responsive on all devices

**Login Page:**
- [ ] Form loads
- [ ] Empty username validation works
- [ ] Empty password validation works
- [ ] Short password validation works
- [ ] Invalid credentials show error
- [ ] Valid login succeeds
- [ ] Token stored
- [ ] Redirects to dashboard
- [ ] Remember Me checkbox works
- [ ] Responsive design works

**Dashboard Page:**
- [ ] Welcome message shows
- [ ] Balance displays correctly
- [ ] All transactions visible
- [ ] Transaction amounts correct
- [ ] Quick action buttons present
- [ ] Feature cards display
- [ ] Logout button works
- [ ] Session persists on refresh
- [ ] Cannot access without token
- [ ] Responsive design works

**Backend API:**
- [ ] Login endpoint accepts requests
- [ ] Returns token on success
- [ ] Rejects invalid credentials
- [ ] Returns generic error message
- [ ] Dashboard endpoint requires token
- [ ] Returns user data on success
- [ ] Returns 401 without token

**Security:**
- [ ] Passwords not exposed in responses
- [ ] Token stored in localStorage
- [ ] Token sent with each request
- [ ] Invalid token rejected
- [ ] CORS working correctly

---

## 🎉 Success Criteria

Your MERN banking application is working correctly when:

✅ All home page features display properly  
✅ Login form validates input correctly  
✅ Valid credentials grant access to dashboard  
✅ Dashboard shows account info and transactions  
✅ Logout clears session and redirects to login  
✅ Protected routes cannot be accessed without token  
✅ Application is responsive on all devices  
✅ All error messages are clear and helpful  
✅ No console errors in DevTools  
✅ API returns correct status codes  

---

## 📝 Test Report Template

```
Date: __________
Tester: __________
Version: 1.0.0

PASSED TESTS:
- [ ] Test 1.1 - Page Load
- [ ] Test 1.2 - Navigation Links
... (list all passing tests)

FAILED TESTS:
- [ ] Test X.X - Description

NOTES:
__________________________
__________________________

RECOMMENDATION:
[] Ready for Production
[] Needs Bug Fixes
[] Needs Enhancement
```

---

**All tests passing? 🎉 Your SecureTrust Bank is ready!**
