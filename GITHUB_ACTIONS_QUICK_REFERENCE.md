// GitHub Actions Quick Reference
// File: GITHUB_ACTIONS_QUICK_REFERENCE.md

# GitHub Actions - Quick Reference

## What is it?

Automated testing on GitHub. Every time you push code, GitHub automatically:
- Installs dependencies
- Runs tests
- Builds your app
- Shows results

---

## Setup (3 Steps)

### 1. File Already Created

✅ `.github/workflows/ci.yml` - Done!

### 2. Push to GitHub

```bash
git add .
git commit -m "Add GitHub Actions pipeline"
git push
```

### 3. Watch It Run

1. Go to GitHub repo
2. Click "Actions" tab
3. See pipeline running
4. Wait for completion

---

## Pipeline Structure

```
START
  ↓
Backend Job (Parallel)
  - Install Node.js
  - npm install
  - Check syntax
  - Run tests
  ↓
Frontend Job (Parallel)
  - Install Node.js
  - npm install
  - Build React
  - Run tests
  ↓
Results Job (Sequential)
  - Report status
  - Show summary
  ↓
END
```

---

## What's Checked

| Check | What | Status |
|-------|------|--------|
| Node Setup | Installs Node.js 18 | ✅ |
| Backend Install | npm install in backend | ✅ |
| Frontend Install | npm install in frontend | ✅ |
| Syntax Check | Looks for code errors | ✅ |
| Build | Builds React app | ✅ |
| Tests | Runs unit tests (if exist) | ⏳ (Step 8) |

---

## Workflow File Breakdown

```yaml
name: CI/CD Pipeline
# Name shown on GitHub

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]
# When to run: on push or PR to main

jobs:
  backend:
    runs-on: ubuntu-latest
    # Run backend job on Linux
    
    steps:
      - uses: actions/checkout@v3
      # Download code from GitHub
      
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      # Install Node.js 18
      
      - run: cd backend && npm install
      # Install dependencies
      
      - run: cd backend && npm test
      # Run tests (with error handling)
```

---

## Viewing Results

### On GitHub

```
Repo → Actions tab → Click run → See results
```

### Status Indicator

| Indicator | Meaning |
|-----------|---------|
| ✅ | All checks passed |
| ❌ | One or more checks failed |
| ⏳ | Still running |
| ⊘ | Cancelled |

---

## Debugging Failures

### Step 1: Click Failed Run

Go to Actions tab → click the failed workflow

### Step 2: Find Error

Click on failed job → scroll to see error message

### Step 3: Fix Locally

```bash
# Reproduce the error locally
cd backend
npm install
# Check what went wrong
```

### Step 4: Push Fix

```bash
git add .
git commit -m "Fix: resolve npm install issue"
git push
# Pipeline runs automatically
```

---

## Environment

The pipeline runs on:
- **OS**: Ubuntu (Linux)
- **Node.js**: Version 18
- **RAM**: 7GB
- **CPU**: 2 cores
- **Free**: Yes! Unlimited for public repos

---

## File Location

```
FinanceManagementSystem/
└── .github/
    └── workflows/
        └── ci.yml ← This file runs the pipeline
```

---

## GitHub URL

After pushing to GitHub:
```
https://github.com/YOUR_USERNAME/FinanceManagementSystem/actions
```

---

## Logs & Monitoring

### See Real-time Logs

While pipeline running:
1. Go to Actions tab
2. Click the running workflow
3. See live output

### Download Logs

After pipeline finishes:
1. Click workflow
2. Scroll to bottom
3. Download artifacts (if any)

---

## Commands in Workflow

| Command | What It Does |
|---------|------|
| `cd backend` | Change to backend folder |
| `npm install` | Install dependencies |
| `npm test` | Run tests |
| `npm start` | Start server |
| `echo "Text"` | Print text |

---

## Artifacts & Storage

### Generated Files

The pipeline generates temporary files in the virtual machine but:
- ❌ NOT stored permanently
- ✅ Can be uploaded as artifacts (advanced)
- ✅ See logs in GitHub

### What We Keep

Only the logs are kept. The actual node_modules are deleted after each run.

---

## Free Tier Limits

| Item | Limit |
|------|-------|
| Monthly minutes | 2000 |
| Storage | 500 MB |
| Matrix jobs | 256 parallel |

**For our project**: Well within limits ✅

---

## Common Errors

| Error | Fix |
|-------|-----|
| "npm: not found" | Node.js setup failed |
| "Cannot find module" | Dependencies not installed |
| "Permission denied" | File permissions issue |
| "Connection timeout" | Network issue (rare) |

---

## Adding a Status Badge

In your README.md:

```markdown
# Finance Management System

![CI/CD Badge](https://github.com/YOUR_USERNAME/FinanceManagementSystem/workflows/CI%2FCD%20Pipeline/badge.svg)

A finance tracking app with automated testing.
```

Shows: ✅ or ❌ status on README

---

## Triggering Manually

To run pipeline without pushing:

1. Go to Actions tab
2. Select "CI/CD Pipeline"
3. Click "Run workflow"
4. Click "Run workflow" button

---

## Cancelling a Run

If pipeline takes too long:

1. Go to Actions tab
2. Click running workflow
3. Click "Cancel workflow"

---

## Next Steps

After GitHub Actions:
- Step 8: Add Testing Framework
- Step 9: Code Explanations
- Step 10: Viva Preparation

---

## For Demo in Viva

**Show this**:
1. Push code to GitHub
2. Go to Actions tab
3. Show pipeline running
4. Show logs as it executes
5. Show final success/failure status
6. Explain what each job does

**Talking Points**:
- "Pipeline runs automatically on every push"
- "Catches errors early"
- "All checks passed" / "See error here"
- "Helps catch bugs before production"

---

That's it! Your CI/CD pipeline is ready. 🚀
