# Project Status — Manoj Kunwar Portfolio

_Last updated: 2026-12-24_

- **Repository:** `https://github.com/manoj-kunwar/portfolio` (branch `main`)
- **Production:** `https://portfolio-three-ashen-84.vercel.app/`
- **Stack:** React 19, Vite 8, Tailwind CSS 3, lucide-react, Fontsource (Geist / Geist Mono / Instrument Serif)
- **Tests / tooling:** Vitest + Testing Library, Playwright E2E (desktop / tablet / mobile), oxlint, GitHub Actions CI

## Verified checks

| Check | Command | Result |
|---|---|---|
| Lint | `npm run lint` | Pass (no findings) |
| Unit tests | `npm run test` | Pass — 13/13 tests |
| Production build | `npm run build` | Pass |
| E2E tests | `npm run test:e2e` | Pass — 18/18 (desktop 1440, tablet 768, mobile Pixel 7, breakpoints 320–1920) |
| Lighthouse (mobile, live production) | Performance / Accessibility / Best Practices / SEO | 99 / 100 / 100 / 100 |
| Lighthouse (desktop, live production) | Performance / Accessibility / Best Practices / SEO | 100 / 100 / 100 / 100 |
| Live browser QA | Chromium at 1440 / 768 / 390, breakpoints 320–1920 | Pass — no console errors, failed requests, broken images or overflow |

## Content and assets

- All profile metrics are aligned with the resume: 955+ DSA problems across five platforms, peak LeetCode rating 1666 (30+ rated contests), CodeChef max 1386, 266+ day streak, CGPA 7.64, plus verified project facts from the resume and project READMEs.
- Project covers and the portrait are WebP with responsive `640w` / `960w` / `1200w` (and `320w` portrait) variants; `public/og.jpg` is a 1200×630 social preview generated from the live hero.
- `docs/screenshots/` contains real desktop and mobile captures referenced from `README.md`.
- `vercel.json` pins the Vite build settings and baseline security headers.
- No environment variables, API keys or backend services are required. The contact form validates fields and prepares an honest `mailto:` draft; it never claims a message was sent.
- `public/resume.pdf` is the current one-page resume.

## Notes

- History from the original repository is preserved; the v2 redesign is committed on top of `main`.
- No internship or employment history appears in the resume, so none is shown on the site.
- External platforms that block automated checks (LinkedIn, LeetCode, Codeforces) were verified by link format and manual availability, not by HTTP status.
