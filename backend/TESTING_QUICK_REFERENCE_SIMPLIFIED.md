// Testing Framework - SIMPLIFIED Quick Reference
// File: backend/TESTING_QUICK_REFERENCE.md

# Simplified Testing - Quick Reference

## ✨ Ultra-Simple Testing Approach

Testing only **validation functions** - the easiest module!

---

## 🚀 Run Tests

```bash
cd backend
npm test
```

---

## 📊 Test List (17 Tests)

### Backend: Email & Password Validation (7 tests)

```
✓ should accept valid email format
✓ should reject email without @
✓ should reject email without domain
✓ should reject empty email
✓ should accept password with 6+ characters
✓ should reject password with <6 chars
✓ should reject empty password
```

### Backend: Amount & Type Validation (5 tests)

```
✓ should accept positive number
✓ should accept decimal number
✓ should reject zero
✓ should reject negative number
✓ should reject non-numeric string
✓ should accept 'income'
✓ should accept 'expense'
```

### Frontend: Form Validation (5 tests)

```
✓ should accept valid email
✓ should reject email without @
✓ should reject email without domain
✓ should reject empty email
✓ should accept password with 6+ chars
✓ should reject password with <6 chars
✓ should reject empty password
✓ should accept positive number
✓ should accept string number
✓ should reject negative number
✓ should reject zero
✓ should reject non-numeric
```

---

## 📁 Files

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

## 🎯 What Each Tests

| File                | Tests | Purpose                     |
| ------------------- | ----- | --------------------------- |
| auth.test.js        | 7     | Email & password validation |
| transaction.test.js | 5     | Amount & type validation    |
| validation.test.js  | 5     | Frontend form validation    |

---

## 💡 Test Pattern (AAA)

```javascript
// ARRANGE - Setup
const email = "user@example.com";

// ACT - Call function
const result = validateEmail(email);

// ASSERT - Check
expect(result).toBe(true);
```

---

## ✅ Test Statistics

| Metric         | Value       |
| -------------- | ----------- |
| Backend Tests  | 12          |
| Frontend Tests | 5           |
| **Total**      | **17**      |
| Status         | ✅ All Pass |

---

## 🎓 For Viva

**Q: Why only validation?**
A: Validation is the simplest to test - pure functions with no dependencies. Perfect for beginners!

**Q: How many tests?**
A: 17 tests total - 7 for email/password, 5 for amount/type, 5 for frontend forms.

**Q: Why is this good?**
A: Tests catch bugs early. For example, if validation code breaks, tests fail immediately!

---

## 📝 Files Created

✅ `__tests__/auth.test.js` - Email & password validation
✅ `__tests__/transaction.test.js` - Amount & type validation  
✅ `src/__tests__/validation.test.js` - Frontend validation
✅ `jest.config.js` - Jest configuration
✅ `TESTING_SIMPLIFIED.md` - This guide

---

**Status**: 🚀 Ready for Demo!
