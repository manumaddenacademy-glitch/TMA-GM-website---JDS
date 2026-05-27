# Deployment Guide - TMA Chess Match Landing Page

## Deploy to Vercel

### Option 1: Using Vercel CLI (Recommended)

**Prerequisites:**
- Node.js installed (https://nodejs.org/)
- Vercel account (https://vercel.com/signup)

**Steps:**

1. **Install Vercel CLI:**
```bash
npm install -g vercel
```

2. **Login to Vercel:**
```bash
vercel login
```

3. **Deploy from project directory:**
```bash
cd /path/to/tma-gm-website---jds
vercel
```

4. **Follow the prompts:**
   - Select "Y" to link to existing project (if deploying to existing) or "Y" to create new
   - Choose your scope (personal account)
   - Confirm settings

5. **Your deployment will be available at:**
   - Preview: `https://tma-chess-match-[random-id].vercel.app`
   - Production: Your custom domain

### Option 2: GitHub Integration (Recommended for CI/CD)

1. **Push to GitHub:**
```bash
git remote add github https://github.com/your-username/tma-chess-match.git
git push github claude/relaxed-rubin-GLhPW
```

2. **Connect to Vercel:**
   - Go to https://vercel.com/new
   - Select "Import Git Repository"
   - Choose your GitHub repository
   - Configure settings and deploy

3. **Set up automatic deployments:**
   - Every push to main branch auto-deploys to production
   - Pull requests get preview deployments

### Option 3: Direct Git Push to Vercel

1. **Add Vercel as remote:**
```bash
vercel link
```

2. **Push and deploy:**
```bash
git push vercel claude/relaxed-rubin-GLhPW:main
```

## Environment Setup

### Required Environment Variables (if needed):
```
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

## Deployment Checklist

- [ ] Hero video added to `assets/hero-bg.mp4`
- [ ] Pricing updated in `index.html`
- [ ] Color scheme customized (if needed)
- [ ] Contact email verified
- [ ] All content reviewed
- [ ] Mobile layout tested
- [ ] Links and CTAs working
- [ ] Meta tags updated (og:image, etc.)

## Post-Deployment

### Custom Domain Setup:
1. Go to Vercel Project Settings
2. Navigate to "Domains"
3. Add your custom domain
4. Update DNS records with Vercel

### Performance Monitoring:
- Use Vercel Analytics dashboard
- Monitor Core Web Vitals
- Check deployment logs

### Updates:

**To update the live site:**

1. **Make changes locally:**
```bash
# Edit files
git add .
git commit -m "Update: [description]"
git push origin claude/relaxed-rubin-GLhPW
```

2. **Automatic deployment:**
   - Changes automatically deploy if GitHub is connected
   - Or manually run `vercel --prod`

## Preview Links

**Development Preview:**
```
https://tma-chess-match-staging-[id].vercel.app
```

**Production:**
```
https://tma-chess-match-prod-[id].vercel.app
```
or
```
https://yourdomain.com
```

## Troubleshooting

### Blank Page Issue:
- Check browser console (F12) for errors
- Verify all files are deployed: `vercel files`
- Check `vercel.json` configuration

### Video Not Playing:
- Ensure `assets/hero-bg.mp4` exists and is <50MB
- Use H.264 codec for best compatibility
- Consider converting: `ffmpeg -i input.mp4 -c:v libx264 output.mp4`

### Performance Issues:
- Compress images: `imagemin`
- Minify CSS/JS
- Use Vercel Analytics to identify bottlenecks

### 404 Errors:
- Verify file paths are correct
- Check that all assets are in the right directories
- Ensure no typos in links

## Support

- Vercel Docs: https://vercel.com/docs
- Get Help: https://vercel.com/support
- GitHub Issues: Create issues in the repository

## Version Control

Track deployments by tagging releases:

```bash
git tag -a v1.0.0 -m "Initial deployment"
git push origin v1.0.0
```

View all deployments: `vercel list`
