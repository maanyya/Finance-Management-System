// Nodemailer + PDF Setup Guide
// File: backend/NODEMAILER_SETUP.md

# Email + PDF Report Setup Guide

## Overview

This guide shows how to set up email reports in our Finance Management System.

### What We Added

✅ **PDF Generation** - Create beautiful PDF reports of transactions
✅ **Email Sending** - Send reports via email to user
✅ **Download Option** - User can download PDF directly

### Features

1. **PDF Report** - Includes:
   - User name
   - Summary (Total Income, Total Expense, Balance)
   - All transactions with date, title, type, category, amount
   - Professional formatting
   - Multi-page support (12 transactions per page)

2. **Email** - Report sent as attachment

3. **Frontend** - Two buttons: Download PDF or Send Email

---

## Files Created

### Backend Files

- **config/email.js** - Email configuration
- **services/pdfService.js** - PDF generation
- **services/emailService.js** - Email sending
- **controllers/reportController.js** - Report logic
- **routes/reportRoutes.js** - API endpoints

### Frontend Files

- **services/reportApi.js** - API functions
- **components/ReportButtons.jsx** - UI component
- **components/ReportButtons.css** - Styles

---

## ⚙️ STEP 1: Set Up Gmail App Password

### Why App Password?

Gmail doesn't allow regular password for third-party apps. You need to create an "App Password" instead.

### How to Create App Password

1. Go to Google Account: https://myaccount.google.com/
2. Click "Security" in left sidebar
3. Scroll down to "How you sign in to Google"
4. Enable **2-Step Verification** (if not already enabled)
5. Go back to Security → "App passwords"
6. Select:
   - App: "Mail"
   - Device: "Windows PC" (or your device)
7. Click "Generate"
8. Copy the 16-character password (looks like: `xxxx xxxx xxxx xxxx`)

### Example:
```
Original Gmail password: MyPassword123!
App Password: abcd efgh ijkl mnop
```

---

## 📝 STEP 2: Update .env File

### Add Email Variables

Edit `backend/.env`:

```env
# Email Configuration
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=abcd efgh ijkl mnop
```

### Important Notes

⚠️ **Don't use regular Gmail password!**
⚠️ **Include spaces in app password as-is**
⚠️ **Never commit .env to GitHub**
⚠️ **Keep credentials private**

### Example .env

```env
# Database
DB_NAME=finance_db
DB_USER=root
DB_PASSWORD=password
DB_HOST=localhost

# Server
PORT=5000
JWT_SECRET=my_secret_key_2024

# Firebase (optional)
FIREBASE_PROJECT_ID=
FIREBASE_PRIVATE_KEY=
FIREBASE_CLIENT_EMAIL=

# Email (new!)
EMAIL_USER=yourname@gmail.com
EMAIL_PASSWORD=xxxx xxxx xxxx xxxx
```

---

## 🚀 STEP 3: Install Dependencies

```bash
npm install pdfkit nodemailer
```

### What These Do

- **pdfkit** - Generate PDF files
- **nodemailer** - Send emails

---

## 📱 STEP 4: Test Email Configuration

### Create Test Script

Create `backend/testEmail.js`:

```javascript
require('dotenv').config();
const { transporter } = require('./config/email');

const testEmail = async () => {
  if (!transporter) {
    console.log('❌ Email transporter not initialized');
    return;
  }

  try {
    const info = await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER, // Send to yourself
      subject: 'Test Email from Finance App',
      text: 'If you see this, email is working!'
    });

    console.log('✅ Email sent! Message ID:', info.messageId);
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
};

testEmail();
```

### Run Test

```bash
node testEmail.js
```

### Check Email

Check your Gmail inbox. You should receive the test email.

---

## 🎨 STEP 5: Use Report Feature in Frontend

### Add to Dashboard

In `frontend/src/pages/Dashboard.jsx`:

```jsx
import ReportButtons from '../components/ReportButtons';

function Dashboard() {
  return (
    <div className="dashboard">
      {/* ... existing code ... */}
      
      {/* Add report buttons */}
      <ReportButtons />
      
      {/* ... transactions list ... */}
    </div>
  );
}
```

---

## 🧪 STEP 6: Test Full Feature

### Test 1: Download PDF

```
1. Login to dashboard
2. Click "📥 Download PDF"
3. File should download to your computer
4. Open PDF in Adobe Reader or web browser
5. Verify it shows:
   - Your name
   - Total income, expense, balance
   - All your transactions
```

### Test 2: Send Email

```
1. Login to dashboard
2. Click "📧 Send to Email"
3. Wait for "✅ Report sent successfully"
4. Check your email inbox
5. Should have email with PDF attachment
6. Download and open the PDF
```

### Test 3: Error Handling

```
1. Remove EMAIL_USER from .env
2. Try sending email
3. Should see message: "Email feature is not configured"
4. Feature should gracefully fail (not crash app)
```

---

## 🐛 Troubleshooting

### Problem: "Invalid login credentials"

**Cause**: Wrong email or app password

