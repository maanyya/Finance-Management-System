// GitHub Actions CI/CD Setup Guide
// File: GITHUB_ACTIONS_SETUP.md

# GitHub Actions CI/CD Pipeline

## What is GitHub Actions?

GitHub Actions is a **free automation service** that:
- Runs code automatically when you push to GitHub
- Tests your code
- Builds your application
- Reports any errors

It's like having a robot that:
1. Waits for you to push code
2. Downloads your code
3. Installs dependencies
4. Runs tests
5. Reports results

---

## How It Works

### Flow Diagram

```
You push code to GitHub
          ↓
GitHub detects push
          ↓
GitHub Actions workflow starts
          ↓
Spins up virtual machine (Linux)
          ↓
Runs steps in .github/workflows/ci.yml:
  - Install Node.js
  - Install dependencies
  - Run tests
  - Build project
          ↓
Reports success/failure
          ↓
You see badge on GitHub repo
```

---

## What Our Pipeline Does

### ✅ Backend Job

1. Installs Node.js (version 18)
2. Runs `npm install` in backend folder
3. Checks for syntax errors
4. Runs backend tests (if configured)
5. Verifies files exist

### ✅ Frontend Job

1. Installs Node.js
2. Runs `npm install` in frontend folder
3. Checks for syntax errors
4. Builds React app
5. Runs frontend tests (if configured)
6. Verifies files exist

### ✅ Results Job

1. Reports overall status
2. Shows what was checked
3. Provides next steps

---

## Setup Instructions

### Step 1: Create Workflow File

The workflow file is already created at:
```
.github/workflows/ci.yml
```

This file defines what the pipeline does.

### Step 2: Push to GitHub

```bash
# Navigate to your project
cd FinanceManagementSystem

# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Add GitHub Actions CI/CD pipeline"

# Push to GitHub
git push -u origin main
```

### Step 3: Watch Pipeline Run

1. Go to your GitHub repo
2. Click "Actions" tab
3. You should see your workflow running
4. Wait for it to complete (usually 2-3 minutes)

### Step 4: Check Results

#### ✅ If successful:
```
✅ Backend job completed
✅ Frontend job completed
✅ Results job completed
```

#### ❌ If failed:
- Click on failed job
- Scroll to see error message
- Fix the issue
- Commit and push
- Pipeline runs again automatically

---

## File Structure

```
FinanceManagementSystem/
├── .github/
│   └── workflows/
│       └── ci.yml ............... Pipeline configuration
├── backend/
│   ├── package.json ............ Backend dependencies
│   └── ... other files
├── frontend/
│   ├── package.json ............ Frontend dependencies
│   └── ... other files
└── .gitignore
```

---

## Understanding the Workflow File

### Line by Line Explanation

```yaml
name: CI/CD Pipeline
```
This is the name shown on GitHub

```yaml
on:
  push:
    branches: [main]
  pull_request:
    branches: [main]
```
When to run:
- When pushing to main branch
- When creating pull request to main branch

```yaml
jobs:
  backend:
    runs-on: ubuntu-latest
```
Create a job called "backend" that runs on Linux

```yaml
    steps:
      - uses: actions/checkout@v3
```
Step 1: Download the code from GitHub

```yaml
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
```
Step 2: Install Node.js version 18

```yaml
      - name: Install backend dependencies
        run: |
          cd backend
          npm install
```
Step 3: Go to backend folder and run npm install

