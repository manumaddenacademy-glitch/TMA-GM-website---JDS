# Quick Deploy to Vercel ⚡

## Fastest Way to Deploy (5 minutes)

### Step 1: Connect Your GitHub Account
Go to: https://vercel.com/new

### Step 2: Import Your Repository
1. Click "Import Project"
2. Paste repository URL: `https://github.com/manumaddenacademy-glitch/TMA-GM-website---JDS`
3. Select branch: `claude/relaxed-rubin-GLhPW`

### Step 3: Configure Project
- **Project Name:** `tma-chess-match` (or custom name)
- **Framework:** HTML
- **Root Directory:** ./
- **Build Command:** `npm run build`
- **Output Directory:** ./

### Step 4: Deploy
Click "Deploy" button

**Your preview link will be generated automatically!**

---

## Alternative: Deploy with Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Login to your account
vercel login

# Navigate to project
cd /path/to/tma-gm-website---jds

# Deploy
vercel --prod
```

---

## Your Deployment URLs

After deployment, you'll get:

**Preview (Staging):**
```
https://tma-chess-match-staging.vercel.app
https://tma-chess-match-[preview-id].vercel.app
```

**Production:**
```
https://tma-chess-match.vercel.app
```

**Custom Domain (Optional):**
```
https://chess-match.themaddenacademy.com
```

---

## After Deployment

### ✅ Verify Deployment
- [ ] Site loads without errors
- [ ] Navigation works
- [ ] Tabs switch courses correctly
- [ ] Mobile menu works on small screens
- [ ] Buttons are clickable

### 🎬 Add Hero Video
1. Go to Vercel Project Settings
2. Upload `assets/hero-bg.mp4` (create if not exists)
3. Redeploy

### 💰 Update Pricing
1. Edit `index.html` - find `$79.99`
2. Replace with your price
3. Commit and push (auto-redeploys)

---

## Getting Your Preview Link

Once deployed on Vercel:

1. Go to your Vercel Dashboard
2. Select your project
3. Copy the **Deployment URL**
4. Share the preview link: `https://your-project-name.vercel.app`

Example:
```
https://tma-chess-match-7kq9p1r0z.vercel.app
```

---

## Redeploy/Update Process

Every time you push to the branch, Vercel automatically redeploys:

```bash
# Make changes
git add .
git commit -m "Update: Your changes"
git push origin claude/relaxed-rubin-GLhPW

# Automatically deploys to preview link!
# Production deploys when you merge to main
```

---

## Need Help?

- **Vercel Docs:** https://vercel.com/docs
- **Status:** https://www.vercelstatus.com/
- **Support:** support@vercel.com

---

## Your Project is Ready! 🚀

The project is configured and ready to deploy. Just connect your Vercel account and hit deploy!