**Solution**:
1. Verify email is correct
2. Verify you're using App Password, not regular password
3. Check for extra spaces

### Problem: "Less secure app access"

**Cause**: Gmail blocked the connection

**Solution**:
1. Go to https://myaccount.google.com/apppasswords
2. Create new app password (Gmail)
3. Update .env file

### Problem: "Email not received"

**Cause**: Could be spam folder or email disabled

**Solution**:
1. Check Gmail spam folder
2. Verify EMAIL_USER and EMAIL_PASSWORD in .env
3. Check server logs for errors

### Problem: "PDF is blank or incomplete"

**Cause**: Transactions not loading properly

**Solution**:
1. Verify transactions exist in database
2. Check server logs for errors
3. Try downloading PDF first (simpler than email)

---

## 📚 API Endpoints

### Download PDF

```
POST /api/reports/download
Header: Authorization: Bearer {token}

Response: PDF file (binary)
```

### Send by Email

```
POST /api/reports/email
Header: Authorization: Bearer {token}

Response:
{
  "message": "Report sent successfully to user@email.com",
  "stats": {
    "totalIncome": 10000,
    "totalExpense": 5000,
    "balance": 5000
  }
}
```

---

## 💡 How It Works (Simple Explanation)

### Download PDF Flow

```
1. User clicks "Download PDF"
2. Frontend calls GET /api/reports/download
3. Backend:
   - Fetches all transactions from database
   - Calculates total income/expense
   - Generates PDF using pdfkit
   - Returns PDF as file
4. Browser downloads file
5. User can open PDF
```

### Email Flow

```
1. User clicks "Send Email"
2. Frontend calls POST /api/reports/email
3. Backend:
   - Fetches transactions
   - Generates PDF
   - Prepares email with PDF attachment
   - Sends email via Gmail
4. Email arrives in user's inbox
5. User can download PDF from email
```

---

## 🔒 Security Notes

1. **Credentials in .env** - App password protected by .gitignore
2. **Protected routes** - Both endpoints require JWT token
3. **User ownership** - Users can only see their own transactions
4. **Graceful failure** - If email not configured, doesn't crash app

---

## 📝 Example Usage in Code

### Backend - Generate PDF

```javascript
const { generateTransactionPDF } = require('./services/pdfService');

const pdfBuffer = await generateTransactionPDF(
  'John Doe',
  transactions,
  { totalIncome: 10000, totalExpense: 5000, balance: 5000 }
);

// pdfBuffer can now be:
// 1. Sent as download: res.send(pdfBuffer)
// 2. Attached to email
// 3. Saved to file system
```

### Backend - Send Email

```javascript
const { sendTransactionReport } = require('./services/emailService');

await sendTransactionReport(
  'user@email.com',
  'John Doe',
  pdfBuffer
);
```

### Frontend - Download PDF

```javascript
import { downloadTransactionReport } from '../services/reportApi';

await downloadTransactionReport();
// PDF automatically downloads
```

### Frontend - Send Email

```javascript
import { sendTransactionReportByEmail } from '../services/reportApi';

const response = await sendTransactionReportByEmail();
console.log(response.message); // "Report sent to user@email.com"
```

---

## ✅ Checklist

- [ ] Created Gmail App Password
- [ ] Updated .env with EMAIL_USER and EMAIL_PASSWORD
- [ ] Ran `npm install pdfkit nodemailer`
- [ ] Files created:
  - [ ] config/email.js
  - [ ] services/pdfService.js
  - [ ] services/emailService.js
  - [ ] controllers/reportController.js
  - [ ] routes/reportRoutes.js
  - [ ] services/reportApi.js
  - [ ] components/ReportButtons.jsx
  - [ ] components/ReportButtons.css
- [ ] Updated server.js with report routes
- [ ] Added ReportButtons to Dashboard
- [ ] Tested PDF download
- [ ] Tested email sending
- [ ] Verified PDF looks good
- [ ] Verified email arrives

---

## For Viva - Be Ready to Explain

### Question: "How do you generate PDF reports?"

**Answer**: "We use pdfkit library which creates PDF documents. It allows us to:
1. Add text and formatting (fonts, sizes, colors)
2. Create tables for transaction data
3. Calculate positions and layouts
4. Return as buffer (bytes) that can be downloaded or emailed"

### Question: "How is email sent securely?"

**Answer**: "We use Nodemailer with Gmail's App Password:
1. App Password is different from Gmail password
2. Stored in .env file (not in code)
3. .env is in .gitignore so not committed to GitHub
4. Credentials only exist on server"

### Question: "What if email fails?"

**Answer**: "We have graceful degradation:
1. Check if transporter initialized
2. If email credentials missing, log warning
3. Functions return false/null instead of crashing
4. User can download PDF as alternative"

### Question: "Why put report generation in backend?"

**Answer**: "Backend is more secure:
1. Database access - frontend can't query database directly
2. Credentials - email credentials stay on server
3. Performance - server can handle PDF generation
4. Security - prevents exposing user data to frontend"

---

All ready to use! 🎉

For issues or questions, check troubleshooting section above.
