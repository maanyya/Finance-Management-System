# 📋 Manual Setup Checklist - What You Need to Configure

## 🎯 Overview

This document lists **all manual setup** required to run the Finance Management System on your own machine.

---

## ✅ Pre-Requisites (Install First)

### Required Software

- [ ] **Node.js** (v14+) - Download from [nodejs.org](https://nodejs.org)
- [ ] **MySQL Server** (v5.7+) - Download from [mysql.com](https://www.mysql.com/downloads/)
- [ ] **Git** - Download from [git-scm.com](https://git-scm.com)
- [ ] **VS Code** (Optional but recommended) - Download from [code.visualstudio.com](https://code.visualstudio.com)

**Verify Installation:**

```bash
node --version        # Should show v14+
npm --version         # Should show v6+
mysql --version       # Should show v5.7+
git --version         # Should show v2+
```

---

## 🔧 Backend Setup (Backend Folder)

### 1. Install Dependencies

```bash
cd backend
npm install
```

**What it does:** Downloads all packages listed in package.json
**Time:** 2-5 minutes
**Status:** ❌ Currently failing - see [Fix npm Install](#fix-npm-install) below

### 2. Create .env File

**Location:** `backend/.env`

**Create new file with:**

```env
# Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=finance_management

# JWT Configuration
JWT_SECRET=your_secret_key_here_make_it_long_random_string
JWT_EXPIRY=1d

# Email Configuration (Optional - for email reports)
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_password_from_gmail
EMAIL_FROM=noreply@financeman.com

# Firebase Configuration (Optional - for cloud backup)
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_PRIVATE_KEY=your_private_key
FIREBASE_CLIENT_EMAIL=your_email@project.iam.gserviceaccount.com
```

**Where to get values:**

- `DB_HOST`: Usually `localhost`
- `DB_USER`: Your MySQL username (default: `root`)
- `DB_PASSWORD`: Your MySQL password (what you set during install)
- `DB_NAME`: Name for your database (we'll create it)
- `JWT_SECRET`: Any random long string, e.g., `abc123xyz789...`
- `EMAIL_USER`: Gmail address (if using email feature)
- `EMAIL_PASSWORD`: Gmail App Password (not regular password - get from Google Account)
- `FIREBASE_*`: Your Firebase project credentials (if using Firebase)

### 3. Create MySQL Database

**Open MySQL Command Line or MySQL Workbench:**

```sql
CREATE DATABASE finance_management;
```

**Or in MySQL Workbench:**

1. Right-click on "Databases"
2. Click "Create Database"
3. Enter name: `finance_management`
4. Click Apply

### 4. Initialize Database Tables

**Sequelize will auto-create tables when you start the server:**

```bash
cd backend
npm start
```

**Check if tables created:**

- Tables should appear in MySQL under `finance_management` database:
  - `Users` table
  - `Transactions` table
  - `SequelizeMeta` table (auto-created)

### 5. Configure Email (Optional)

**If you want email reports to work:**

1. **Enable 2-Factor Authentication on Google Account:**
   - Go to [myaccount.google.com/security](https://myaccount.google.com/security)
   - Enable "2-Step Verification"

2. **Generate App Password:**
   - Go to [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords)
   - Select "Mail" and "Windows Computer"
   - Copy the 16-character password
   - Paste into `.env` as `EMAIL_PASSWORD`

3. **Update .env:**
   ```env
   EMAIL_USER=your_gmail@gmail.com
   EMAIL_PASSWORD=xxxx xxxx xxxx xxxx
   EMAIL_FROM=noreply@financeman.com
   ```

### 6. Configure Firebase (Optional)

**If you want cloud backup to work:**

1. **Create Firebase Project:**
   - Go to [console.firebase.google.com](https://console.firebase.google.com)
   - Click "Add project"
   - Enter project name: `finance-management`
   - Click "Continue" → "Continue" → "Create project"

2. **Download Service Account Key:**
   - Click ⚙️ (Settings) → "Project settings"
   - Go to "Service accounts" tab
   - Click "Generate new private key"
   - Save `JSON` file

3. **Extract values from JSON file:**

   ```json
   {
     "project_id": "your_project_id",
     "private_key": "-----BEGIN RSA PRIVATE KEY-----\n....\n-----END RSA PRIVATE KEY-----\n",
     "client_email": "firebase-adminsdk-xxx@your_project_id.iam.gserviceaccount.com"
   }
   ```

4. **Update .env:**
   ```env
   FIREBASE_PROJECT_ID=your_project_id
   FIREBASE_PRIVATE_KEY=your_private_key
   FIREBASE_CLIENT_EMAIL=your_email@project.iam.gserviceaccount.com
   ```

---

## 🎨 Frontend Setup (Frontend Folder)

### 1. Install Dependencies

```bash
cd frontend
npm install
```

**What it does:** Downloads React and all packages
**Time:** 2-5 minutes

### 2. Create .env File

**Location:** `frontend/.env`

**Create new file with:**

```env
REACT_APP_API_URL=http://localhost:5000
REACT_APP_ENV=development
```

**Where to get values:**

- `REACT_APP_API_URL`: Backend server URL (default: `http://localhost:5000`)
- `REACT_APP_ENV`: Environment type (`development` or `production`)

### 3. Verify API Service Configuration

**File:** `frontend/src/services/api.js`

**Check that it has:**

```javascript
const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";
```

This should match your backend URL.

---

## 🚀 Running the Project

### Start Backend Server

```bash
cd backend
npm start
```

**Should show:**

```
Server running on port 5000
Database connected
```

### Start Frontend (in new terminal)

```bash
cd frontend
npm start
```

**Should open browser to:**

```
http://localhost:3000
```

### Run Tests

```bash
cd backend
npm test          # Run 17 tests
```

---

## 🔧 Fix npm Install Issue (Current Problem)

**Error:** npm install failed with permission errors

**Solution 1: Clear npm cache**

```bash
npm cache clean --force
```

**Solution 2: Delete node_modules and lock file**

```bash
cd backend
rm -r node_modules          # Or delete folder manually
rm package-lock.json        # Or delete file manually
npm install
```

**Solution 3: Run as Administrator**

- Right-click PowerShell
- Select "Run as administrator"
- Try `npm install` again

**Solution 4: Use WSL (Windows Subsystem for Linux)**

```bash
wsl
cd /mnt/p/FinanceManagementSystem/backend
npm install
```

---

## 📝 GitHub Setup (For CI/CD)

### 1. Connect to GitHub (Optional - if not already done)

```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@gmail.com"
```

### 2. GitHub Actions Already Configured

**File:** `.github/workflows/ci.yml`

**It automatically:**

- Runs on every push to main branch
- Installs dependencies
- Runs tests (17 validation tests)
- Shows results ✅ or ❌

**No manual setup needed** - just push code to GitHub

### 3. (Optional) Deploy to Cloud

**If deploying to Azure/Heroku/Vercel:**

- Add cloud credentials to GitHub Secrets
- Update workflow file with deployment steps
- See [GITHUB_ACTIONS_DEPLOYMENT.md](GITHUB_ACTIONS_DEPLOYMENT.md)

---

## ✅ Post-Setup Verification

### Checklist After Setup

- [ ] Node.js and npm installed
- [ ] MySQL installed and running
- [ ] Database `finance_management` created
- [ ] Backend `.env` file created with all values
- [ ] Frontend `.env` file created with API URL
- [ ] Backend `npm install` successful
- [ ] Frontend `npm install` successful
- [ ] Backend starts without errors (`npm start`)
- [ ] Frontend starts and opens browser
- [ ] Can see login page in browser
- [ ] Can signup and login
- [ ] Can add transactions
- [ ] Tests pass (`npm test` in backend)

### Test Signup Flow

1. **Open browser:** `http://localhost:3000`
2. **Click "Sign Up"**
3. **Enter test data:**
   - Email: `test@example.com`
   - Password: `Test@123`
4. **Click Sign Up**
5. **Should see:** "Login successful" or dashboard

### Test Dashboard

1. **Add Transaction:**
   - Type: Income/Expense
   - Amount: 1000
   - Description: Test
2. **Click Add**
3. **Should see:** Transaction appears in list

### Test Email (if configured)

1. **Click "Send Report"** button
2. **Check email inbox** (or spam folder)
3. **Should see:** PDF attachment

---

## 🆘 Troubleshooting

### Backend Won't Start

**Error:** `Cannot find module 'express'`

- **Solution:** Run `npm install` in backend folder

**Error:** `Connection refused 127.0.0.1:3306`

- **Solution:** MySQL not running
  - Windows: Start "MySQL80" from Services
  - Mac: Check System Preferences → MySQL
  - Linux: `sudo systemctl start mysql`

**Error:** `ER_ACCESS_DENIED_FOR_USER`

- **Solution:** Wrong database password in `.env`
  - Check MySQL root password
  - Update `.env` with correct password

### Frontend Won't Start

**Error:** `Port 3000 already in use`

- **Solution 1:** Kill process using port 3000
  ```bash
  netstat -ano | findstr :3000
  taskkill /PID <PID> /F
  ```
- **Solution 2:** Use different port
  ```bash
  PORT=3001 npm start
  ```

### Email Not Working

**Error:** `Invalid login: 535-5.7.8 Username and password not accepted`

- **Solution:** You used Gmail password instead of App Password
  - Generate new App Password (see [Configure Email](#5-configure-email-optional))
  - Firebase might need different email configuration

### Tests Failing

**Error:** `ECONNREFUSED` - Cannot connect to database

- **Solution:**
  - Ensure MySQL is running
  - Check `.env` database credentials
  - Run database migrations if needed

---

## 📋 Quick Reference - What Goes Where

| Item              | Location             | Type                        |
| ----------------- | -------------------- | --------------------------- |
| Database Password | `backend/.env`       | Manual                      |
| JWT Secret        | `backend/.env`       | Manual (any random string)  |
| Gmail Config      | `backend/.env`       | Manual (if using email)     |
| Firebase Keys     | `backend/.env`       | Manual (if using Firebase)  |
| API URL           | `frontend/.env`      | Manual (set to backend URL) |
| Database Tables   | MySQL                | Auto (created on first run) |
| Dependencies      | node_modules/        | Auto (run npm install)      |
| GitHub Actions    | `.github/workflows/` | Already configured          |

---

## 🎯 Setup Time Estimate

| Task                              | Time            |
| --------------------------------- | --------------- |
| Install Node.js, MySQL, Git       | 10 minutes      |
| Create MySQL database             | 2 minutes       |
| Backend npm install               | 3 minutes       |
| Frontend npm install              | 3 minutes       |
| Create `.env` files               | 5 minutes       |
| Configure email (optional)        | 5 minutes       |
| Configure Firebase (optional)     | 10 minutes      |
| **Total (minimal setup)**         | **~20 minutes** |
| **Total (with email + Firebase)** | **~40 minutes** |

---

## ✨ After Everything is Setup

### Daily Development Workflow

```bash
# Terminal 1 - Backend
cd backend
npm start          # Runs on http://localhost:5000

# Terminal 2 - Frontend
cd frontend
npm start          # Runs on http://localhost:3000

# Terminal 3 - Tests (optional)
cd backend
npm test           # Watch mode for tests
```

### Making Changes

- Edit code in VS Code
- Changes auto-reload (hot reload enabled)
- Check console for errors
- Refresh browser if needed

### Before Submitting

```bash
cd backend
npm test           # All tests should pass ✅
```

---

## 🎓 For Viva Demonstration

**Have ready on your laptop:**

1. MySQL running
2. Backend running on port 5000
3. Frontend running on port 3000
4. All `.env` files configured
5. Database populated with test data

**Don't need to setup:**

- GitHub Actions (runs on GitHub automatically)
- Firebase backup (optional feature)
- Email (optional feature, you can skip if not configured)

---

## 📞 Need Help?

**Issue:** npm install fails
→ Try Solution 2 or 3 in [Fix npm Install](#-fix-npm-install-issue-current-problem)

**Issue:** Can't connect to database
→ Check MySQL is running and password is correct in `.env`

**Issue:** Forgot MySQL password
→ Reset MySQL root password (search: "reset mysql root password windows")

**Issue:** Can't generate Google App Password
→ Enable 2-factor authentication first on your Google Account

---

## 🎉 Once Setup is Complete

✅ Project is ready to:

- Run and test
- Demonstrate to others
- Submit to teacher
- Use for viva presentation
- Deploy to cloud (optional)

**Good luck! You've got this! 🚀**
