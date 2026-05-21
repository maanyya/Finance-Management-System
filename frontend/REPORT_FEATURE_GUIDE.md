// Integration Guide - Nodemailer + PDF
// File: frontend/REPORT_FEATURE_GUIDE.md

# Report Feature Integration Guide

## What Is This?

The Report Feature allows users to:
1. **Download PDF Report** - Download transactions as PDF file
2. **Email Report** - Send PDF report to email

---

## Quick Setup

### Backend Setup

1. **Install dependencies**:
   ```bash
   npm install pdfkit nodemailer
   ```

2. **Create Gmail App Password**:
   - Go to https://myaccount.google.com/security
   - Find "App passwords"
   - Generate password for "Mail"

3. **Update .env**:
   ```env
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASSWORD=xxxx xxxx xxxx xxxx
   ```

4. **Files are already created**:
   - ✅ config/email.js
   - ✅ services/pdfService.js
   - ✅ services/emailService.js
   - ✅ controllers/reportController.js
   - ✅ routes/reportRoutes.js
   - ✅ server.js (updated)

### Frontend Setup

1. **Files already created**:
   - ✅ services/reportApi.js
   - ✅ components/ReportButtons.jsx
   - ✅ components/ReportButtons.css

2. **Add to Dashboard**:
   ```jsx
   import ReportButtons from '../components/ReportButtons';
   
   function Dashboard() {
     return (
       <>
         {/* existing code */}
         <ReportButtons /> {/* Add this */}
         {/* existing code */}
       </>
     );
   }
   ```

---

## File Structure

```
BACKEND:
backend/
├── config/
│   └── email.js .................... ✅ Email setup
├── services/
│   ├── pdfService.js ............... ✅ Generate PDF
│   └── emailService.js ............. ✅ Send email
├── controllers/
│   └── reportController.js ......... ✅ Report logic
├── routes/
│   └── reportRoutes.js ............. ✅ API endpoints
├── server.js ....................... ✅ (updated with routes)
├── NODEMAILER_SETUP.md ............. 📖 Full guide
├── NODEMAILER_QUICK_REFERENCE.md ... 📖 Quick reference
└── .env.example .................... ✅ (has EMAIL vars)

FRONTEND:
frontend/
├── src/
│   ├── services/
│   │   └── reportApi.js ............ ✅ API functions
│   └── components/
│       ├── ReportButtons.jsx ....... ✅ UI component
│       └── ReportButtons.css ....... ✅ Styles
└── REPORT_FEATURE_GUIDE.md ......... 📖 This file
```

---

## API Endpoints

### Download PDF

```
POST /api/reports/download
Header: Authorization: Bearer {token}

Response: PDF file (binary)
Status: 200

Frontend Usage:
const { downloadTransactionReport } = require('../services/reportApi');
await downloadTransactionReport();
```

### Send Email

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
Status: 200

Frontend Usage:
const { sendTransactionReportByEmail } = require('../services/reportApi');
const response = await sendTransactionReportByEmail();
```

---

## Testing Steps

### Step 1: Test Email Configuration

Create `backend/testEmail.js`:

```javascript
require('dotenv').config();
const { transporter } = require('./config/email');

const test = async () => {
  if (!transporter) {
    console.log('❌ Email not configured');
    return;
  }

  try {
    const info = await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject: 'Test Email',
      text: 'If you see this, email works!'
    });
    console.log('✅ Test email sent!');
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
};

test();
```

Run:
```bash
node testEmail.js
```

Check your email inbox!

### Step 2: Test Download PDF

```
1. Login to app
2. Go to Dashboard
3. Click "📥 Download PDF"
4. Wait for download
5. File should be named: finance-report-YYYY-MM-DD.pdf
6. Open PDF and verify:
   - Your name is shown
   - Total income/expense correct
   - All transactions listed
   - Professional formatting
```

### Step 3: Test Send Email

```
1. Login to app
2. Go to Dashboard
3. Click "📧 Send to Email"
4. Wait for "Report sent successfully" message
5. Check your email inbox
6. Email should have subject: "Finance Report - MM/DD/YYYY"
7. Email should have PDF attachment
8. Download and verify PDF
```

### Step 4: Test Error Handling

```
1. Remove EMAIL_USER from .env
2. Try to send email
3. Should see error: "Email feature is not configured"
4. App should NOT crash
5. Can still download PDF
6. Restore EMAIL_USER to .env
```

---

## PDF Report Structure

The PDF contains:

### Header
- Title: "Finance Report"
- User name
- Generated date

### Summary Section
- Total Income: ₹X,XXX.XX
- Total Expense: ₹X,XXX.XX
- Balance: ₹X,XXX.XX

### Transactions Table
| Date | Title | Type | Category | Amount |
|------|-------|------|----------|--------|
| 12/15/2024 | Salary | income | Salary | ₹50000 |
| 12/14/2024 | Groceries | expense | Food | ₹500 |

### Features
- ✅ Multiple pages (12 rows per page)
- ✅ Headers repeat on new pages
- ✅ Professional formatting
- ✅ Ready to print
- ✅ Portable (works on all devices)

---

## Component Usage

### Using ReportButtons Component

```jsx
// In any component (usually Dashboard)
import ReportButtons from '../components/ReportButtons';

