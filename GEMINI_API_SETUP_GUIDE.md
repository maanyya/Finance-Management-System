# 🔑 GEMINI API SETUP GUIDE

**Date**: May 11, 2026  
**Status**: ✅ **COMPLETE SETUP INSTRUCTIONS**  

---

## 🐛 CURRENT ISSUE

Your Gemini API key is **invalid or doesn't have access** to the models. The error shows:

```
[404 Not Found] models/gemini-1.5-flash is not found for API version v1beta
```

This means:
- ❌ API key is invalid
- ❌ API key doesn't have proper permissions
- ❌ API key hasn't been activated

---

## ✅ SOLUTION: GET A VALID GEMINI API KEY

### Step 1: Go to Google AI Studio
1. Open your browser
2. Go to: **https://aistudio.google.com/app/apikey**
3. Or visit: **https://ai.dev** and click "Get API Key"

### Step 2: Create API Key
1. Click **"Create API Key"** button
2. Select **"Create API key in new project"**
3. Wait for the key to be generated
4. **Copy the API key** (it will only show once!)

### Step 3: Update Your .env File
1. Open: `backend/.env`
2. Find the line: `GEMINI_API_KEY=AIzaSyCB6EJsIBkThoY-wNH4t4dR9uEW-msCmkk`
3. Replace with your new key:
   ```
   GEMINI_API_KEY=your_new_api_key_here
   ```
4. Save the file

### Step 4: Restart Backend
```bash
cd backend
npm run dev
```

---

## 🔍 VERIFY YOUR API KEY

### Check if Key is Valid
1. Go to: https://aistudio.google.com/app/apikey
2. You should see your API key listed
3. If you see it, the key is valid

### Test the Key
After updating .env and restarting:
1. Go to frontend: `http://localhost:3000`
2. Login
3. Add some transactions
4. Go to "AI Insights" page
5. Click "Get Insights"
6. Should see **AI-generated insights** (not fallback)

---

## ⚠️ IMPORTANT NOTES

### API Key Restrictions
- **Free Tier**: 5 requests per minute, 25 requests per day
- **Paid Tier**: Higher limits (requires payment)

### API Key Security
- ⚠️ **NEVER** share your API key publicly
- ⚠️ **NEVER** commit it to GitHub
- ✅ Keep it in `.env` file only
- ✅ Add `.env` to `.gitignore`

### If Key Stops Working
- Check if you've exceeded rate limits
- Create a new key from AI Studio
- Update `.env` with new key
- Restart backend

---

## 🎯 STEP-BY-STEP SETUP

### For Complete Beginners

#### Step 1: Open AI Studio
```
1. Open browser
2. Go to: https://aistudio.google.com/app/apikey
3. Login with your Google account
```

#### Step 2: Create Key
```
1. Click "Create API Key" button
2. Click "Create API key in new project"
3. Wait for key to generate
4. Copy the key (long string starting with "AIza...")
```

#### Step 3: Update .env
```
1. Open: p:\FinanceManagementSystem\backend\.env
2. Find: GEMINI_API_KEY=AIzaSyCB6EJsIBkThoY-wNH4t4dR9uEW-msCmkk
3. Replace with your key: GEMINI_API_KEY=your_new_key_here
4. Save file (Ctrl+S)
```

#### Step 4: Restart Backend
```
1. Stop backend (Ctrl+C in terminal)
2. Run: npm run dev
3. Wait for "Server running on port 5000"
```

#### Step 5: Test
```
1. Go to: http://localhost:3000
2. Login
3. Add transactions
4. Go to AI Insights
5. Click "Get Insights"
6. Should see AI recommendations!
```

---

## 🔧 TROUBLESHOOTING

### Issue: Still Getting 404 Error
**Solution**:
1. Verify API key is correct (copy-paste again)
2. Make sure there are no extra spaces
3. Restart backend: `npm run dev`
4. Check console for error message