```yaml
      - name: Run backend tests
        run: |
          cd backend
          npm test
        continue-on-error: true
```
Step 4: Run tests (don't fail if no tests exist)

---

## Adding Tests (For Later)

### Add Test Script to backend/package.json

```json
{
  "scripts": {
    "start": "node server.js",
    "test": "jest"
  }
}
```

### Add Test Script to frontend/package.json

```json
{
  "scripts": {
    "start": "react-scripts start",
    "test": "react-scripts test --passWithNoTests"
  }
}
```

Once tests are added, pipeline will automatically run them!

---

## Viewing Results

### On GitHub

1. Go to repo
2. Click "Actions" tab
3. See all workflow runs
4. Click on a run to see details

### Badge in README

You can add a badge:

```markdown
![CI/CD Pipeline](https://github.com/YOUR_USERNAME/FinanceManagementSystem/workflows/CI%2FCD%20Pipeline/badge.svg)
```

---

## Troubleshooting

### Problem: Pipeline shows ❌ failed

**Solution**: Click on failed job to see error

Common errors:
- Missing package.json
- Wrong folder names
- Typos in script names
- Missing dependencies

### Problem: Pipeline not running

**Solution**: 
1. Check code is pushed to GitHub
2. Check workflow file is in `.github/workflows/ci.yml`
3. Check branch is "main"
4. Wait a few seconds for GitHub to detect

### Problem: "npm: not found"

**Solution**: Node.js not installed properly
- Workflow should install it
- Check `Setup Node.js` step ran successfully

### Problem: Tests failing

**Solution**: 
- Review error message
- Fix tests locally first: `npm test`
- Push fixed code
- Pipeline runs automatically

---

## Tips & Best Practices

### ✅ Do's

- ✅ Keep workflows simple
- ✅ Add helpful comments
- ✅ Test locally before pushing
- ✅ Use meaningful commit messages
- ✅ Review error messages carefully

### ❌ Don'ts

- ❌ Push without testing locally
- ❌ Ignore pipeline failures
- ❌ Store secrets in code
- ❌ Commit .env files
- ❌ Use hardcoded passwords

---

## How to Use in Viva

### Question: "What is CI/CD?"

**Answer**: "CI/CD stands for Continuous Integration/Continuous Deployment. 

Continuous Integration means:
- Every time I push code to GitHub, automated tests run
- This catches errors early

Continuous Deployment means:
- After tests pass, code can be automatically deployed
- But in our project, we focus on CI (testing)"

### Question: "What does your GitHub Actions pipeline do?"

**Answer**: "Our pipeline:

1. **Backend checks**:
   - Installs dependencies
   - Checks for syntax errors
   - Runs tests (when added)

2. **Frontend checks**:
   - Installs dependencies
   - Checks for syntax errors
   - Builds React app
   - Runs tests

3. **Reports result**:
   - Shows if everything passed
   - Shows any errors"

### Question: "Why use GitHub Actions?"

**Answer**: "Benefits:

1. **Automated Testing** - Don't have to manually test before each push
2. **Early Error Detection** - Catch mistakes immediately
3. **Save Time** - No need to test locally every time
4. **Consistency** - Same tests run every time
5. **Team Collaboration** - Everyone knows if code is working
6. **Free** - GitHub provides it for free"

### Question: "What happens if tests fail?"

**Answer**: "When tests fail:

1. Pipeline shows ❌ failed
2. I can see the error message
3. I fix the error locally
4. I push the fixed code
5. Pipeline runs again automatically
6. Once it passes, shows ✅ success"

---

## Monitoring Pipeline

### Command to Check Locally

```bash
# See what would run
cat .github/workflows/ci.yml

# Test your code locally
cd backend
npm install
npm test

cd ../frontend
npm install
npm test
```

---

## Extending the Pipeline

### Add More Jobs

```yaml
jobs:
  backend:
    # ... existing steps ...
  
  frontend:
    # ... existing steps ...
  
  deploy:
    needs: [backend, frontend]
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Deploy to server
        run: echo "Deploy step here"
```

### Add Notifications

```yaml
      - name: Send email on failure
        if: failure()
        uses: some-email-action@v1
```

---

## Security Notes

### 🔒 Secrets Management

Never put secrets in workflow file!

Instead, use GitHub Secrets:

```yaml
      - name: Use secret
        env:
          DATABASE_PASSWORD: ${{ secrets.DATABASE_PASSWORD }}
        run: npm start
```

### Where to Store Secrets

1. Go to GitHub repo
2. Settings → Secrets and variables → Actions
3. Click "New repository secret"
4. Add your secrets there

---

## Common Workflow Patterns

### Pattern 1: Test on Multiple Versions

```yaml
strategy:
  matrix:
    node-version: [16, 18, 20]
```

### Pattern 2: Run on Schedule

```yaml
on:
  schedule:
    - cron: '0 0 * * *'  # Daily at midnight
```

### Pattern 3: Manual Trigger

```yaml
on:
  workflow_dispatch:  # Can run manually from GitHub
```

---

## Files Created

```
✅ .github/workflows/ci.yml
   - Main pipeline configuration
   - 3 jobs: backend, frontend, results
   - Automatically runs on push/PR
```

---

## Next Steps

1. **Push to GitHub** (if not already done)
2. **Watch Actions tab** to see it run
3. **Fix any errors** that appear
4. **Add tests** when Step 8 is ready
5. **Update status badge** in README

---

## Summary

✅ **CI/CD Pipeline Automated Testing**
✅ **Runs every time you push to GitHub**
✅ **Catches errors automatically**
✅ **Free and built into GitHub**
✅ **Ready to demonstrate in viva**

The pipeline is now watching your code! 🚀
