# Deployment Guide — Vercel & GitHub

This project builds to static assets (`dist/`) and requires no backend server or API keys.

## 1. Verify Production Build Locally

```bash
npm run build
npm run preview
```

## 2. Push to GitHub

```bash
git init
git add .
git commit -m "Build PALRAJ.DEV personal developer portfolio"
git branch -M main
git remote add origin https://github.com/Palraj18/<your-repo-name>.git
git push -u origin main
```

## 3. Deploy to Vercel (Free Hosting)

### Option A: Vercel Web Dashboard (Recommended)
1. Sign in at https://vercel.com with your GitHub account.
2. Click **Add New... -> Project** and import your repository.
3. Vercel auto-detects **Vite** (`vercel.json` is already configured):
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. No environment variables are required.
5. Click **Deploy**.

### Option B: Vercel CLI
```bash
npm install -g vercel
vercel
vercel --prod
```

## 4. Post-Deployment Checklist

- Confirm `public/resume/Palraj-Thevar-Resume.pdf` is committed if you want live resume downloads.
- Update canonical URL and `public/sitemap.xml` once your final production URL is live.
- Test the live deployment on mobile (`320px`, `375px`) and desktop (`1440px`) viewports.
