// How to Push to GitHub and Run CI/CD
// File: GITHUB_ACTIONS_GUIDE.md

# How to Use GitHub Actions - Step by Step

## Prerequisites

Before following this guide, make sure you have:
- ✅ GitHub account (create at github.com if needed)
- ✅ Git installed on your computer
- ✅ Code ready (backend + frontend folders)
- ✅ `.github/workflows/ci.yml` file created

---

## Step 1: Create GitHub Repository

### 1.1 Create New Repository

1. Go to https://github.com/new
2. Enter repository name: `FinanceManagementSystem`
3. Choose "Public" (to keep it simple)
4. ✅ Check "Add a README file"
5. Click "Create repository"

### 1.2 You Now Have

- Empty GitHub repo
- README.md file
- Git ready to push code

---

## Step 2: Push Your Code to GitHub

### 2.1 In Your Local Project Folder

Open Terminal/PowerShell in your project root:

```bash
# Navigate to project folder
cd FinanceManagementSystem

# Initialize git (if not already initialized)
git init

# Add remote (copy HTTPS URL from GitHub page)
git remote add origin https://github.com/YOUR_USERNAME/FinanceManagementSystem.git

# List all files to add
git add .

# Commit with message
git commit -m "Initial commit: Add finance management system with CI/CD"

# Push to GitHub (first time)
git push -u origin main
```

### 2.2 Handling Branch Name Issue

If you get error: "The branch 'main' is not recognized"

Run this first:
```bash
git branch -M main
git push -u origin main
```

### 2.3 Success Indicators

```
Counting objects: 100% (XX/XX)
Delta compression using up to 8 threads
Compressing objects: 100% (XX/XX)
Writing objects: 100% (XX/XX)
...
To https://github.com/YOUR_USERNAME/FinanceManagementSystem.git
 * [new branch]      main -> main
Branch 'main' set up to track remote branch 'main' from 'origin'.
```

✅ Code is now on GitHub!

---

## Step 3: Watch GitHub Actions Run

### 3.1 Go to Actions Tab

1. Go to your GitHub repo
2. Click "Actions" tab (at top)
3. You should see workflow running

### 3.2 While Pipeline Runs

You'll see:
```
CI/CD Pipeline ... (in progress)

Jobs:
- backend ... (in progress)
- frontend ... (in progress)
```

Wait 2-3 minutes for completion.

### 3.3 After Pipeline Completes

You'll see:
```
✅ CI/CD Pipeline

Jobs:
- backend ✅
- frontend ✅
- results ✅
```

Or if there are errors:
```
❌ CI/CD Pipeline

Jobs:
- backend ❌
- frontend ... (not run)
```

---

## Step 4: View Pipeline Details

### 4.1 Click on Workflow

Click on "CI/CD Pipeline" to see details

### 4.2 Click on Job

Click on "backend" or "frontend" to see job logs

### 4.3 Read Logs

You'll see:
```
Setup Node.js 18.x
  ✓ Found in cache
  
Install backend dependencies
  npm install
  
  added 125 packages
  
Backend tests
  No test script found (that's ok)
  
✅ Job completed successfully
```

---

## Step 5: Make Changes and Push Again

### 5.1 Make a Change Locally

Edit a file, for example:
```javascript
// In backend/server.js, change:
console.log(`Server running on port ${PORT}`);

// To:
console.log(`🚀 Finance API running on port ${PORT}`);
```

### 5.2 Push Changes

```bash
# See what changed
git status

# Add changes
git add .

# Commit
git commit -m "Update: improve server startup message"

# Push to GitHub
git push
```

### 5.3 Watch Pipeline Again

Go to Actions tab → See new workflow running automatically

---

## Step 6: View Workflow Runs History

### 6.1 All Runs

Click "Actions" tab → See list of all workflows

### 6.2 Workflow Details

Each run shows:
- Date and time
- Commit message
- Author
- Status (✅ or ❌)

### 6.3 Previous Runs

You can click on any previous run to see what happened

---

## Common Issues & Solutions

### Issue 1: "git: command not found"

**Cause**: Git not installed

**Solution**: Download and install from https://git-scm.com

### Issue 2: "fatal: not a git repository"

**Cause**: You're not in the project folder

