// GitHub Actions for Deployment (Optional Advanced)
// File: GITHUB_ACTIONS_DEPLOYMENT.md

# GitHub Actions - Deployment Guide (Advanced)

## Overview

This guide explains how to extend GitHub Actions for **deployment** (optional, advanced).

Currently: ✅ Testing only (Step 7)
Optional: 📦 Deployment to production

---

## Deployment Platforms

You can deploy to these services using GitHub Actions:

| Platform | Best For | Cost |
|----------|----------|------|
| Heroku | Simple Node apps | Free tier available |
| Railway | Node + React | Pay per use |
| Render | Full stack | Free tier available |
| Vercel | React frontend | Free tier available |
| AWS | Enterprise | Pay per use |
| Azure | Enterprise | Pay per use |

---

## Simple Deployment: Heroku

### Requirements

1. Heroku account (free at heroku.com)
2. Heroku API key
3. GitHub secrets configured

### Step 1: Get Heroku API Key

1. Go to https://dashboard.heroku.com/account
2. Scroll to "API Key"
3. Click "Reveal" and copy it
4. Keep it safe!

### Step 2: Add GitHub Secret

1. Go to your GitHub repo
2. Settings → Secrets and variables → Actions
3. Click "New repository secret"
4. Name: `HEROKU_API_KEY`
5. Value: Paste your API key
6. Click "Add secret"

### Step 3: Update Workflow

Add to `.github/workflows/ci.yml`:

```yaml
# After the results job, add:
  deploy:
    needs: [backend, frontend]
    if: github.ref == 'refs/heads/main' && success()
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v3

      - name: Deploy to Heroku
        uses: akhileshns/heroku-deploy@v3.12.14
        with:
          heroku_api_key: ${{secrets.HEROKU_API_KEY}}
          heroku_app_name: "your-app-name"
          heroku_email: "your-email@gmail.com"
```

---

## What Happens

After tests pass:

```
Tests Pass ✅
    ↓
Deploy job starts
    ↓
Push code to Heroku
    ↓
Heroku builds app
    ↓
Heroku starts server
    ↓
App is live!
```

---

## Alternative: Deploy Frontend to Vercel

Vercel is great for React apps.

### Step 1: Add Vercel Secret

1. Get token from Vercel dashboard
2. Add to GitHub as secret: `VERCEL_TOKEN`

### Step 2: Update Workflow

```yaml
  deploy-frontend:
    needs: [frontend]
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v3

      - name: Deploy to Vercel
        env:
          VERCEL_TOKEN: ${{ secrets.VERCEL_TOKEN }}
        run: |
          npm install -g vercel
          cd frontend
          vercel --token $VERCEL_TOKEN --prod
```

---

## Environment Variables for Production

### .env.production on Heroku

Add to Procfile:

```
web: PORT=5000 npm start
```

Set config vars:
```bash
heroku config:set DATABASE_URL=your_db_url
heroku config:set JWT_SECRET=your_secret
```

---

## Monitoring Deployment

### View Heroku Logs

```bash
heroku logs --tail --app your-app-name
```

### View GitHub Actions Logs

1. Go to Actions tab
2. Click "deploy" job
3. See deployment logs

---

## Rollback If Deployment Fails

```bash
heroku releases
heroku rollback v123
```

Or redeploy:
```bash
git push  # Pushes code, triggers pipeline, which deploys
```

---

## Production Checklist

- [ ] Database configured
- [ ] Environment variables set
- [ ] HTTPS enabled
- [ ] Secrets in GitHub (not in code)
- [ ] Domain/URL configured
- [ ] Email credentials set
- [ ] Firebase keys configured (if using)
- [ ] Monitoring set up

---

## Notes for College Project

⚠️ **Important**: For your college viva, you probably won't deploy to production.

Instead, focus on:
- ✅ GitHub Actions CI/CD pipeline
- ✅ Local testing
- ✅ Code quality
- ✅ Error handling

**Skip deployment** unless specifically asked.

---

## If Teacher Asks About Deployment

**Answer**: "I set up GitHub Actions for automated testing. The pipeline:

1. Runs on every push
2. Installs dependencies
3. Runs tests
4. Builds the application
5. Reports success/failure

For deployment, I could use platforms like Heroku or Vercel, but for a college project, the main focus is on code quality and testing, which our CI/CD pipeline provides."

---

## Summary

### Current (Step 7)
✅ CI/CD Pipeline (Testing)

### Optional Advanced (After Project Submission)
📦 Deployment Pipeline
- Deploy backend to Heroku
- Deploy frontend to Vercel
- Automatic deployment on push

### Your Project is Ready At

✅ You have working CI/CD for testing
✅ You can explain it in viva
✅ You can demo it on GitHub
✅ Deployment is optional advanced feature

---

## For Your Viva

**Focus on what you have**:
- Automated testing pipeline
- GitHub Actions integration
- Professional workflow

**You don't need**:
- Production deployment
- Complex infrastructure
- DevOps knowledge

Keep it simple. Explain what you built clearly. 🎯
