// Express Best Practices
// File: backend/EXPRESS_BEST_PRACTICES.md

# Express.js Best Practices & Improvements

## What We Improved

This guide explains best practices used in our backend to make code clean, maintainable, and easy to understand.

---

## 1️⃣ STRUCTURED FOLDER ORGANIZATION

### Current Structure

```
backend/
├── config/          # Configuration files
│   ├── db.js       # MySQL/Sequelize setup
│   └── firebase.js # Firebase setup
├── models/          # Database models (Sequelize)
│   ├── User.js
│   └── Transaction.js
├── controllers/     # Business logic (handles requests)
│   ├── authController.js
│   ├── transactionController.js
│   └── reportController.js (later)
├── routes/          # API endpoints
│   ├── authRoutes.js
│   ├── transactionRoutes.js
│   └── reportRoutes.js (later)
├── middleware/      # Custom middleware
│   ├── authMiddleware.js
│   ├── inputValidation.js
│   └── errorHandler.js
├── services/        # Business logic (reusable)
│   ├── firebaseService.js
│   ├── emailService.js (later)
│   └── pdfService.js (later)
├── utils/           # Utility/helper functions
│   └── tokenUtils.js
├── .env             # Environment variables
├── server.js        # Main entry point
└── package.json
```

### Why This Structure?

✅ **Separation of Concerns**: Each folder has one job
✅ **Easy to Navigate**: You know where to find things
✅ **Scalable**: Can easily add new features
✅ **Testable**: Each part can be tested independently
✅ **Beginner-Friendly**: Simple and logical layout

---

## 2️⃣ MVC PATTERN (Model-View-Controller)

### What is MVC?

MVC is a pattern that organizes code into 3 parts:

```
REQUEST
   ↓
ROUTE      → Match the URL to an endpoint
   ↓
CONTROLLER → Process the request and business logic
   ↓
MODEL      → Read/write to database
   ↓
SERVICE    → Reusable functions (Firebase, Email, etc)
   ↓
RESPONSE
```

### Example: Add Transaction Flow

```
1. Frontend sends POST /api/transactions
   ↓
2. Route matches it to transactionRoutes
   ↓
3. Controller (addTransaction) receives the request
   ↓
4. Validation middleware checks input
   ↓
5. Controller calls Model to save to database
   ↓
6. Controller also calls Service to backup to Firebase
   ↓
7. Controller returns response to frontend
   ↓
8. Frontend receives response
```

### Code Example: MVC Pattern

```javascript
// ROUTE
// routes/transactionRoutes.js
router.post("/", protect, validateTransaction, addTransaction);
//  ↑ Route              ↑ Middleware       ↑ Controller

// CONTROLLER
// controllers/transactionController.js
const addTransaction = async (req, res) => {
  const transaction = await Transaction.create(/* data */);
  // ↑ Uses Model directly

  await saveTransactionToFirebase(/* data */);
  // ↑ Calls Service

  res.json({ transaction });
};

// MODEL
// models/Transaction.js
const Transaction = sequelize.define("Transaction", {
  title: DataTypes.STRING,
  amount: DataTypes.DECIMAL,
  // ... fields
});

// SERVICE
// services/firebaseService.js
export const saveTransactionToFirebase = async (data) => {
  // Firebase backup logic
};
```

---

## 3️⃣ PROPER ERROR HANDLING

### Before (Bad)

```javascript
const getTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.findAll();
    res.json(transactions);
  } catch (error) {
    res.status(500).json({ error: error }); // ❌ Exposes error
  }
};
```

### After (Good)

```javascript
const getTransactions = async (req, res) => {
  try {
    // Check if user exists
    const user = await User.findByPk(req.userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Get transactions for this user
    const transactions = await Transaction.findAll({
      where: { userId: req.userId },
    });

    res.status(200).json(transactions);
  } catch (error) {
    // Log actual error for developers
    console.error("❌ Error fetching transactions:", error.message);

    // Send safe message to user
    res.status(500).json({
      message: "Failed to fetch transactions. Please try again.",
    });
  }
};
```

### Best Practices

1. ✅ Always wrap in try-catch
2. ✅ Check data exists before using
3. ✅ Return appropriate status codes
4. ✅ Log actual errors (for debugging)
5. ✅ Send safe messages to frontend
6. ✅ Validate user ownership (user can only see their data)

---

## 4️⃣ MIDDLEWARE CHAIN

### What is Middleware?

Middleware is a function that runs BEFORE the controller:

