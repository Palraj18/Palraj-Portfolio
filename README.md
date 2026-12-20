# PALRAJ.DEV

Personal developer portfolio of **Palraj Thevar** — MCA student and Software Developer focused on full-stack web development (MERN stack), RESTful APIs, and software security.

**Tagline:** Build. Learn. Evolve.

## Tech Stack

- **Framework:** React 19 + Vite 8
- **Styling:** Tailwind CSS v4 + CSS custom properties (`src/styles/tokens.css`, `src/index.css`)
- **Typography:** Self-hosted variable fonts (`@fontsource-variable/space-grotesk`, `@fontsource-variable/inter`, `@fontsource-variable/jetbrains-mono`)
- **Motion & Physics:** `motion/react` (scroll progress, mask reveals, `prefers-reduced-motion` support) + `matter-js` (interactive 2D gravity technology playground)
- **Icons & Visuals:** `lucide-react` + lightweight custom SVG skill, monogram, and social icons
- **GitHub Integration:** Public GitHub REST API (`https://api.github.com/users/Palraj18`) with session caching, request timeouts, and rate-limit fallbacks

## Key Sections

- **Hero (`#home`):** Editorial introduction with interactive `Matter.js` gravity technology spheres, pointer-reactive lighting, resume download, and social links.
- **About (`#about`):** Developer Identity Console bento grid displaying education summary, Mumbai location, focus areas, interests, and continuous learning mindset.
- **Skills (`#skills`):** Primary and secondary technical skills organized by domain (`Frontend`, `Backend`, `Databases`, `Development Tools`, `Cloud & Infrastructure`) inside luminous `AuroraCard` surfaces.
- **Projects (`#projects`):** Interactive 3D spatial coverflow carousel with category filtering (`All Projects`, `Individual`, `Collaborative`, `Research`), per-project accent lighting (`DepTrust AI`, `SecureCloud`, `HealthLens AI`, `LegalConnect`, `GymEvolve`), and full case study modals.
- **Education (`#education`):** Academic timeline highlighting MCA (currently pursuing through Semester II at SIES College of Management Studies), B.Sc. IT, HSC, and SSC results.
- **Certifications (`#certifications`):** Compact NPTEL Elite cards (`Programming in Java` and `Cloud Computing`, IIT Kharagpur) with lazy-loaded on-demand viewer and original PDF download.
- **GitHub Activity (`#github`):** Live repository and profile summary fetched directly from GitHub's public API.
- **Resume (`#resume`) & Contact (`#contact`):** On-demand resume viewer, direct PDF download, copyable email (`mailto:` fallback), GitHub, and LinkedIn links.

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Preview

```bash
npm run build
npm run preview
```

## Project Structure

- `src/data/` — Centralized portfolio data (`profile.js`, `skills.js`, `projects.js`, `education.js`, `certifications.js`)
- `src/components/hero/` — `Matter.js` gravity physics hook (`useGravityPhysics.js`), `HeroGravityPlayground.jsx`, and glossy `TechnologyBall.jsx`
- `src/components/projects/` — 3D carousel cover presentation (`ProjectCover.jsx`) and case study dialog (`ProjectModal.jsx`)
- `src/components/ui/` — Reusable `AuroraCard.jsx`, `DocumentViewerModal.jsx`, `Monogram.jsx`, `SkillIcon.jsx`, `BrandIcons.jsx`, and `SectionHeading.jsx`
- `public/` — Favicon (`favicon.svg`), social preview (`og-image.svg`), `robots.txt`, local WebP project/document previews, and original PDFs

## Deployment (Vercel)

Configured for static deployment via [`vercel.json`](vercel.json) (`npm run build` -> `dist/`). No environment variables, backend server, or API keys are required.

> **Privacy Reminder:** Original PDFs and preview images in `public/resume/` and `public/certificates/` contain personal details (contact info, DOB, roll numbers, and photographs). Review document visibility preferences before public deployment.

See [docs/CUSTOMIZATION.md](docs/CUSTOMIZATION.md) and [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) for maintenance and deployment steps.
