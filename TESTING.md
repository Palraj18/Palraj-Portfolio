# Portfolio Testing Guide

This document provides a manual testing checklist for the PALRAJ.DEV portfolio website.

## 1. Local Development

Install dependencies and start the development server.

```bash
npm install
npm run dev
```

Open the local URL displayed by Vite.

## 2. Responsive Design

Verify the layout across different screen sizes.

| Device | Suggested Viewport |
|--------|--------------------|
| Mobile | 375 × 812 |
| Large Mobile | 430 × 932 |
| Tablet | 768 × 1024 |
| Laptop | 1366 × 768 |
| Desktop | 1920 × 1080 |

- [ ] No unintended horizontal scrolling.
- [ ] Navigation remains accessible.
- [ ] Text remains readable.
- [ ] Project cards maintain consistent alignment.
- [ ] Images preserve their aspect ratios.
- [ ] Buttons remain accessible on touch devices.

## 3. Navigation Testing

- [ ] Navigation links scroll to the correct sections.
- [ ] Active section indicators update correctly.
- [ ] Mobile navigation opens and closes properly.
- [ ] External links point to the intended destinations.

## 4. Animation and Interaction Testing

- [ ] Scroll animations render smoothly.
- [ ] Hover effects behave consistently.
- [ ] Interactive technology playground responds correctly.
- [ ] Animations respect reduced-motion preferences.
- [ ] Interactive elements remain usable on mobile devices.

## 5. Project Section Testing

- [ ] Project images load correctly.
- [ ] GitHub repository links are valid.
- [ ] Live demonstration links are accessible.
- [ ] Project descriptions display correctly.
- [ ] Project navigation controls work as expected.

## 6. Resume and Certificates

- [ ] Document previews open correctly.
- [ ] Download links point to the intended files.
- [ ] Preview controls work on mobile devices.
- [ ] Published documents have been reviewed for personal information.

## 7. Accessibility Testing

- [ ] Keyboard navigation works correctly.
- [ ] Interactive elements have visible focus indicators.
- [ ] Meaningful images include alternative text.
- [ ] Text and background colors provide sufficient contrast.
- [ ] Icon-only buttons have accessible names.

## 8. Performance Testing

Use browser developer tools and Lighthouse to evaluate:

- Page loading performance.
- Accessibility.
- Search engine optimization.
- Layout stability.
- JavaScript execution.
- Image optimization.

## 9. Cross-Browser Compatibility

| Browser | Status |
|---------|--------|
| Google Chrome | Pending |
| Microsoft Edge | Pending |
| Mozilla Firefox | Pending |
| Safari | Pending |
| Mobile Chrome | Pending |

## 10. Production Build Verification

Generate the production build.

```bash
npm run build
```

Preview the production build locally.

```bash
npm run preview
```

Verify that the production build loads correctly and that
essential functionality remains available.

## 11. Final Release Checklist

- [ ] Production build completes successfully.
- [ ] No unexpected browser console errors.
- [ ] All essential links have been verified.
- [ ] Responsive layouts have been reviewed.
- [ ] No unintended sensitive information is published.
- [ ] Deployment configuration has been reviewed.

---

This checklist documents recommended verification procedures.
Unchecked items do not represent completed tests.
