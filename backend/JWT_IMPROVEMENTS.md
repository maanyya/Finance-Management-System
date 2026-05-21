// JWT Improvements Guide
// File: backend/JWT_IMPROVEMENTS.md

# JWT (JSON Web Token) Improvements Guide

## What is JWT?

JWT is like a digital ID card for your user:

- User logs in → Backend gives them a JWT token
- Token contains user's ID
- User sends token with every request to prove who they are
- Backend checks if token is valid and not expired

---

## 1️⃣ BETTER ERROR HANDLING

### The Problem

Before, when JWT had issues, we just said "Invalid token" for everything:

```javascript
// OLD - Not helpful
return res.status(401).json({ message: "Invalid token" });
```

### The Solution

Now we have specific error messages for different issues:

```javascript
// NEW - Helpful error messages
if (error.name === "TokenExpiredError") {
  message = "Your session has expired. Please login again.";
}

if (error.name === "JsonWebTokenError") {
  message = "Invalid token format. Please login again.";
}

if (error.name === "NotBeforeError") {
  message = "Token not yet valid";
}
```

### Error Types in JWT

| Error                 | Meaning                    | Solution                  |
| --------------------- | -------------------------- | ------------------------- |
| **TokenExpiredError** | Token time is up (expired) | User needs to login again |
| **JsonWebTokenError** | Token is corrupted/invalid | Might be hacking attempt  |
| **NotBeforeError**    | Token not ready yet (rare) | System time issue         |
| **NO_TOKEN**          | User didn't send token     | Must login first          |

### How Frontend Handles Different Errors

```javascript
// In frontend, api.js or component
try {
  await API.get("/api/transactions");
} catch (error) {
  if (error.response?.data?.code === "TOKEN_EXPIRED") {
    // Show: "Your session expired. Please login"
    navigate("/login");
  } else if (error.response?.data?.code === "NO_TOKEN") {
    // Show: "Please login first"
    navigate("/login");
  } else if (error.response?.data?.code === "INVALID_TOKEN") {
    // Show: "Session invalid. Please login again"
    navigate("/login");
  } else {
    // Show: "Something went wrong"
  }
}
```

### File Updated

**`backend/middleware/authMiddleware.js`**

```javascript
// OLD code
catch (error) {
  return res.status(401).json({ message: 'Invalid token' });
}

// NEW code
catch (error) {
  if (error.name === 'TokenExpiredError') {
    return res.status(401).json({
      message: 'Your session has expired. Please login again.',
      code: 'TOKEN_EXPIRED'
    });
  }
  // ... more specific errors
}
```

---

## 2️⃣ TOKEN REFRESH MECHANISM

### The Problem

Before: When token expires, user must login again (annoying)

Now: User can get new token without logging in again!

### How Token Refresh Works

```
1. User logged in, has token (valid for 1 day)
2. After 23 hours, token is about to expire
3. Frontend detects this and calls /api/auth/refresh-token
4. Backend checks if user still exists
5. Backend creates NEW token (valid for another 1 day)
6. Frontend gets new token, saves it
7. User stays logged in! No need to login again
```

### Benefits

- ✅ Better user experience (no forced logout)
- ✅ More secure (short token lifespan)
- ✅ Still maintain authentication

### New Endpoint

```javascript
// POST /api/auth/refresh-token (PROTECTED)
// Must send valid token to get new token

// Request
POST /api/auth/refresh-token
Header: Authorization: Bearer {current_token}

// Response (if successful)
{
  message: 'Token refreshed successfully',
  token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...' // NEW token
}

// Response (if expired)
{
  message: 'Your session has expired. Please login again.',
  code: 'TOKEN_EXPIRED'
}
```

### How to Use in Frontend

```javascript
// In api.js or a utility function

export const refreshToken = async () => {
  try {
    const response = await API.post("/auth/refresh-token");

    if (response.data.token) {
      // Save new token
      localStorage.setItem("token", response.data.token);
      console.log("✅ Token refreshed successfully");
      return true;
    }
  } catch (error) {
    console.log("❌ Token refresh failed");
    return false;
  }
};

// In a React component or middleware
// Check if token is expiring and refresh
const handleTokenRefresh = async () => {
  const token = localStorage.getItem("token");
  const isExpiringSoon = checkIfTokenExpiringSoon(token);

  if (isExpiringSoon) {
    const refreshed = await refreshToken();
    if (!refreshed) {
      // Redirect to login
      navigate("/login");
    }
  }
};
```

### File Added

**`backend/utils/tokenUtils.js`**

- Centralized token generation
- Reusable token functions
- Easy to maintain

```javascript
export const generateToken = (userId, expiresIn = "1d") => {
  return jwt.sign({ id: userId }, JWT_SECRET, { expiresIn });
};

export const isTokenExpiringSoon = (tokenExp) => {
  // Check if token expires in less than 1 hour
  // true if expiring soon, false otherwise
};
```

### File Updated

**`backend/controllers/authController.js`**

- New function: `refreshToken()`
- Now uses `generateToken()` utility

