// React Best Practices Guide
// File: frontend/REACT_BEST_PRACTICES.md

# React Best Practices & Improvements

## What is React Best Practices?

React best practices help us write clean, maintainable, and performant code. This guide explains practices used in our Finance Management System.

---

## 1️⃣ COMPONENT STRUCTURE

### Good Component Structure

```jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './ComponentName.css';

// 1. Define component
function ComponentName() {
  // 2. State
  const [state, setState] = useState('');

  // 3. Hooks
  const navigate = useNavigate();
  useEffect(() => {
    // Component did mount
  }, []);

  // 4. Event handlers
  const handleClick = () => {};

  // 5. Render
  return (
    <div>
      <h1>Hello</h1>
    </div>
  );
}

// 6. Export
export default ComponentName;
```

### Folder Structure for React

```
frontend/src/
├── components/          # Reusable components
│   ├── Navbar.jsx
│   ├── Navbar.css
│   ├── TransactionForm.jsx
│   ├── TransactionForm.css
│   ├── TransactionList.jsx
│   └── TransactionList.css
├── pages/               # Full page components
│   ├── Login.jsx
│   ├── Login.css
│   ├── Signup.jsx
│   ├── Signup.css
│   ├── Dashboard.jsx
│   ├── Dashboard.css
│   ├── Profile.jsx
│   └── Profile.css
├── services/            # API calls
│   └── api.js           # All backend communication
├── utils/               # Helper functions
│   └── validation.js    # Input validation helpers
├── App.jsx              # Main component
├── App.css
├── index.js
├── index.css
└── package.json
```

### Why This Structure?

✅ **components/** - Reusable pieces (Navbar, Form, List)
✅ **pages/** - Full page views (Login, Dashboard)
✅ **services/** - Communication with backend (API calls)
✅ **utils/** - Helper functions used everywhere

---

## 2️⃣ USING API HELPER

### Bad (Direct axios in Components)

```jsx
// ❌ Mixing HTTP logic in component
function Dashboard() {
  useEffect(() => {
    axios.get('http://localhost:5000/api/transactions', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => setTransactions(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    // JSX
  );
}
```

### Good (Using API Helper)

```jsx
// ✅ Separate concerns
import { getTransactions } from '../services/api';

function Dashboard() {
  useEffect(() => {
    const loadTransactions = async () => {
      try {
        const data = await getTransactions();
        setTransactions(data);
      } catch (error) {
        setError(error.message);
      }
    };

    loadTransactions();
  }, []);

  return (
    // JSX
  );
}
```

### Benefits

✅ **Reusable**: Same API call in multiple components
✅ **Maintainable**: Change API URL in one place
✅ **Clean**: Components focus on UI, not HTTP
✅ **Testable**: API can be tested separately

### Using API Helper File

```javascript
// services/api.js
export const getTransactions = async () => {
  try {
    const response = await API.get('/transactions');
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Error' };
  }
};

// In component
import { getTransactions } from '../services/api';

const data = await getTransactions();
```

---

## 3️⃣ STATE MANAGEMENT

### Bad (Too Many States)

```jsx
function Form() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [nameerror, setNameError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  // 😫 Too many individual states!
}
```

### Good (Grouped States)

```jsx
function Form() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // Much cleaner!
}
```

### Handling Form Input

```jsx
const handleChange = (e) => {
  const { name, value } = e.target;
  
  // Update formData
  setFormData({
    ...formData,
    [name]: value
  });
};

// In JSX
<input
  name="email"
  value={formData.email}
  onChange={handleChange}
/>
```

---

## 4️⃣ ERROR HANDLING

### Bad (No Error Handling)

```jsx
function Dashboard() {
  useEffect(() => {
    getTransactions().then(setTransactions);
  }, []);
}
```

### Good (With Error Handling)

```jsx
function Dashboard() {
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadTransactions = async () => {
      try {
        setLoading(true);
        setError('');

        const data = await getTransactions();
        setTransactions(data);

      } catch (error) {
        // Handle specific error codes
        if (error.code === 'TOKEN_EXPIRED') {
          setError('Session expired. Please login again.');
          navigate('/login');
        } else {
          setError(error.message || 'Failed to load');
        }
      } finally {
        setLoading(false);
      }
    };

    loadTransactions();
  }, []);

  // Display error to user
  return (
    <>
      {error && <div className="error">{error}</div>}
      {loading && <div>Loading...</div>}
      {/* Content */}
    </>
  );
}
```

### Key Points

✅ **Try-catch** for error handling
✅ **Loading state** while fetching
✅ **Error state** to display messages
✅ **Finally block** to always reset loading
✅ **Show errors to user** in UI

---

## 5️⃣ USING HOOKS PROPERLY

### useState Hook

```jsx
// ❌ Wrong - updating state incorrectly
const [count, setCount] = useState(0);
count = count + 1; // ❌ Direct mutation!

