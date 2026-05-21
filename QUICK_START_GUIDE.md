# 🚀 QUICK START GUIDE - Finance Management System

**Last Updated**: May 11, 2026  
**Status**: ✅ All Systems Verified & Ready

---

## 📋 PREREQUISITES

Before starting, ensure you have:
- ✅ Node.js installed (v14 or higher)
- ✅ MySQL server running
- ✅ Git (optional)
- ✅ All dependencies installed (`npm install` in both backend and frontend)

---

## 🔧 SETUP INSTRUCTIONS

### Step 1: Database Setup
```bash
# Create MySQL database
mysql -u root -p
CREATE DATABASE finance_db;
EXIT;
```

### Step 2: Backend Setup
```bash
# Navigate to backend
cd p:\FinanceManagementSystem\backend

# Install dependencies (if not already done)
npm install

# Verify .env file has all required variables
# Check: DB_HOST, DB_USER, DB_PASSWORD, DB_NAME, JWT_SECRET, PORT, etc.

# Start backend server
npm run dev
```

**Expected Output**:
```
✅ Firebase Admin initialized successfully
✅ Email transporter initialized successfully
Database connected and tables synced
Server running on port 5000
```

### Step 3: Frontend Setup (in new terminal)
```bash
# Navigate to frontend
cd p:\FinanceManagementSystem\frontend

# Install dependencies (if not already done)
npm install

# Start frontend development server
npm start
```

**Expected Output**:
```
Compiled successfully!
You can now view finance-frontend in the browser.
Local: http://localhost:3000
```

---

## 🌐 ACCESSING THE APPLICATION

1. **Frontend**: Open browser and go to `http://localhost:3000`
2. **Backend API**: `http://localhost:5000/api`
3. **Test API**: Use Postman or curl to test endpoints

---

## 📝 FIRST TIME SETUP

### Create a Test Account
1. Go to `http://localhost:3000`
2. Click "Sign Up"
3. Enter:
   - Name: `Test User`
   - Email: `test@example.com`
   - Password: `password123`
4. Click "Sign Up"

### Login
1. Click "Login"
2. Enter:
   - Email: `test@example.com`
   - Password: `password123`
3. Click "Login"

### Add Test Transactions
1. Click "Add Transaction"
2. Fill in:
   - Title: `Salary`
   - Amount: `50000`
   - Type: `Income`
   - Category: `Salary`
   - Date: Today's date
3. Click "Add"

---

## 🧪 TESTING FEATURES

### Test Budget Management
1. Go to "Budget Management" section
2. Click "Set Budget"
3. Enter: `40000`
4. Click "Set Budget"
5. Add an expense transaction > 40000 to trigger overspending alert

### Test Filters
1. Go to "Transaction Filter" section
2. Select:
   - Date Filter: `Monthly`
   - Type Filter: `Expense`
   - Category: Any category
3. Click "Apply Filters"
4. Transactions should be filtered

### Test AI Insights
1. Go to "AI Insights" section
2. Click "Get Insights"
3. Wait for Gemini API to generate recommendations

### Test Chatbot
1. Go to `http://localhost:3000/chatbot`
2. Type a financial question like:
   - "How to save money?"
   - "What is budgeting?"
   - "How to reduce expenses?"
3. Chatbot will respond with suggestions

### Test Reports
1. Go to "Generate Reports" section
2. Click "Download PDF" to download report
3. Click "Send Email" to send report to your email

---

## 🔍 TROUBLESHOOTING

### Issue: Port 5000 already in use
```bash
# Kill process using port 5000
# Windows:
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Or change PORT in .env to 5001
```

### Issue: Database connection failed
```bash
# Check MySQL is running
# Verify .env has correct DB credentials:
# DB_HOST=localhost
# DB_USER=root
# DB_PASSWORD=your_password
# DB_NAME=finance_db
```

### Issue: Email not sending
```bash
# Verify .env has correct email credentials:
# EMAIL_USER=your_email@gmail.com
# EMAIL_PASSWORD=your_app_password (not regular password)
# EMAIL_SERVICE=gmail
```

### Issue: AI Insights not working
```bash
# Verify GEMINI_API_KEY is set in .env
# Check API key is valid and has quota
```

### Issue: Frontend can't connect to backend
```bash
# Ensure backend is running on port 5000
# Check CORS is enabled in backend
# Verify API base URL in frontend/src/services/api.js
```

---

## 📊 PROJECT STRUCTURE

