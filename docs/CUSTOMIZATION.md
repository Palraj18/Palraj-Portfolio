# Customization Guide — PALRAJ.DEV

All portfolio content is decoupled from UI components inside `src/data/` and `public/`.

## 1. Updating Profile & Contact Details

Edit `src/data/profile.js`:
- `availability`, `availabilityActive`
- `email`, `githubUrl`, `linkedinUrl`, `githubUsername`
- `intro`, `careerGoal`, `focusAreas`, `interests`, `learningFocus`

## 2. Replacing Conceptual Artwork with Real Project Screenshots

Currently, all five projects display local conceptual artwork stored in `public/images/projects/` (`deptrust-ai.webp`, `securecloud.webp`, `healthlens-ai.webp`, `legalconnect.webp`, `gymevolve.webp`) labeled clearly as **Conceptual Artwork**.

To swap in real application screenshots:
1. Place WebP, AVIF, or PNG screenshots inside `public/images/projects/`.
2. Open `src/data/projects.js` and add entries to `screenshots`:
   ```js
   screenshots: [
     { src: '/images/projects/deptrust-dashboard.webp', alt: 'DepTrust AI dependency risk dashboard' }
   ],
   githubUrl: 'https://github.com/Palraj18/your-repo',
   liveUrl: 'https://your-demo-url.vercel.app',
   ```
3. `ProjectCover.jsx` automatically prioritizes `screenshots[0]` over `conceptualArtwork` and updates the badge from **Conceptual Illustration** to **App Preview**.
4. Action buttons (`GitHub`, `Live Demo`) remain hidden automatically whenever a URL is `null`.

## 3. Confirming Pending Project Details

In `src/data/projects.js`, update:
- **SecureCloud:** Set `ownership` once confirmed.
- **HealthLens AI** & **LegalConnect:** Add verified `technologies`, `features`, and `contributions` arrays once confirmed with your team.
- **GymEvolve:** Add verified `technologies` and `ownership`.

## 4. Adding Your Resume PDF

Place your PDF at the exact path:
```
public/resume/Palraj-Thevar-Resume.pdf
```
The portfolio automatically detects a valid PDF at runtime and unlocks the **Download Resume**, **Open PDF**, and desktop inline PDF preview. When missing, it gracefully shows a recruiter contact fallback.

## 5. Adding Certificate Images or Verification Links

1. Place images in `public/images/certificates/`.
2. Update `src/data/certifications.js` with `certificateImage`, `verificationUrl`, `credentialId`, `issuer`, or `score`.

## 6. Post-Deployment SEO

Once deployed to your custom domain or Vercel URL:
1. Update `<link rel="canonical" href="https://your-domain.com/" />` in `index.html`.
2. Update `og:url` and `og:image` in `index.html` to absolute production URLs.
3. Add a `public/sitemap.xml` pointing to your live URL and reference it in `public/robots.txt`.