function MyComponent() {
  return (
    <div>
      <h1>My Transactions</h1>
      <ReportButtons /> {/* Add report buttons */}
      {/* ... other content ... */}
    </div>
  );
}
```

### ReportButtons Props

The component doesn't require any props. It:
- Automatically gets user's transactions via API
- Shows loading states
- Displays success/error messages
- Handles both PDF download and email sending

### Manual Usage (Advanced)

```jsx
import { downloadTransactionReport, sendTransactionReportByEmail } from '../services/reportApi';

// Download PDF
const handleDownload = async () => {
  try {
    await downloadTransactionReport();
    console.log('✅ Downloaded');
  } catch (error) {
    console.error('❌', error.message);
  }
};

// Send email
const handleSendEmail = async () => {
  try {
    const response = await sendTransactionReportByEmail();
    console.log('✅', response.message);
  } catch (error) {
    console.error('❌', error.message);
  }
};
```

---

## Troubleshooting

### Issue: "Email not sent / timeout"

**Cause**: Email credentials wrong or Gmail blocked connection

**Fix**:
1. Check .env has correct EMAIL_USER and EMAIL_PASSWORD
2. Verify you created App Password (not regular password)
3. Check Gmail hasn't blocked "Less secure apps"
4. Try logging into Gmail from a new device to confirm credentials

### Issue: "PDF is blank"

**Cause**: No transactions or database not responding

**Fix**:
1. Add some transactions first
2. Check backend server is running
3. Verify database connection
4. Check server logs for errors

### Issue: "Authorization failed / 401"

**Cause**: Token expired or not included

**Fix**:
1. Login again (get new token)
2. Check localStorage has 'token' key
3. Verify token not corrupted
4. Check browser console for errors

### Issue: "Network error"

**Cause**: Backend server not running or wrong URL

**Fix**:
1. Start backend: `npm start`
2. Check PORT in .env (default 5000)
3. Verify frontend baseURL matches backend
4. Check network tab in DevTools

### Issue: "ENOTFOUND localhost"

**Cause**: Backend server not running

**Fix**:
```bash
cd backend
npm start
```

### Issue: "Email received but PDF is corrupt"

**Cause**: PDF generation failed partially

**Fix**:
1. Try download instead of email (simpler)
2. Check server logs for PDF generation errors
3. Verify transactions have all required fields
4. Restart backend server

---

## Dependencies Installed

```json
{
  "pdfkit": "^0.13.0",
  "nodemailer": "^6.9.7"
}
```

**pdfkit** - Creates PDF documents
**nodemailer** - Sends emails via SMTP

---

## Security Considerations

### ✅ What We Do Right

1. **App Password** - Not storing Gmail password
2. **Environment Variables** - Credentials in .env, not code
3. **JWT Protected** - Both endpoints require authentication
4. **Graceful Failure** - If email fails, doesn't crash app
5. **User Ownership** - Can only access own data

### ⚠️ Important Notes

1. **Never commit .env** - It's in .gitignore
2. **Never share credentials** - Keep app password private
3. **Use HTTPS in production** - Protects token in transit
4. **Regenerate password if leaked** - Gmail app passwords can be revoked

---

## For Viva Preparation

### Explain What You Added

"I added a report feature that allows users to:
1. Download their transactions as PDF report
2. Email the report to their email address

The PDF includes a summary (total income, expense, balance) and a detailed transaction table. This helps users keep records of their finances."

### Explain How It Works

"The system:
1. Gets all transactions from database
2. Calculates totals
3. Generates PDF using pdfkit library
4. Can either download directly or send via email using Nodemailer
5. Both options are protected by JWT token"

### Explain Security

"Security is maintained by:
1. Using App Password instead of Gmail password
2. Storing credentials in .env file (not in code)
3. Requiring JWT token to access endpoints
4. Each user only sees their own transactions"

### Code to Show in Viva

**PDF Generation**:
```javascript
const pdfBuffer = await generateTransactionPDF(userName, transactions, stats);
```

**Email Sending**:
```javascript
await sendTransactionReport(userEmail, userName, pdfBuffer);
```

**Frontend Usage**:
```jsx
<ReportButtons />
```

---

## Next Steps

After confirming this works:
1. Test with real data
2. Try downloading and emailing
3. Verify PDFs look professional
4. Check emails arrive correctly
5. Ready for viva demo!

---

## Summary

✅ **Added**: Email + PDF report feature
✅ **Frontend**: ReportButtons component (2 buttons)
✅ **Backend**: Report endpoints + services
✅ **Setup**: 3 simple steps (install, app password, .env)
✅ **Testing**: 4 test scenarios provided
✅ **Docs**: Full guides + quick reference
✅ **Security**: Protected with JWT + env variables

Ready to demonstrate! 🚀