```
FinanceManagementSystem/
├── backend/
│   ├── config/          # Database & Firebase config
│   ├── controllers/     # Business logic (7 files)
│   ├── models/          # Database models (3 files)
│   ├── routes/          # API routes (8 files)
│   ├── services/        # Helper services (7 files)
│   ├── middleware/      # Auth & validation (3 files)
│   ├── server.js        # Main server file
│   ├── package.json     # Dependencies
│   └── .env             # Environment variables
│
├── frontend/
│   ├── src/
│   │   ├── components/  # React components (12 files)
│   │   ├── pages/       # Page components (2 files)
│   │   ├── services/    # API services (2 files)
│   │   └── App.js       # Main app component
│   ├── package.json     # Dependencies
│   └── public/          # Static files
│
└── Documentation files
```

---

## 🎯 FEATURES OVERVIEW

### ✅ STEP 1: Core Features
- User authentication (signup/login)
- Transaction management
- JWT token system
- Password management

### ✅ STEP 2: Budget Management
- Set monthly budget
- Track spending vs budget
- Overspending detection

### ✅ STEP 3: Email Notifications
- Overspending alerts
- Professional email templates
- One email per month

### ✅ STEP 4: Transaction Filters
- Filter by date range
- Filter by category
- Filter by type (income/expense)

### ✅ STEP 5: AI Integration
- Gemini API integration
- Financial insights
- Spending recommendations

### ✅ STEP 6: Chatbot
- Financial advice chatbot
- 8 knowledge base topics
- Public endpoint (no login required)

### ✅ STEP 7: Reports & Analytics
- Spending reports
- Monthly trends
- Category analysis
- PDF download & email

---

## 📚 API ENDPOINTS

### Authentication
- `POST /api/auth/signup` - Create account
- `POST /api/auth/login` - Login
- `GET /api/auth/profile` - Get user info
- `PUT /api/auth/update-password` - Change password
- `POST /api/auth/refresh-token` - Refresh JWT

### Transactions
- `GET /api/transactions` - Get all transactions
- `POST /api/transactions` - Add transaction
- `DELETE /api/transactions/:id` - Delete transaction

### Budget
- `GET /api/budget/get` - Get current budget
- `POST /api/budget/set` - Set budget

### Filters
- `GET /api/filters` - Get filtered transactions
- `GET /api/filters/categories` - Get categories

### Reports
- `POST /api/reports/download` - Download PDF
- `POST /api/reports/email` - Send email

### AI
- `GET /api/ai/insights` - Get AI insights

### Chatbot
- `POST /api/chatbot/message` - Send message (public)

### Analytics
- `GET /api/analytics/spending` - Get spending report

---

## 🎓 FOR VIVA PRESENTATION

### Key Points to Explain:
1. **Architecture**: Simple 3-tier (Frontend, Backend, Database)
2. **Authentication**: JWT tokens with refresh mechanism
3. **Budget System**: Simple if-else logic for overspending
4. **Email Service**: Nodemailer with HTML templates
5. **AI Integration**: Gemini API for recommendations
6. **Chatbot**: Pattern matching with knowledge base
7. **Reports**: PDF generation with Recharts visualization

### Code to Show:
- `backend/server.js` - Route registration
- `backend/controllers/budgetController.js` - Budget logic
- `backend/services/budgetService.js` - Overspending check
- `frontend/src/pages/Dashboard_IMPROVED.jsx` - Component integration
- `backend/routes/budgetRoutes.js` - Route definition

### Demo Flow:
1. Sign up new account
2. Add income transaction
3. Add expense transaction
4. Set budget
5. Add expense > budget (trigger email)
6. View filters
7. Get AI insights
8. Chat with chatbot
9. Download report

---

## ✅ VERIFICATION CHECKLIST

Before presenting or deploying:
- [ ] Backend running on port 5000
- [ ] Frontend running on port 3000
- [ ] Database connected
- [ ] Can sign up and login
- [ ] Can add transactions
- [ ] Can set budget
- [ ] Can filter transactions
- [ ] Can get AI insights
- [ ] Can chat with chatbot
- [ ] Can download/email reports
- [ ] No console errors
- [ ] All features working

---

## 📞 SUPPORT

If you encounter any issues:
1. Check the troubleshooting section above
2. Verify all environment variables are set
3. Check console logs for error messages
4. Ensure all dependencies are installed
5. Restart both backend and frontend servers

---

**Happy coding! 🎉**

For detailed information, see:
- `COMPREHENSIVE_BUG_CHECK_REPORT.md` - Full verification report
- `ALL_STEPS_COMPLETE.md` - Feature implementation details
- `PROGRESS_UPDATE.md` - Project progress tracking