// ✅ Correct - use setState
const [count, setCount] = useState(0);
setCount(count + 1); // ✅ Correct!
```

### useEffect Hook

```jsx
// ❌ Wrong - infinite loop
useEffect(() => {
  fetchData(); // This will run every render!
});

// ✅ Correct - with dependency array
useEffect(() => {
  fetchData(); // Runs only on mount
}, []); // Empty array = run once

// ✅ Correct - with dependencies
useEffect(() => {
  fetchData(userId); // Runs when userId changes
}, [userId]);
```

### useNavigate Hook

```jsx
import { useNavigate } from 'react-router-dom';

function Login() {
  const navigate = useNavigate();

  const handleSuccess = () => {
    navigate('/dashboard'); // Redirect after login
  };
}
```

---

## 6️⃣ FORM VALIDATION

### Bad (No Validation)

```jsx
function Signup() {
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Send immediately without checking!
    await signupUser(email, password);
  };
}
```

### Good (With Validation)

```jsx
import { getSignupErrors } from '../utils/validation';

function Signup() {
  const [errors, setErrors] = useState({});

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 1. Validate on frontend
    const validationErrors = getSignupErrors(name, email, password, confirmPassword);
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return; // Stop here, don't send
    }

    // 2. Validation passed, send to backend
    try {
      await signupUser(name, email, password);
      navigate('/login');
    } catch (error) {
      setErrors({ general: error.message });
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={email} onChange={...} />
      {errors.email && <p className="error">{errors.email}</p>}
      {/* More fields */}
      <button type="submit">Sign Up</button>
    </form>
  );
}
```

### Benefits

✅ **Immediate feedback** - user knows what's wrong
✅ **Prevent bad requests** - no unnecessary API calls
✅ **Better UX** - errors show near the field

---

## 7️⃣ LOADING STATES

### Bad (No Loading Indication)

```jsx
function Dashboard() {
  const handleDelete = async (id) => {
    await deleteTransaction(id);
    setTransactions(transactions.filter(t => t.id !== id));
  };

  return (
    <button onClick={() => handleDelete(id)}>Delete</button>
  );
}
```

### Good (With Loading State)

```jsx
function Dashboard() {
  const [loading, setLoading] = useState(false);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete?')) return;

    try {
      setLoading(true);
      await deleteTransaction(id);
      setTransactions(transactions.filter(t => t.id !== id));
    } catch (error) {
      alert('Failed to delete');
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={() => handleDelete(id)}
      disabled={loading}
    >
      {loading ? 'Deleting...' : 'Delete'}
    </button>
  );
}
```

### Benefits

✅ **User knows action is in progress** - button shows "Deleting..."
✅ **Prevent double-click** - button disabled during request
✅ **Better UX** - no confusion about what's happening

---

## 8️⃣ PROTECTED ROUTES

### Implementation

```jsx
// App.jsx
import { Navigate } from 'react-router-dom';
import { isLoggedIn } from './services/api';

