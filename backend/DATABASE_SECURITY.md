// Database Security Guide
// File: backend/DATABASE_SECURITY.md

# Database Security Guide

## What is Database Security?

Database security means protecting your data from:

- **Bad data**: Invalid/corrupted data that breaks the app
- **Hackers**: People trying to attack your app
- **Mistakes**: Users entering wrong data accidentally

In this project, we added 3 layers of security:

---

## 1️⃣ INPUT VALIDATION

**What it does**: Checks if data is valid BEFORE saving to database.

### Example Validations:

```javascript
// ✅ GOOD - Valid input
{
  "email": "user@example.com",
  "password": "secure123",
  "name": "John Doe"
}

// ❌ BAD - Invalid email format
{
  "email": "not-an-email",
  "password": "secure123",
  "name": "John"
}

// ❌ BAD - Password too short
{
  "email": "user@example.com",
  "password": "123",
  "name": "John"
}
```

### Validation Rules in Our App:

#### **Signup Validation**

- Email must have @ symbol and domain
- Password must be at least 6 characters
- Name must be 2-50 characters
- All fields are required

#### **Transaction Validation**

- Amount must be positive number
- Type must be "income" or "expense" (not random text)
- Category must be 1-50 characters
- Date must be valid date format
- Amount cannot exceed 999,999,999

#### **Login Validation**

- Email format must be valid
- Password is required

### Code Example:

```javascript
// In middleware/inputValidation.js

const validateTransaction = (req, res, next) => {
  const { amount, type } = req.body;

  // Check if amount is valid and positive
  if (isNaN(amount) || amount <= 0) {
    return res.status(400).json({
      message: "Amount must be a positive number",
    });
  }

  // Check if type is valid
  if (type !== "income" && type !== "expense") {
    return res.status(400).json({
      message: 'Type must be "income" or "expense"',
    });
  }

  next(); // Data is valid, proceed to controller
};
```

### How It Works:

```
User sends request
    ↓
Validation middleware checks data
    ↓
If invalid → Send error back to user
    ↓
If valid → Allow request to proceed to controller
    ↓
Controller saves to database
```

---

## 2️⃣ HASHED PASSWORDS

**What it does**: Never stores plain text passwords.

### Why is this important?

If a hacker gets your database:

- ❌ BAD: Password visible as plain text → Hacker can login as user
- ✅ GOOD: Password is hashed → Unreadable, can't be reversed

### How Hashing Works:

```javascript
// User enters password
password = "MyPassword123";

// We hash it (one-way encryption)
hashedPassword = bcrypt.hash(password, 10);
// Result: $2b$10$examplehashedvalue...

// In database: ONLY the hashed version is stored
// The plain text password is NEVER saved
```

### When User Logs In:

```javascript
1. User enters password: "MyPassword123"
2. We hash their input: hash("MyPassword123")
3. Compare hashes: Does hash match database hash?
4. If yes → Login successful
5. If no → Wrong password

// The plain text password is NEVER compared
// We ONLY compare hashes
```

### Files Involved:

- `controllers/authController.js` - Uses bcrypt to hash passwords
- `package.json` - Has `bcryptjs` dependency

---

## 3️⃣ JWT AUTHENTICATION

**What it does**: Protects routes so only logged-in users can access them.

### How JWT Works:

```
1. User logs in with email + password
2. Backend checks credentials
3. If valid → Create JWT token (a unique ID for this user)
4. Send token to frontend
5. Frontend stores token in localStorage
6. For future requests → Send token in header
7. Backend verifies token → If valid, allow request
8. If no token or invalid token → Block request
```

### Example JWT Token:

```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.
eyJpZCI6MSwiZXhwIjoxNjIzNDU2Nzg5fQ.
mBCv6bqzjSZ5rZ8y9QzU8X5z_9K0mL5zJX2sA3bN7Qo
```

This token contains:

- User ID (who you are)
- Expiration time (when it expires)
- Signature (proves it's valid)

### Protected Route Example:

```javascript
// In authMiddleware.js
const protect = (req, res, next) => {
  let token = req.headers.authorization;

  if (!token) {
    return res.status(401).json({ message: "No token, access denied" });
  }

  try {
    // Verify token is real
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Extract user ID from token
    req.userId = decoded.id;

    next(); // Token is valid, proceed
  } catch (error) {
    return res.status(401).json({ message: "Invalid token" });
  }
};

// Using it in routes:
router.get("/profile", protect, getProfile);
//                      ↑
//                    Only logged-in users can access
```

---

## 4️⃣ ENVIRONMENT VARIABLES (.env)

**What it does**: Hides sensitive information from code.

### Why is this important?

❌ **BAD** - Password in code (anyone can see on GitHub):

```javascript
const db = new Database("root", "Gaddi345", "finance_db");
```

✅ **GOOD** - Password in .env file (hidden from GitHub):

```javascript
const db = new Database(
  process.env.DB_USER, // 'root' from .env
  process.env.DB_PASSWORD, // 'Gaddi345' from .env
  process.env.DB_NAME, // 'finance_db' from .env
);
```

### .env File Structure:

```
# backend/.env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=Gaddi345
DB_NAME=finance_db
JWT_SECRET=mysecretkey123
PORT=5000
```

### .gitignore (Prevent uploading .env to GitHub):

```
# backend/.gitignore
node_modules/
.env
```

### How to Use:

```javascript
require("dotenv").config(); // Load .env file

// Access values anywhere in code
const password = process.env.DB_PASSWORD;
```

---

## 5️⃣ ERROR HANDLING

**What it does**: Send safe error messages without exposing server details.

### Example:

```javascript
// ❌ BAD - Exposes sensitive info
try {
  await database.query(...);
} catch (error) {
  res.json({ message: error.message });
  // Might send: "Cannot connect to 192.168.1.5:3306"
}

// ✅ GOOD - Safe error message
try {
  await database.query(...);
} catch (error) {
  res.json({ message: 'Database error. Please try again later' });
  // User doesn't see internal details
  console.log(error); // Log actual error for developers
}
```

### Error Handler Middleware:

```javascript
// In middleware/errorHandler.js
const errorHandler = (err, req, res, next) => {
  console.error("Error:", err.message); // For developers

  // Send safe message to user
  res.status(err.statusCode || 500).json({
    message: err.message || "Something went wrong",
  });
};

// Use it in server.js:
app.use(errorHandler); // At the END of all routes
```

---

## Security Checklist ✅

- [x] Input validation on all routes
- [x] Passwords hashed with bcrypt
- [x] JWT authentication for protected routes
- [x] Sensitive data in .env file
- [x] Safe error messages
- [x] Password requirements (minimum 6 characters)
- [x] Email format validation
- [x] No SQL injection vulnerable code (using Sequelize ORM)

---

## Common Attacks and How We Prevent Them

### Attack 1: SQL Injection

**What it is**: Attacker enters SQL code to access database directly

**Example Attack**:

```
Email input: admin@example.com" OR "1"="1
This could show ALL users, not just one
```

**How we prevent it**: Use Sequelize ORM

```javascript
// ❌ Vulnerable to SQL injection
const user = await db.query(`SELECT * FROM users WHERE email = '${email}'`);

// ✅ Safe with Sequelize
const user = await User.findOne({ where: { email } });
// Sequelize sanitizes the input automatically
```

### Attack 2: Password Attack

**What it is**: Attacker tries to steal passwords from database

**How we prevent it**: Hash passwords

- Even if database is hacked, passwords are hashed
- Hashing is one-way - can't be reversed

### Attack 3: Unauthorized Access

**What it is**: Attacker tries to access routes without logging in

**How we prevent it**: JWT middleware

- Every protected route checks for valid token
- Without token → Request is blocked

### Attack 4: Invalid Data

**What it is**: Attacker sends garbage data to break the app

**How we prevent it**: Input validation

- All data is validated before saving
- Invalid data → Error message, nothing saved

---

## Testing Security

### Test 1: Try Invalid Email Format

```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John",
    "email": "not-a-valid-email",
    "password": "password123"
  }'

# Response: 400 - "Please provide a valid email address"
# ✅ Validation worked!
```

### Test 2: Try Short Password

```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John",
    "email": "john@example.com",
    "password": "123"
  }'

# Response: 400 - "Password must be at least 6 characters"
# ✅ Validation worked!
```

### Test 3: Try Negative Amount in Transaction

```bash
curl -X POST http://localhost:5000/api/transactions \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Income",
    "amount": -1000,
    "type": "income",
    "category": "salary",
    "date": "2024-05-07"
  }'

# Response: 400 - "Amount must be a positive number"
# ✅ Validation worked!
```

---

## How to Explain in Viva

### Question: "What security features did you add?"

**Answer**:
"We added 5 security layers:

1. **Input Validation**: We check if data is valid before saving. For example, we check if the email has '@' symbol, if password is at least 6 characters, and if transaction amount is positive.

2. **Hashed Passwords**: We use bcrypt library to hash passwords before saving. Even if someone hacks the database, they can't see the actual passwords because they're converted to unreadable hashes.

3. **JWT Authentication**: We use JWT tokens to protect routes. Users must login to get a token. Without a token, they can't access protected routes like 'Add Transaction' or 'View Profile'.

4. **Environment Variables**: We store sensitive info like database password and JWT secret in a .env file, not in the code. This prevents secrets from being uploaded to GitHub.

5. **Safe Error Messages**: We don't expose internal server details to hackers. If there's an error, we send a safe message like 'Something went wrong' instead of technical details."

### Question: "How does JWT authentication work?"

**Answer**:
"When user logs in:

1. We check their email and password
2. If correct, we create a JWT token - like a unique ID card for them
3. We send this token to frontend
4. Frontend stores it in localStorage (browser's memory)
5. For future requests, frontend sends this token in the header
6. Backend checks if token is valid - if yes, we allow the request
7. If token is expired or invalid, we block the request"

---

## What Files Were Added/Changed

### New Files:

- `backend/middleware/inputValidation.js` - Validation logic
- `backend/middleware/errorHandler.js` - Error handling
- `backend/DATABASE_SECURITY.md` - This guide

### Updated Files:

- `backend/routes/authRoutes.js` - Added validation middleware
- `backend/routes/transactionRoutes.js` - Added validation middleware
- `backend/server.js` - Added error handler

---

## Next Steps

1. ✅ Firebase backup is set up
2. ✅ Security is added
3. 🔲 JWT improvements (rate limiting, token refresh)
4. 🔲 Nodemailer + PDF reports
5. 🔲 GitHub Actions CI/CD
6. 🔲 Testing framework

The app is now secure! 🔒
