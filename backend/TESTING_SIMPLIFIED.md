# Testing Framework - SIMPLIFIED (Validation Only)

## What is Testing?

Testing is **automatic verification** that your code works correctly.

---

## Why Validation Functions?

✅ **Pure Functions** - No database needed
✅ **Easy to Understand** - Simple input → output
✅ **Fast Tests** - Tests run in milliseconds
✅ **Perfect for Demo** - Easy to explain in viva

---

## What We're Testing

### Only Validation Functions (17 Tests Total)

**Backend**:

- `__tests__/auth.test.js` - Email & Password validation (7 tests)
- `__tests__/transaction.test.js` - Amount & Type validation (5 tests)

**Frontend**:

- `src/__tests__/validation.test.js` - Form validation (5 tests)

---

## Running Tests

```bash
cd backend
npm test
```

### Test Output

```
PASS  __tests__/auth.test.js
  Email Validation
    ✓ should accept valid email format
    ✓ should reject email without @
    ✓ should reject email without domain
    ✓ should reject empty email
  Password Validation
    ✓ should accept password with 6+ characters
    ✓ should reject password with <6 chars
    ✓ should reject empty password

PASS  __tests__/transaction.test.js
  Amount Validation
    ✓ should accept positive number
    ✓ should accept decimal number
    ✓ should reject zero
    ✓ should reject negative number
    ✓ should reject non-numeric string
  Transaction Type Validation
    ✓ should accept 'income'
    ✓ should accept 'expense'

Tests:  17 passed, 17 total
```

---

## Test Example

```javascript
// ARRANGE - Setup data
const email = "user@example.com";

// ACT - Call function
const result = validateEmail(email);

// ASSERT - Check result
expect(result).toBe(true);
```

---

## Test Files

```
backend/
├── jest.config.js
├── __tests__/
│   ├── auth.test.js (7 tests)
│   └── transaction.test.js (5 tests)

frontend/
└── src/__tests__/
    └── validation.test.js (5 tests)
```

---

## For Viva

**Q: Why test validation?**
A: Validation prevents invalid data in the database. Testing ensures email format, password strength, and amount positivity are checked correctly.

**Q: Why pure functions?**
A: Pure functions have no side effects - they only depend on input, making them easy to test and understand.

**Q: How many tests?**
A: 17 total tests covering email, password, amount, and type validation.

---

**Ready for demo!** ✅