function PrivateRoute({ children }) {
  return isLoggedIn() ? children : <Navigate to="/login" />;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        
        {/* Protected routes */}
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
```

### What Happens

1. User not logged in → Tries to access /dashboard
2. PrivateRoute checks `isLoggedIn()` (checks localStorage for token)
3. No token → Redirect to /login
4. Token exists → Show Dashboard

---

## 9️⃣ PROP DRILLING PREVENTION

### Bad (Prop Drilling)

```jsx
function App() {
  const [user, setUser] = useState(null);

  return (
    <Dashboard user={user} />
  );
}

function Dashboard({ user }) {
  return (
    <Navbar user={user} />
  );
}

function Navbar({ user }) {
  return (
    <Profile user={user} />
  );
}

// ❌ Passing through many levels
```

### Good (Use API Helper)

```jsx
// Get user from API when needed
function Profile() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      const userData = await getUserProfile();
      setUser(userData);
    };
    fetchUser();
  }, []);

  return <div>{user?.name}</div>;
}

// ✅ Fetch directly where needed
```

### Better Solution (Use localStorage)

```jsx
// After login, we save user in localStorage
// In any component:

import { getStoredUser } from '../services/api';

function Profile() {
  const user = getStoredUser(); // Get from localStorage
  return <div>{user?.name}</div>;
}
```

---

## 🔟 CONDITIONAL RENDERING

### Bad (Messy)

```jsx
function Component() {
  if (loading) return <div>Loading...</div>;
  else if (error) return <div>Error</div>;
  else if (data) return <div>{data}</div>;
  else return <div>No data</div>;
}
```

### Good (Clean)

```jsx
function Component() {
  if (loading) return <div>Loading...</div>;
  
  if (error) return <div>Error: {error}</div>;
  
  if (!data || data.length === 0) {
    return <div>No data available</div>;
  }

  return <div>{data}</div>;
}
```

### Using Ternary

```jsx
// Simple condition
{isLoggedIn() ? <Dashboard /> : <Login />}

// With CSS classes
<button className={loading ? 'disabled' : 'enabled'}>
  {loading ? 'Loading...' : 'Submit'}
</button>
```

---

## ✅ REACT BEST PRACTICES CHECKLIST

- [x] Organized component structure (components/, pages/, services/)
- [x] API calls in separate services file
- [x] Grouped related state
- [x] Proper error handling (try-catch)
- [x] Loading states (show user what's happening)
- [x] Form validation (frontend + backend)
- [x] Protected routes (check token before rendering)
- [x] Prevent prop drilling (use API, localStorage)
- [x] Proper hook usage (useState, useEffect)
- [x] Clean conditional rendering

---

## How to Use This in Viva

### Question: "Explain your React component structure"

**Answer**: "We organize React components into:

1. **components/** - Small reusable pieces like Navbar, Form, List
2. **pages/** - Full page components like Login, Dashboard, Profile
3. **services/api.js** - All backend communication in one file
4. **utils/validation.js** - Helper functions for validation

This separation makes code clean and easy to maintain. For example, if API endpoint changes, we only modify api.js, not every component."

### Question: "How do you handle errors in React?"

**Answer**: "We handle errors at multiple levels:

1. **Input validation** - Check form data before sending
2. **Try-catch blocks** - Catch API errors when fetching data
3. **Error state** - Store error message in state
4. **Display to user** - Show error message in UI
5. **Specific handling** - Different actions for different errors (expired token redirects to login)

This way user always knows what went wrong."

### Question: "What are loading states?"

**Answer**: "Loading states show user that an action is in progress. When user clicks 'Delete', we:
1. Set loading = true
2. Disable button and show 'Deleting...'
3. Make API request
4. When done, set loading = false

This prevents user from clicking multiple times and provides feedback."

---

## Component Examples

### Improved Login Component

✅ Uses `getLoginErrors()` for validation
✅ Has loading state
✅ Shows specific error messages
✅ Uses API helper (`loginUser()`)
✅ Redirects after success

### Improved Dashboard Component

✅ Checks if logged in on mount
✅ Handles different error codes
✅ Shows loading state while fetching
✅ Calculates statistics
✅ Has optimistic UI updates
✅ Shows different content based on state

---

## Summary

React best practices focus on:
1. **Clean code** - Easy to read and understand
2. **Separation of concerns** - Each part has one job
3. **Error handling** - Handle failures gracefully
4. **User feedback** - Show what's happening
5. **Reusability** - Don't repeat code

These practices make your app more maintainable and provide better user experience! 🎉