```
REQUEST
   ↓
MIDDLEWARE 1 (protect) - Check if user logged in
   ↓
MIDDLEWARE 2 (validate) - Check if input valid
   ↓
CONTROLLER - Process request
   ↓
RESPONSE
```

### Using Multiple Middleware

```javascript
// In routes/transactionRoutes.js

// Middleware chain: protect → validate → controller
router.post(
  "/",
  protect, // Check JWT token
  validateTransaction, // Check input
  addTransaction, // Handle request
);

// Each middleware calls next() to pass to the next one
// If any middleware returns error → stop the chain
```

### Creating Custom Middleware

```javascript
// Custom middleware
const protect = (req, res, next) => {
  const token = req.headers.authorization;

  if (!token) {
    return res.status(401).json({ message: "No token" });
    // ↑ Returns here, next() NOT called → stops chain
  }

  // Token valid
  req.userId = decoded.id;
  next(); // ← Pass to next middleware/controller
};

// Using it
router.get("/profile", protect, getProfile);
//                      ↑
//              Middleware runs first
```

---

## 5️⃣ CONSISTENT RESPONSE FORMAT

### Bad (Inconsistent)

```javascript
// In one controller
res.json({ message: "Success" });

// In another controller
res.status(201).json({ success: true });

// In another controller
res.send("OK");
```

### Good (Consistent)

```javascript
// Successful response
res.status(200).json({
  message: "Transaction added",
  transaction: { id: 1, amount: 100 },
});

// Error response
res.status(400).json({
  message: "Invalid input",
  code: "INVALID_INPUT",
});

// Pattern: Always return JSON with message
```

### Status Codes to Use

| Code | Meaning      | When to Use                     |
| ---- | ------------ | ------------------------------- |
| 200  | OK           | Success (GET, PUT)              |
| 201  | Created      | Success (POST)                  |
| 400  | Bad Request  | Invalid input                   |
| 401  | Unauthorized | No/invalid token                |
| 403  | Forbidden    | Authenticated but no permission |
| 404  | Not Found    | Resource doesn't exist          |
| 500  | Server Error | Backend error                   |

---

## 6️⃣ SERVICE LAYER (Reusable Logic)

### Bad (Logic in Controller)

```javascript
// controllers/authController.js
const signup = async (req, res) => {
  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = await User.create({ password: hashedPassword });

  // Firebase logic mixed in controller
  const db = admin.firestore();
  await db.collection("users").doc(String(newUser.id)).set({
    name,
    email,
  });
};
```

### Good (Logic in Service)

```javascript
// controllers/authController.js
const signup = async (req, res) => {
  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = await User.create({ password: hashedPassword });

  // Call service function
  await saveUserToFirebase(newUser.id, { name, email });
};

// services/firebaseService.js
export const saveUserToFirebase = async (userId, data) => {
  const db = admin.firestore();
  await db.collection("users").doc(String(userId)).set(data);
};
```

### Benefits

✅ **Reusable**: Service can be called from multiple controllers
✅ **Testable**: Can test service independently
✅ **Maintainable**: Change logic in one place
✅ **Clean**: Controllers stay simple

---

## 7️⃣ ASYNC/AWAIT BEST PRACTICES

### Bad (Callback Hell)

```javascript
const getTransactions = (req, res) => {
  Transaction.findAll()
    .then((transactions) => {
      User.findByPk(req.userId)
        .then((user) => {
          res.json({ user, transactions });
        })
        .catch((error) => res.status(500).json(error));
    })
    .catch((error) => res.status(500).json(error));
};
```

### Good (Async/Await)

```javascript
const getTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.findAll();
    const user = await User.findByPk(req.userId);
    res.json({ user, transactions });
  } catch (error) {
    res.status(500).json({ message: "Error" });
  }
};
```

### Tips

1. ✅ Always use async/await instead of .then().catch()
2. ✅ Wrap in try-catch for error handling
3. ✅ Await each async operation in order
4. ✅ Don't forget 'await' keyword!

---

## 8️⃣ INPUT VALIDATION

### Bad (No Validation)

```javascript
const addTransaction = async (req, res) => {
  // User sends anything, we save it!
  const transaction = await Transaction.create(req.body);
  res.json(transaction);
};
```

### Good (Validate Input)

```javascript
// Validation middleware
const validateTransaction = (req, res, next) => {
  const { amount, type } = req.body;

  if (!amount || isNaN(amount) || amount <= 0) {
    return res.status(400).json({
      message: "Amount must be positive",
    });
  }

  if (type !== "income" && type !== "expense") {
    return res.status(400).json({
      message: "Invalid type",
    });
  }

  next();
};

// Use in routes
router.post("/", protect, validateTransaction, addTransaction);
```