```javascript
// New function
const refreshToken = async (req, res) => {
  try {
    const user = await User.findByPk(req.userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Generate new token
    const newToken = generateToken(user.id, "1d");

    res.status(200).json({
      message: "Token refreshed successfully",
      token: newToken,
    });
  } catch (error) {
    res.status(500).json({ message: "Something went wrong" });
  }
};
```

### File Updated

**`backend/routes/authRoutes.js`**

- New route: `POST /api/auth/refresh-token`

```javascript
router.post("/refresh-token", protect, refreshToken);
//                            ↑
//                    Only logged-in users
```

---

## 3️⃣ TOKEN UTILITIES

### New File: `backend/utils/tokenUtils.js`

This file has helper functions for token operations:

```javascript
// Function 1: Generate token
generateToken(userId, expiresIn);
// Example:
const token = generateToken(user.id, "1d");

// Function 2: Refresh token (optional)
generateRefreshToken(userId);
// Example:
const refreshToken = generateRefreshToken(user.id); // Valid for 7 days

// Function 3: Check if expiring soon
isTokenExpiringSoon(tokenExp);
// Example:
if (isTokenExpiringSoon(token.exp)) {
  // Token expiring in 1 hour
}

// Function 4: Decode token (for debugging)
decodeToken(token);
// Example:
const decoded = decodeToken(token); // Get token data WITHOUT verification
```

### Why Separate File?

✅ **Reusable**: Used in multiple files
✅ **Maintainable**: Change token logic in one place
✅ **Clean**: Controllers stay simple
✅ **Testable**: Easy to test token functions

---

## 4️⃣ TOKEN FLOW DIAGRAM

### Login → Get Token

```
User enters email + password
              ↓
Backend validates credentials
              ↓
Credentials correct?
    ✅ YES → Generate token using generateToken()
    ❌ NO  → Return error
              ↓
Return token to frontend
              ↓
Frontend saves to localStorage
              ↓
User is logged in ✅
```

### Use Token → Access Protected Route

```
User clicks "View Dashboard"
              ↓
Frontend fetches token from localStorage
              ↓
Frontend sends request with token in header:
  Authorization: Bearer {token}
              ↓
Backend's protect middleware checks token
              ↓
Is token valid?
    ✅ YES → Extract user ID, allow request
    ❌ NO  → Return specific error (expired/invalid/missing)
              ↓
If valid: Controller processes request
If invalid: User must login again
```

### Token Refresh (Optional)

```
Token is about to expire (< 1 hour left)
              ↓
Frontend calls: POST /api/auth/refresh-token
              ↓
Backend verifies current token
              ↓
Generate NEW token
              ↓
Return new token to frontend
              ↓
Frontend saves new token
              ↓
User stays logged in ✅
```

---

## 5️⃣ WHAT CHANGED IN MIDDLEWARE

### Before

```javascript
// OLD middleware
const protect = (req, res, next) => {
  let token = req.headers.authorization;

  if (!token) {
    return res.status(401).json({ message: "No token, access denied" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.id;
    next();
  } catch (error) {
    // All errors → same message
    return res.status(401).json({ message: "Invalid token" });
  }
};
```

### After

```javascript
// NEW middleware
const protect = (req, res, next) => {
  let token = req.headers.authorization;

  if (!token) {
    return res.status(401).json({
      message: "No token provided. Please login first.",
      code: "NO_TOKEN",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.id;
    req.tokenExp = decoded.exp; // ← NEW: Token expiration time
    next();
  } catch (error) {
    // Different errors → different messages
    if (error.name === "TokenExpiredError") {
      return res.status(401).json({
        message: "Your session has expired. Please login again.",
        code: "TOKEN_EXPIRED",
      });
    }
    // ... more specific errors
  }
};
```

### Key Improvements

1. ✅ Specific error codes (NO_TOKEN, TOKEN_EXPIRED, INVALID_TOKEN)
2. ✅ Helpful error messages for users
3. ✅ Frontend can handle each error differently
4. ✅ Pass tokenExp to controller (for future use)

---

## 6️⃣ TESTING JWT IMPROVEMENTS

### Test 1: Expired Token

```bash
# Create a token that expires immediately for testing
# (In real app, tokens last 1 day)

curl -X GET http://localhost:5000/api/auth/profile \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." \
  -H "Content-Type: application/json"

# If token is expired:
# Response: 401
# {
#   "message": "Your session has expired. Please login again.",
#   "code": "TOKEN_EXPIRED"
# }
```

### Test 2: No Token

```bash
# Try to access protected route without token

curl -X GET http://localhost:5000/api/auth/profile

# Response: 401
# {
#   "message": "No token provided. Please login first.",
#   "code": "NO_TOKEN"
# }
```

### Test 3: Invalid Token

```bash
# Send invalid token format

curl -X GET http://localhost:5000/api/auth/profile \
  -H "Authorization: Bearer invalid-token-format"

# Response: 401
# {
#   "message": "Invalid token format. Please login again.",
#   "code": "INVALID_FORMAT"
# }
```