**Solution**:
```bash
cd FinanceManagementSystem
# Then try git commands again
```

### Issue 3: "Permission denied"

**Cause**: Authentication issue

**Solution**: 
1. Go to GitHub → Settings → Developer settings → Personal access tokens
2. Create new token with 'repo' access
3. When git prompts for password, use the token

### Issue 4: "remote origin already exists"

**Cause**: Remote already configured

**Solution**:
```bash
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/FinanceManagementSystem.git
```

### Issue 5: Pipeline shows ❌ failed

**Cause**: Could be many reasons

**Solution**:
1. Click failed job in Actions tab
2. Scroll to see error message
3. Read the error carefully
4. Fix locally
5. Commit and push
6. Pipeline runs again

---

## Useful Commands

```bash
# Check git status
git status

# See recent commits
git log --oneline

# See what changed
git diff

# Undo last commit (careful!)
git reset --soft HEAD~1

# Check remote URL
git remote -v

# Change remote URL
git remote set-url origin https://github.com/NEW_USERNAME/REPO.git
```

---

## Continuous Integration Workflow

After setting up GitHub Actions, your workflow becomes:

```
1. Code locally
   ↓
2. Test locally (npm test)
   ↓
3. Commit and push to GitHub
   ↓
4. GitHub Actions runs automatically
   ↓
5. See results in Actions tab
   ↓
6. If failed, fix and push again
   ↓
7. If passed, code is ready!
```

---

## Important Files in Git

### Files to Keep

```
✅ Keep in Git:
- backend/
- frontend/
- .github/workflows/ci.yml (important!)
- package.json
- README.md
- DOCUMENTATION files
```

### Files to Ignore

```
❌ In .gitignore (don't commit):
- node_modules/
- .env (credentials!)
- .env.local
- .DS_Store
- dist/
- build/
```

---

## Example Workflow File Location

```
FinanceManagementSystem/
└── .github/
    └── workflows/
        └── ci.yml

This is the file that GitHub looks for!
If missing, GitHub Actions won't work.
```

---

## For Viva Demonstration

### What to Show

1. **GitHub Repo**
   - Go to Actions tab
   - Show workflow runs

2. **Live Run**
   - Click on latest workflow
   - Show jobs executing
   - Show logs for backend and frontend

3. **Success Status**
   - Show ✅ passed
   - Explain what was checked

4. **Code Changes**
   - Show git log
   - Explain automatic trigger
   - Show new pipeline running

### What to Explain

"I use GitHub Actions for automated testing. Every time I push code to GitHub:
1. GitHub automatically runs tests
2. It checks if dependencies install correctly
3. It builds the application
4. If anything fails, I see the error
5. This catches bugs early before deployment"

---

## Tips & Tricks

### Tip 1: Watch in Real-Time

Open Actions tab on your phone while pushing. Watch it run live!

### Tip 2: Check Multiple Times

Run the workflow on different changes to see it catch errors.

### Tip 3: Commit Often

Small, frequent commits are better than large commits. Easier to debug!

### Tip 4: Write Good Commit Messages

```
✅ Good: "Fix: handle token expiration gracefully"
❌ Bad: "changes"

Good messages help understand what changed.
```

### Tip 5: Read Error Messages

When pipeline fails, read the error carefully. It usually tells you exactly what's wrong!

---

## Troubleshooting Checklist

- [ ] GitHub account created
- [ ] Repository created
- [ ] .github/workflows/ci.yml exists locally
- [ ] Git initialized in project folder
- [ ] Remote added correctly
- [ ] Code pushed to GitHub
- [ ] Actions tab shows workflow running
- [ ] Workflow completed successfully

---

## Next Steps

1. ✅ Push code to GitHub
2. ✅ Watch CI/CD pipeline run
3. ✅ Verify no errors
4. ⏳ Move to Step 8: Testing Framework
5. ⏳ Move to Step 9: Explanations
6. ⏳ Move to Step 10: Viva Prep

---

## Reference Links

- GitHub Actions: https://github.com/features/actions
- Git Documentation: https://git-scm.com/doc
- GitHub Help: https://docs.github.com

---

All set! Your project now has:
- ✅ Automated testing
- ✅ GitHub integration
- ✅ Professional workflow
- ✅ Ready to demo

Let's push it to GitHub! 🚀
