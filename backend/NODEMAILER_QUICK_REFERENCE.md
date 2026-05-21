// Quick Reference - Report Feature
// File: backend/NODEMAILER_QUICK_REFERENCE.md

# Email & PDF Report - Quick Reference

## What Was Added?

✅ Two new API endpoints:
- `POST /api/reports/download` - Download PDF
- `POST /api/reports/email` - Send report by email

✅ Two new React components:
- `ReportButtons.jsx` - UI buttons
- `reportApi.js` - API functions

---

## Setup (3 Steps)

### 1. Gmail App Password

1. Go to https://myaccount.google.com/security
2. Enable 2-Step Verification
3. Create App Password for "Mail"
4. Copy 16-character password

### 2. Update .env

```env
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=xxxx xxxx xxxx xxxx
```

### 3. Install & Test

```bash
npm install pdfkit nodemailer
node testEmail.js
```

---

## Files Structure

```
Backend:
├── config/email.js ..................... Email setup
├── services/
│   ├── pdfService.js .................. Generate PDF
│   └── emailService.js ................ Send email
├── controllers/reportController.js .... Business logic
└── routes/reportRoutes.js ............. API routes

Frontend:
├── services/reportApi.js .............. API calls
└── components/
    ├── ReportButtons.jsx .............. UI component
    └── ReportButtons.css .............. Styles
```

---

## How to Use

### In Dashboard.jsx

```jsx
import ReportButtons from '../components/ReportButtons';

function Dashboard() {
  return (
    <>
      <h1>Dashboard</h1>
      <ReportButtons /> {/* Add this line */}
      {/* ... rest of dashboard ... */}
    </>
  );
}
```

---

## Testing

### Test Download
```
1. Click "📥 Download PDF"
2. File should download
3. Open PDF in reader
4. Verify transactions shown
```

### Test Email
```
1. Click "📧 Send to Email"
2. Check email inbox
3. Open email attachment (PDF)
4. Verify report looks good
```

---

## PDF Report Contains

- ✅ User name
- ✅ Generated date
- ✅ Total income
- ✅ Total expense
- ✅ Balance
- ✅ All transactions (date, title, type, category, amount)
- ✅ Multi-page support

---

## Error Messages

| Error | Cause | Solution |
|-------|-------|----------|
| "Invalid credentials" | Wrong app password | Regenerate app password |
| "Email not sent" | Email not configured | Check .env file |
| "Permission denied" | Gmail blocked app | Enable less secure apps |
| "PDF is blank" | No transactions | Add transactions first |

---

## API Responses

### Download PDF
```
Status: 200
Body: Binary PDF file
```

### Send Email
```
Status: 200
Body: {
  "message": "Report sent to user@email.com",
  "stats": {
    "totalIncome": 10000,
    "totalExpense": 5000,
    "balance": 5000
  }
}
```

---

## Code Examples

### Generate PDF in Backend

```javascript
const { generateTransactionPDF } = require('./services/pdfService');

const pdfBuffer = await generateTransactionPDF(
  userName,
  transactions,
  { totalIncome: 10000, totalExpense: 5000, balance: 5000 }
);
```

### Download in Frontend

```javascript
import { downloadTransactionReport } from '../services/reportApi';

await downloadTransactionReport();
```

### Email in Frontend

```javascript
import { sendTransactionReportByEmail } from '../services/reportApi';

const response = await sendTransactionReportByEmail();
console.log(response.message);
```

---

## Dependencies

```json
{
  "pdfkit": "0.13.0",
  "nodemailer": "6.9.7"
}
```

---

## Security

✅ Credentials in .env (not in code)
✅ App password (not Gmail password)
✅ Protected routes (JWT required)
✅ User ownership (can only access own data)
✅ Graceful failure (doesn't crash if email disabled)

---

## Troubleshooting Commands

### Check if email is configured
```bash
node -e "require('dotenv').config(); console.log(process.env.EMAIL_USER)"
```

### Test email sending
```bash
node testEmail.js
```

### View server logs
```bash
npm start
```

---

## Common Questions

**Q: Why App Password instead of Gmail password?**
A: Gmail blocks regular passwords for third-party apps. App Password is safer and only for this app.

**Q: Where is .env file?**
A: In backend folder. It's ignored by git (in .gitignore).

**Q: Can users see other users' reports?**
A: No. Reports are protected by JWT token. Each user only sees their own data.

**Q: What if email fails?**
A: Users can still download PDF. Email is optional feature.

---

That's it! Ready to demo in viva. 🚀