### Test 4: Refresh Token

```bash
# First, login to get token
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123"}'

# Save the token from response

# Then, refresh the token
curl -X POST http://localhost:5000/api/auth/refresh-token \
  -H "Authorization: Bearer {your_token_here}"

# Response: 200
# {
#   "message": "Token refreshed successfully",
#   "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
# }
```

---

## 7️⃣ FILES MODIFIED/ADDED

### Files Added

1. **`backend/utils/tokenUtils.js`** ⭐
   - `generateToken()`
   - `generateRefreshToken()`
   - `isTokenExpiringSoon()`
   - `decodeToken()`

### Files Modified

1. **`backend/middleware/authMiddleware.js`**
   - Better error messages
   - Specific error codes
   - Extract token expiration time

2. **`backend/controllers/authController.js`**
   - Import tokenUtils
   - Use generateToken() instead of jwt.sign()
   - Add refreshToken() function

3. **`backend/routes/authRoutes.js`**
   - Import refreshToken controller
   - Add POST /api/auth/refresh-token route

---

## 8️⃣ HOW TO USE IN YOUR APP

### In Backend

```javascript
// Use generateToken everywhere
const token = generateToken(user.id, "1d");

// Check if token expiring soon
if (isTokenExpiringSoon(req.tokenExp)) {
  console.log("Token expiring soon, user should refresh");
}
```

### In Frontend

```javascript
// Create refresh token function
export const refreshMyToken = async () => {
  const response = await API.post("/auth/refresh-token");
  localStorage.setItem("token", response.data.token);
};

// Use it in a timer or check
setInterval(() => {
  const isExpiringSoon = checkTokenExpiry();
  if (isExpiringSoon) {
    refreshMyToken();
  }
}, 60000); // Check every minute
```

### In Protected Routes

```javascript
// Routes automatically get error handling
router.get("/profile", protect, getProfile);
//                      ↑
//          Checks token, provides error messages
```

---

## 9️⃣ HOW TO EXPLAIN IN VIVA

### Question: "How does JWT work in your project?"

**Answer**: "JWT is like a digital ID card:

1. When user logs in, backend creates a JWT token with their ID
2. Token is valid for 1 day
3. Frontend stores token in localStorage
4. For every request, frontend sends this token in the header
5. Backend verifies the token - if valid, user can access
6. If token is expired or invalid, user must login again

We improved this by:

- Giving specific error messages (expired, invalid, missing)
- Adding token refresh endpoint (user gets new token without login)
- Using token utilities for reusable code"

### Question: "Why use JWT instead of just storing username?"

**Answer**: "JWT is more secure because:

1. Token is signed with a secret key - can't be forged
2. Token expires - even if stolen, it becomes useless
3. Token contains encrypted data - can't be modified by user
4. Each request is verified - prevents unauthorized access

If we just stored username in localStorage, a hacker could change it to admin and access everything!"

### Question: "What happens when token expires?"

**Answer**: "We have two options:

1. User must login again (simple approach)
2. Use refresh token endpoint - frontend calls refresh-token route to get new token without login (better UX)

In our project, we added the refresh-token endpoint so user can stay logged in without interruption."

---

## 🔟 TOKEN REFRESH FLOW (Optional Feature)

### When to Implement

✅ Good for long user sessions
❌ Not needed if session is 1-2 hours

### How Frontend Implements

```javascript
// Create a function to check and refresh token
const checkAndRefreshToken = () => {
  const token = localStorage.getItem("token");

  // Decode token (without verification)
  const decoded = jwt_decode(token);

  // Check if expires in < 1 hour
  const now = Math.floor(Date.now() / 1000);
  const timeLeft = decoded.exp - now;

  if (timeLeft < 3600) {
    // 1 hour
    // Token expiring soon, refresh it
    refreshMyToken();
  }
};

// Call this:
// - On app load
// - Every 5 minutes
// - Before making requests
```

### NPM Dependency for Frontend (Optional)

```bash
npm install jwt-decode
```

Then use:

```javascript
import jwt_decode from "jwt-decode";
const decoded = jwt_decode(token);
```

---

## Summary Table

| Feature              | Before                   | After                                  |
| -------------------- | ------------------------ | -------------------------------------- |
| **Error Messages**   | Generic "Invalid token"  | Specific (expired, invalid, missing)   |
| **Token Generation** | jwt.sign() in controller | generateToken() utility                |
| **Token Refresh**    | No option                | POST /api/auth/refresh-token           |
| **Error Codes**      | None                     | NO_TOKEN, TOKEN_EXPIRED, INVALID_TOKEN |
| **Code Reusability** | Repeated jwt.sign()      | Centralized tokenUtils                 |

---

The JWT system is now more secure and user-friendly! 🔒

For token refresh to work in frontend, you'll need to:

1. Add jwt-decode npm package (optional)
2. Create refresh timer in main App component (optional)

This is an optional enhancement - the app works fine without token refresh too!