### Benefits

✅ **Safety**: Invalid data never reaches database
✅ **Consistency**: All transactions have valid data
✅ **User Experience**: Users get clear error messages

---

## 9️⃣ LOGGING

### Bad (No Logging)

```javascript
const login = async (req, res) => {
  const user = await User.findOne({ where: { email } });
  if (!user) {
    return res.status(400).json({ message: "Invalid email" });
  }
  // No one knows what happened!
};
```

### Good (With Logging)

```javascript
const login = async (req, res) => {
  try {
    console.log(`📍 Login attempt for: ${email}`);

    const user = await User.findOne({ where: { email } });
    if (!user) {
      console.log(`❌ Login failed: User not found - ${email}`);
      return res.status(400).json({ message: "Invalid email" });
    }

    console.log(`✅ Login successful: ${email}`);
    // ...
  } catch (error) {
    console.error(`❌ Login error: ${error.message}`);
  }
};
```

### Logging Levels

| Level    | When to Use      | Format            |
| -------- | ---------------- | ----------------- |
| ℹ️ INFO  | Important events | `console.log()`   |
| ⚠️ WARN  | Warnings         | `console.warn()`  |
| ❌ ERROR | Errors           | `console.error()` |
| 🐛 DEBUG | Debugging        | `console.log()`   |

---

## 🔟 ENVIRONMENT VARIABLES

### Bad (Hardcoded)

```javascript
const sequelize = new Sequelize(
  "finance_db", // ❌ Hardcoded
  "root", // ❌ Hardcoded
  "Gaddi345", // ❌ Exposed!
  { host: "localhost" },
);
```

### Good (Environment Variables)

```javascript
// In .env file
DB_NAME = finance_db;
DB_USER = root;
DB_PASSWORD = Gaddi345;
DB_HOST = localhost;

// In code
require("dotenv").config();

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  { host: process.env.DB_HOST },
);
```

### Benefits

✅ **Security**: Credentials not in code
✅ **Flexibility**: Change settings without code changes
✅ **Different Environments**: Dev, test, production with different settings

---

## ✅ BEST PRACTICES CHECKLIST

- [x] Organized folder structure (config, models, controllers, etc)
- [x] MVC pattern (separation of concerns)
- [x] Proper error handling (try-catch, safe messages)
- [x] Middleware chain (validate before processing)
- [x] Consistent response format (always JSON with message)
- [x] Service layer (reusable logic)
- [x] Async/await (clean, readable code)
- [x] Input validation (no invalid data in DB)
- [x] Logging (debug issues easily)
- [x] Environment variables (security)

---

## How to Use This in Viva

### Question: "Explain your backend structure"

**Answer**: "Our backend follows MVC pattern:

1. **Routes** - Define API endpoints (/api/auth/login, /api/transactions)
2. **Controllers** - Handle business logic (receive request, process, send response)
3. **Models** - Define database structure using Sequelize ORM
4. **Services** - Reusable functions (Firebase backup, email, PDF generation)
5. **Middleware** - Validate and check before controller (JWT, input validation)

This separation makes code clean, easy to understand, and maintainable."

### Question: "Why use services?"

**Answer**: "Services contain reusable logic used by multiple controllers. For example:

- Firebase service handles all Firebase operations
- Email service handles all email sending
- PDF service handles all PDF generation

This prevents code duplication and makes changes easier - we only modify code in one place."

### Question: "How do you prevent invalid data from being saved?"

**Answer**: "We have two layers of validation:

1. Frontend validation - immediate feedback to user
2. Backend validation middleware - second line of defense

Before controller even runs, validation middleware checks if input is valid (email format, positive amounts, etc). If invalid, we return error without reaching database."

---

## Files Using These Best Practices

- ✅ `config/db.js` - Database configuration
- ✅ `models/User.js` - User model
- ✅ `models/Transaction.js` - Transaction model
- ✅ `controllers/authController.js` - Auth logic
- ✅ `controllers/transactionController.js` - Transaction logic
- ✅ `routes/authRoutes.js` - Auth routes
- ✅ `routes/transactionRoutes.js` - Transaction routes
- ✅ `middleware/authMiddleware.js` - JWT checking
- ✅ `middleware/inputValidation.js` - Input validation
- ✅ `middleware/errorHandler.js` - Error handling
- ✅ `services/firebaseService.js` - Firebase operations
- ✅ `utils/tokenUtils.js` - Token generation

---

All good backend practices implemented! 🎉
