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

## 5. Production Build Validation

Before deploying updates, verify the production build locally.

```bash
npm run build
npm run preview
```

Open the preview URL displayed by Vite and verify that all
essential portfolio sections load correctly.

Refer to the [Portfolio Testing Guide](../TESTING.md)
for detailed verification procedures.

## 6. Deployment Troubleshooting

| Issue | Recommended Action |
|-------|--------------------|
| Build failure | Review Vercel build logs and dependency versions |
| Missing images | Verify asset paths and filename capitalization |
| Blank page | Inspect browser console and JavaScript errors |
| Broken document previews | Verify PDF and preview image paths |
| Outdated content | Confirm the latest commit was deployed |
| Routing errors | Review the rewrite configuration in vercel.json |
| GitHub data unavailable | Check network connectivity and API rate limits |

## 7. Deployment Recovery

If a production deployment introduces unexpected behaviour:

1. Identify the affected deployment and associated commit.
2. Review deployment logs and browser errors.
3. Identify the last known working deployment.
4. Restore the previous working deployment using available Vercel recovery controls.
5. Correct the underlying issue in a separate branch.
6. Validate the fix before deploying again.

## 8. Maintenance Guidelines

### Content Maintenance

- Keep project descriptions accurate.
- Update repository and demonstration links.
- Review resume and certificate documents.
- Remove outdated professional information.
- Verify contact and social media links.

### Technical Maintenance

- Review dependencies regularly.
- Monitor production build warnings.
- Optimize newly added images.
- Verify responsive layouts after UI changes.
- Maintain compatibility with modern browsers.

### Privacy Review

Before publishing new documents:

- Review personal and academic information.
- Remove unnecessary sensitive details.
- Verify that publicly accessible files are intended for distribution.
- Ensure no credentials or private configuration files are included.

## 9. Release Verification

Before considering a deployment complete:

- [ ] Latest changes are included in the production build.
- [ ] Production URL is accessible.
- [ ] Navigation and interactive elements work correctly.
- [ ] Project links and document previews are functional.
- [ ] Mobile and desktop layouts have been reviewed.
- [ ] No unexpected console errors are present.
- [ ] Public assets have passed privacy review.

## 10. Related Documentation

- [Project README](../README.md)
- [Customization Guide](CUSTOMIZATION.md)
- [Testing Guide](../TESTING.md)
- [Vercel Configuration](../vercel.json)