### Issue: "Invalid API Key"
**Solution**:
1. Go to AI Studio: https://aistudio.google.com/app/apikey
2. Delete old key
3. Create new key
4. Update .env with new key
5. Restart backend

### Issue: Rate Limit Exceeded
**Solution**:
1. Wait a few minutes
2. Or upgrade to paid tier
3. Or use fallback insights (already working)

### Issue: Key Not Working After Update
**Solution**:
1. Make sure you saved .env file
2. Make sure backend is restarted
3. Check for typos in key
4. Try creating new key

---

## 📊 WHAT HAPPENS AFTER FIX

### Before (Fallback Mode)
```
Gemini API unavailable, using fallback insights
→ Shows generic recommendations
→ No AI analysis
```

### After (Real AI Mode)
```
Gemini API working
→ Shows personalized AI insights
→ Analyzes your spending patterns
→ Gives specific recommendations
```

---

## 🎯 EXPECTED RESULT

After setting up correctly, you should see:

### In Console
```
✅ Firebase Admin initialized successfully
✅ Email transporter initialized successfully
Database connected and tables synced
Server running on port 5000
```

### In Frontend (AI Insights Page)
```
📊 **Financial Insights**

✅ **Good News!** You have a positive balance of ₹15,000.

💰 **Excellent Savings Rate:** You're saving 30% of your income.

🏆 **Top Spending Category:** Food (₹8,000)

✅ **Budget Status:** You're using 70% of your budget.

💡 **Recommendations:**
1. Track all your expenses regularly
2. Set realistic monthly budgets
3. Review spending by category monthly
4. Build an emergency fund
5. Reduce unnecessary subscriptions
```

---

## 📝 QUICK REFERENCE

### API Key Location
- **Get Key**: https://aistudio.google.com/app/apikey
- **Update File**: `backend/.env`
- **Key Format**: Starts with "AIza..."

### Files to Update
```
backend/.env
GEMINI_API_KEY=your_new_key_here
```

### Restart Command
```bash
cd backend
npm run dev
```

### Test URL
```
http://localhost:3000/ai-insights
```

---

## ✅ VERIFICATION CHECKLIST

- [ ] Opened https://aistudio.google.com/app/apikey
- [ ] Created new API key
- [ ] Copied the key
- [ ] Updated backend/.env with new key
- [ ] Saved .env file
- [ ] Restarted backend (npm run dev)
- [ ] Logged into frontend
- [ ] Added transactions
- [ ] Went to AI Insights page
- [ ] Clicked "Get Insights"
- [ ] Saw AI recommendations (not fallback)

---

## 🎉 SUCCESS INDICATORS

✅ **Console shows no errors**  
✅ **AI Insights page loads**  
✅ **Recommendations are personalized**  
✅ **No "fallback insights" message**  
✅ **Insights mention your specific data**  

---

## 📞 SUPPORT

### If Still Not Working
1. Check API key is correct
2. Verify .env file is saved
3. Restart backend completely
4. Check browser console for errors
5. Try creating new API key

### Alternative: Use Fallback
- If you can't get API key working
- Fallback insights still work
- Shows generic recommendations
- No AI analysis, but still helpful

---

## 🚀 NEXT STEPS

1. **Get API Key**: https://aistudio.google.com/app/apikey
2. **Update .env**: Replace GEMINI_API_KEY value
3. **Restart Backend**: `npm run dev`
4. **Test**: Go to AI Insights page
5. **Verify**: Should see AI recommendations

---

**Status**: ✅ **READY TO SETUP**  
**Time Required**: 5 minutes  
**Difficulty**: Easy  

---

## 💡 TIPS

- ✅ Use your personal Google account
- ✅ Keep API key secret
- ✅ Don't share key with anyone
- ✅ Store in .env only
- ✅ Create new key if compromised

---

**Follow these steps and your AI Insights will work perfectly! 🎉**
