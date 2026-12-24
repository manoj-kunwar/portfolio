# Manoj Kunwar — Personal Developer Portfolio

A premium, mobile-first developer portfolio for **Manoj Kunwar**, a full-stack engineer building production web products with React, Node.js and MongoDB. The site presents real, resume-verified work — CareOS, Wanderlust, Rozgar Nepal and the High School Youth Club platform — with interactive case studies, a technical toolkit, competitive-programming records, certifications and a contact composer.

**Live site:** [portfolio-three-ashen-84.vercel.app](https://portfolio-three-ashen-84.vercel.app/)

---

## Overview

Visitors can explore:

- A concise introduction and verified headline numbers, including 955+ DSA problems solved and a 7.64 CGPA at Parul University.
- Four production projects with live and source links, plus a full case-study sheet for each (problem, contribution, engineering highlights, architecture flow and stack).
- Background, education, certifications and a from-first-year-to-now journey timeline.
- An interactive technical toolkit grouped into Frontend, Backend, Data, Cloud & DevOps and Core CS.
- Eight competitive-programming profile links and contest results.
- A contact form that validates the fields and prepares a real email draft — it never shows a fake "sent" state.
- A downloadable one-page resume (`public/resume.pdf`).

All personal details, project metrics and links come from Manoj's resume, existing portfolio content and public repositories. No companies, experience, statistics or testimonials were invented.

---

## Live Demo

**Production URL:** <https://portfolio-three-ashen-84.vercel.app/>

The site is a single page with in-page section anchors (`#home`, `#work`, `#about`, `#journey`, `#stack`, `#contact`).

---

## Screenshots

All screenshots are captured from the production build on this project.

| Desktop homepage | Mobile homepage |
| --- | --- |
| ![Desktop homepage](docs/screenshots/desktop-home.png) | ![Mobile homepage](docs/screenshots/mobile-home.png) |

| Projects section | About section | Contact section |
| --- | --- | --- |
| ![Projects section](docs/screenshots/projects.png) | ![About section](docs/screenshots/about.png) | ![Contact section](docs/screenshots/contact.png) |

---

## Features

- **Premium responsive design** — warm editorial palette, Geist + Instrument Serif typography, consistent tokens for radius, spacing, borders and shadows.
- **Sticky navigation** — active-section indicator, scroll-progress accent line, skip-to-content link and a workspace-style floating mobile dock (44px+ touch targets).
- **Hero section** — name, role, availability, primary/secondary CTAs, social links and a portrait composition with verified metrics.
- **Verified stats band** — production apps shipped, DSA problems solved, peak LeetCode rating and CGPA.
- **Selected work** — two large featured project rows and two compact project cards with domain, year, proof points and technology tags.
- **Interactive case-study sheet** — bottom sheet on mobile and centred modal on desktop with focus trapping, Escape/backdrop close, scroll lock and real project links.
- **About section** — portrait, story, engineering values, education card and three credential links.
- **Journey and competitive programming** — timeline of milestones, contest statistics, achievements and eight profile links.
- **Technical toolkit** — keyboard-accessible tabs (arrow keys, Home/End) across five skill groups; no invented proficiency bars.
- **More on GitHub** — links to CineMatch AI, QuickDine and Mini ERP + CRM.
- **Contact composer** — name, email, subject and message validation with helpful inline errors; builds a `mailto:` draft and lets visitors copy the email, draft or address. Nothing is stored or claimed as sent.
- **Responsive footer** — branding, navigation, social and contact links, copyright and back-to-top button.
- **Animation with care** — lightweight CSS/IntersectionObserver reveals, count-up stats and hover transitions; everything respects `prefers-reduced-motion`.
- **Accessible** — semantic landmarks, labelled controls, visible focus rings, WCAG AA contrast for text and keyboard-operable dialogs/tabs.
- **SEO and sharing** — title, meta description, canonical URL, Open Graph and Twitter cards with a generated 1200×630 `og.jpg`, JSON-LD Person/WebSite schema, sitemap, robots.txt and web manifest.
- **Performance** — responsive WebP variants (`srcset`/`sizes`) for every project cover and the portrait, lazy loading below the fold, preloaded hero image, Fontsource self-hosted fonts, hashed vendor chunks and no animation/3D libraries.
- **Quality gates** — oxlint, Vitest + React Testing Library, Playwright E2E across desktop/tablet/mobile and a GitHub Actions CI workflow.

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| UI | React 19, JavaScript (ES modules), JSX |
| Build | Vite 8, PostCSS, Autoprefixer |
| Styling | Tailwind CSS 3, custom design tokens in `src/index.css` and `tailwind.config.js` |
| Icons | lucide-react, inline GitHub/LinkedIn SVG marks |
| Fonts | Fontsource: Geist Variable, Geist Mono Variable, Instrument Serif (self-hosted) |
| State & logic | React hooks, IntersectionObserver, `requestAnimationFrame` |
| Testing | Vitest, React Testing Library, user-event, jsdom, Playwright |
| Linting | oxlint |
| CI/CD | GitHub Actions, Vercel |

No backend, database or third-party runtime service is required.

---

## Project Structure

```text
portfolio/
├── .github/workflows/ci.yml       # Lint, unit tests and production build on push/PR
├── docs/screenshots/              # Real screenshots referenced in this README
├── e2e/portfolio.spec.js          # Playwright end-to-end tests
├── public/
│   ├── assets/                    # WebP portraits, covers and responsive variants
│   ├── favicon.svg                # Brand favicon
│   ├── apple-touch-icon.png       # iOS home-screen icon
│   ├── icon-192.png, icon-512.png # Web manifest icons
│   ├── og.jpg                     # 1200×630 social preview image
│   ├── resume.pdf                 # Current one-page resume
│   ├── robots.txt                 # Crawler rules + sitemap location
│   ├── sitemap.xml                # Single-page sitemap
│   └── site.webmanifest           # PWA manifest
├── src/
│   ├── App.jsx                    # Page composition and case-study state
│   ├── main.jsx                   # React entry + font imports
│   ├── index.css                  # Tailwind layers, tokens and utilities
│   ├── components/
│   │   ├── layout/                # Header, MobileDock, Footer
│   │   ├── sections/              # Hero, StatsBand, Work, About, Journey, Toolkit, Contact
│   │   ├── ui/                    # Logo, Reveal, CountUp, SectionHeading, BrandIcons
│   │   └── work/                  # FeaturedProject, ProjectCard, CaseStudySheet
│   ├── data/
│   │   ├── profile.js             # Identity, nav, stats, education, certifications, socials
│   │   ├── projects.js            # Case-study content for projects and other repos
│   │   ├── skills.js              # Skill groups
│   │   └── journey.js             # Timeline, coding stats and profiles
│   ├── hooks/                     # useActiveSection, useReveal, useScrollLock, useScrollProgress
│   ├── lib/                       # contact.js, scroll.js, images.js
│   └── test/                      # Vitest setup and app tests
├── index.html                     # HTML shell, SEO/Open Graph/JSON-LD metadata
├── tailwind.config.js             # Palette, typography, shadows, keyframes
├── vite.config.js                 # Build chunks and Vitest configuration
├── playwright.config.js           # Desktop, tablet and mobile projects
├── vercel.json                    # Vercel build settings and security headers
└── package.json                   # Scripts and dependencies
```

---

## Installation and Setup

Requirements: **Node.js 22.x** and npm 10+.

```bash
git clone https://github.com/manoj-kunwar/portfolio.git
cd portfolio
npm install
```

---

## Local Development

```bash
npm run dev
```

Open the URL Vite prints (by default <http://localhost:5173>). Content lives in `src/data/` — update profile details, projects, skills or journey entries there instead of hardcoding them in components.

Useful scripts:

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite dev server with hot reload |
| `npm run build` | Create the optimized production build in `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run oxlint |
| `npm run test` | Run Vitest unit/component tests once |
| `npm run test:watch` | Run Vitest in watch mode |
| `npm run test:e2e` | Run Playwright tests (install browsers once with `npx playwright install chromium`) |
| `npm run check` | Lint, unit tests and production build in sequence |

---

## Environment Variables

**None are required** for local development, builds or deployment. The site has no backend or API keys, and the contact form builds a `mailto:` link in the browser.

If you later add an email service, create a `.env.local` (already git-ignored) and document it here with placeholders only, for example:

```dotenv
VITE_CONTACT_ENDPOINT=https://your-endpoint.example.com/contact
```

Never commit real credentials. `.gitignore` excludes `.env` and `.env.*` files.

---

## Production Build

```bash
npm run build
npm run preview
```

The build output is written to `dist/`. The current build is roughly 84 kB app JS (22 kB gzip), 182 kB React vendor JS (57 kB gzip) and 51 kB CSS (10 kB gzip), plus self-hosted font files and static images.

---

## Deployment

The site is deployed on **Vercel** from the `main` branch of this repository:

- **Framework preset:** Vite
- **Install command:** `npm install`
- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Node version:** 22.x (declared in `package.json`)

`vercel.json` pins these settings and adds baseline security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`). No environment variables or serverless functions are needed.

Every push to `main` connected to the Vercel project triggers a production deployment. To deploy manually from a machine with the Vercel CLI authenticated:

```bash
npx vercel --prod
```

Production URL: <https://portfolio-three-ashen-84.vercel.app/>

---

## Contact

**Manoj Kunwar** — Full-Stack Engineer  
Vadodara, Gujarat, India · originally from Dhangadhi, Nepal

- Email: [manojkunwar626@gmail.com](mailto:manojkunwar626@gmail.com)
- Phone: [+91 63554 99709](tel:+916355499709)
- GitHub: [github.com/manoj-kunwar](https://github.com/manoj-kunwar)
- LinkedIn: [linkedin.com/in/manoj-kunwar56](https://www.linkedin.com/in/manoj-kunwar56)
- LeetCode: [leetcode.com/u/Manojkunwar](https://leetcode.com/u/Manojkunwar/)
- CodeChef: [codechef.com/users/manojkunwar_76](https://www.codechef.com/users/manojkunwar_76)
- Resume: [`public/resume.pdf`](public/resume.pdf)

---

## License

No open-source license has been added to this repository yet. The source code, written content, resume and images are © 2026 Manoj Kunwar. Please contact me before reusing them.
