# Manoj Kunwar — Personal Developer Portfolio

A gallery-grade, mobile-first developer portfolio for **Manoj Kunwar**, a full-stack engineer building production web products with React, Node.js and MongoDB. The site showcases his two recently rebuilt, live products — **CareOS** and **Wanderlust** — with interactive case studies, a technical toolkit, competitive-programming records, certifications, a **grounded AI agent**, and a contact form that **delivers email through a configured provider and sends WhatsApp messages in one tap**.

The design is dark-first and art-directed: obsidian ink surfaces, warm bone paper, an acid-lime accent, self-hosted Geist paired with Instrument Serif, numbered chapters, subtle grid textures, and restrained hover/reveal motion. CareOS and Wanderlust each carry their own tint (sage and peach) so the two case studies read as distinct gallery pieces.

**Live site:** [portfolio-three-ashen-84.vercel.app](https://portfolio-three-ashen-84.vercel.app/)

---

## Overview

Visitors can explore:

- A dark hero with a concise introduction, availability, verified headline numbers (2 live products shipped, 900+ DSA problems solved, peak LeetCode 1666, 7.64 CGPA) and live-product preview cards.
- **Two live products** — [CareOS](https://doctor-and-patient.vercel.app/) and [Wanderlust](https://wanderlust-pdro.onrender.com/) — with live and source links, secondary deployable links and a full case-study sheet for each (problem, contribution, engineering highlights, architecture flow and stack). Older experiments live only behind a single "More on GitHub" link.
- Background, education, four certifications (IBM, AWS, Smart Interviews and NPTEL IoT) and a journey timeline that runs from 2023 foundations to the 2026 CareOS and Wanderlust relaunch.
- An interactive technical toolkit grouped into Frontend, AI Engineering, Backend, Data, Cloud & DevOps and Core CS — including TypeScript, Java, LLMs, RAG, LangChain, Embeddings and Vector Databases.
- Eight competitive-programming profile links and contest results.
- A **grounded AI agent** with a topic launchpad, suggested starters, follow-up questions, cited sources and copy-ready answers. It covers projects and comparisons, AI/LLM work, technology-to-project lookups, role fit, DSA, certifications, education and availability — using only verified portfolio data.
- A **contact form built to send for real**: `POST /api/contact` delivers email through Resend, Web3Forms or Formspree when a provider key is configured, and returns an honest error (never a fake success) with WhatsApp, `mailto:` and copy-message fallbacks when email delivery is unavailable. **Send on WhatsApp** opens a click-to-chat with the composed message pre-filled.
- A prominent **résumé** — view the latest one-page PDF in a new tab or download it — from the header, hero, AI section and footer, plus labelled GitHub, LinkedIn, LeetCode, CodeChef and WhatsApp links.

All personal details, project metrics and links come from Manoj's resume, existing portfolio content and public repositories. No companies, experience, statistics or testimonials were invented.

---

## Live Demo

**Production URL:** <https://portfolio-three-ashen-84.vercel.app/>

The site is a single page with in-page section anchors (`#home`, `#work`, `#about`, `#journey`, `#stack`, `#assistant`, `#contact`).

---

## Screenshots

All screenshots are captured from the current build of this project.

| Desktop homepage | Mobile homepage |
| --- | --- |
| ![Desktop homepage](docs/screenshots/desktop-home.png) | ![Mobile homepage](docs/screenshots/mobile-home.png) |

| AI agent | Contact section |
| --- | --- |
| ![AI agent section](docs/screenshots/assistant.png) | ![Contact section](docs/screenshots/contact.png) |

| Projects section | About section |
| --- | --- |
| ![Projects section](docs/screenshots/projects.png) | ![About section](docs/screenshots/about.png) |

| Journey and competitive programming | Wanderlust case study |
| --- | --- |
| ![Journey and competitive programming](docs/screenshots/journey.png) | ![Wanderlust case study sheet](docs/screenshots/case-study.png) |

---

## Features

- **Gallery-grade responsive design** — dark-first palette (obsidian ink `#0B0D0C`, warm bone `#F3F0E8`, acid-lime `#C9F24D` with a readable deep accent for light surfaces), Geist + Instrument Serif typography, numbered chapters, grid/dot textures, and consistent tokens for radius, spacing, borders and shadows.
- **Floating navigation** — a dark glass pill header with a lime active pill, scroll-progress bar, skip-to-content link, a résumé download (icon-only below `lg`, labelled from `lg` up) and a "Let's talk" CTA from `lg` up — hidden at 768–1023px so the pill never clips a control — plus a five-tab floating mobile dock (Home, Work, AI, About, Contact) with 44px+ touch targets.
- **Hero section** — dark stage with name, availability pill, primary CTAs (`See selected work`, `View résumé` / `Download` segmented control, `Ask my AI`), labelled profile links, a rotated studio portrait card with a spinning badge, and live-product mini cards for CareOS and Wanderlust.
- **Verified stats band** — Live products shipped (2 — CareOS & Wanderlust), DSA problems solved, peak LeetCode rating and CGPA.
- **Selected work** — two large alternating gallery rows (CareOS on sage, Wanderlust on peach) with live status, year, domain, proof points, technology tags, secondary deployable links and a single "More on GitHub" link instead of a retired-project strip.
- **Interactive case-study sheet** — bottom sheet on mobile and centred modal on desktop with focus trapping, Escape/backdrop close, scroll lock, real project links and the extra deployables for each product.
- **About section** — studio portrait, story, engineering values, education card and four credential links: IBM Artificial Intelligence Fundamentals, AWS Cloud Practitioner Essentials & Cloud Foundations, Smart Coder Diamond (Smart Interviews) and NPTEL Elite in Introduction to Internet of Things (IIT Kharagpur).
- **Journey and competitive programming** — four-milestone timeline (2023 foundation, 2024 first production build of Wanderlust v1, 2026 CareOS + Wanderlust relaunch, Now) beside a dark competitive-programming card with contest statistics, achievements and eight profile links.
- **Technical toolkit** — keyboard-accessible tabs (arrow keys, Home/End) across six skill groups — Frontend, AI Engineering, Backend, Data, Cloud & DevOps and Core CS — with no invented proficiency bars. The AI Engineering group covers LLMs, RAG, LangChain, Embeddings and Vector Databases; TypeScript sits in Frontend and Java in Core CS.
- **AI agent** — chat UI with a six-topic launchpad (Projects, Tech stack, AI & LLM, DSA record, Role fit, Certifications), six starter suggestions, typing indicator, Enter-to-send / Shift+Enter newline, reset and grounded provider label.
  - **Rich, cited replies** — answers render paragraphs, bullets and clickable URLs/emails, with copy-answer feedback, verified source chips (case study, live app, source code, profile or credential) and context-aware follow-up questions. A compact "how it works" strip explains Ask → Retrieve → Cite.
  - **Deeper grounded engine** — the deterministic knowledge engine (`src/lib/agentEngine.js` + `src/lib/agentMeta.js`) built from the same verified data that powers the site (`provider: "knowledge"`) handles deep-dives and comparisons for CareOS and Wanderlust, technology-to-project lookups ("Which projects use Redis?"), AI/LLM work (Wanderlust's Google Gemini trip planner with deterministic fallback, the grounded portfolio agent and IBM AI Fundamentals), per-certification detail, frontend/backend/AI role-fit answers, year milestones, and context follow-ups. Questions about other repositories get an honest "only these two live products are showcased, more lives on GitHub" answer. It answers honestly when a technology is not listed, resists prompt-injection attempts, and never invents experience or features.
  - **Structured API metadata** — `/api/agent` returns `followUps` and `sources` alongside `reply` and `provider` in every mode (local engine, hosted LLM and fallback); the browser sanitises them before rendering.
  - Optional upgrade: add a `GROQ_API_KEY`, `OPENAI_API_KEY`, `GEMINI_API_KEY` or `OPENROUTER_API_KEY` in Vercel and `/api/agent` calls that model with a strict fact-sheet system prompt. If the provider errors or times out, the endpoint falls back to the knowledge engine automatically. The browser also falls back to the local engine if `/api/agent` is unreachable.
  - The agent speaks about Manoj in the third person, never pretends to be him, never invents experience or features, and refuses private/sensitive details.
- **Contact that sends** — name, email, subject and message validation with inline errors and a hidden honeypot field.
  - **Send email** posts to `/api/contact`, which validates again server-side, applies a best-effort per-IP rate limit and relays the message through Resend, Web3Forms or Formspree (see [Environment Variables](#environment-variables)). Success shows a clear "Message sent." state; failures and missing configuration show an honest "Message not sent yet" alert with WhatsApp, `mailto:` and copy-message fallbacks — the UI never fakes a sent state.
  - **Email delivery requires a provider key.** No email credentials are committed to this repository. With no key configured, the endpoint returns `503 EMAIL_NOT_CONFIGURED` immediately; add a `RESEND_API_KEY` (or Web3Forms/Formspree credentials) in Vercel to switch the same button live with no code changes.
  - **Send on WhatsApp** builds a `https://wa.me/916355499709?text=…` click-to-chat link with the composed draft. Validation must pass first, then WhatsApp opens with the message ready for the visitor to press send.
  - Direct copy-email and `mailto:` actions remain available.
- **Résumé — view and download** — the latest one-page PDF at `public/resume.pdf` (900+ DSA problems, 150+ day coding streak, Java/TypeScript/Kubernetes/CI/CD, AI & LLM skills and the current Wanderlust deployment). `View résumé` opens it in a new tab (hero, AI section, footer); `Download résumé` saves it as `Manoj-Kunwar-Resume.pdf` (header, hero, AI section, footer).
- **Dark footer** — lime monogram, oversized wordmark, navigation, social (GitHub, LinkedIn, LeetCode, CodeChef, WhatsApp) and contact links, résumé download, copyright and back-to-top button.
- **Animation with care** — lightweight CSS/IntersectionObserver reveals, count-up stats and hover transitions; everything respects `prefers-reduced-motion`.
- **Accessible** — semantic landmarks, labelled controls, visible focus rings, WCAG AA contrast for text and keyboard-operable dialogs/tabs.
- **SEO and sharing** — title, meta description, canonical URL, Open Graph and Twitter cards with a generated 1200×630 `og.jpg`, JSON-LD Person/WebSite schema, sitemap, robots.txt and web manifest.
- **Performance** — responsive WebP variants (`srcset`/`sizes`) for every project cover and the portrait, lazy loading below the fold, preloaded hero image, Fontsource self-hosted fonts, hashed vendor chunks and no animation/3D libraries.
- **Quality gates** — oxlint, Vitest + React Testing Library (44 tests across components, the agent engine and API handlers), Playwright E2E (30 tests across desktop/tablet/mobile, including header-clipping and 320–1920px overflow checks) and a GitHub Actions CI workflow.

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| UI | React 19, JavaScript (ES modules), JSX |
| Build | Vite 8, PostCSS, Autoprefixer |
| Styling | Tailwind CSS 3, custom design tokens in `src/index.css` and `tailwind.config.js` |
| Icons | lucide-react, inline GitHub/LinkedIn/WhatsApp SVG marks |
| Fonts | Fontsource: Geist Variable, Geist Mono Variable, Instrument Serif (self-hosted) |
| State & logic | React hooks, IntersectionObserver, `requestAnimationFrame` |
| Serverless API | Vercel Node functions (`/api/agent`, `/api/contact`) with shared helpers in `server/`; the same handlers are mounted by a Vite dev/preview middleware so local tests exercise real endpoints |
| AI (optional) | Groq, OpenAI, Gemini or OpenRouter chat-completions API; built-in grounded knowledge engine when no key is set |
| Email (optional) | Resend, Web3Forms or Formspree (configured via environment variables) |
| Messaging | WhatsApp click-to-chat (`wa.me`) |
| Testing | Vitest, React Testing Library, user-event, jsdom, Playwright |
| Linting | oxlint |
| CI/CD | GitHub Actions, Vercel |

No database and no secrets are required to build or run the site: the AI agent works with zero configuration, WhatsApp click-to-chat works with zero configuration, and the contact form needs only an email provider key (such as a free Resend API key) before the **Send email** button can deliver.

---

## Project Structure

```text
portfolio/
├── .env.example                   # Placeholder list of optional provider keys
├── .github/workflows/ci.yml       # Lint, unit tests and production build on push/PR
├── api/
│   ├── agent.js                   # POST /api/agent — hybrid LLM + grounded engine
│   └── contact.js                 # POST /api/contact — validated email relay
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
├── server/
│   ├── agentPrompt.js             # Verified fact sheet + strict grounding system prompt
│   ├── email.js                   # Resend / Web3Forms / Formspree sending and error codes
│   ├── http.js                    # JSON body parsing, rate limiting, escaping helpers
│   └── llm.js                     # OpenAI-compatible provider calls
├── src/
│   ├── App.jsx                    # Page composition and case-study state
│   ├── main.jsx                   # React entry + font imports
│   ├── index.css                  # Tailwind layers, tokens and utilities
│   ├── components/
│   │   ├── layout/                # Header, MobileDock, Footer
│   │   ├── sections/              # Hero, StatsBand, Work, About, Journey, Toolkit, Agent, Contact
│   │   ├── ui/                    # Logo, Reveal, CountUp, SectionHeading, BrandIcons, AgentMessage
│   │   └── work/                  # FeaturedProject, CaseStudySheet
│   ├── data/
│   │   ├── profile.js             # Identity, nav, stats, education, certifications, socials
│   │   ├── projects.js            # Case-study content for CareOS and Wanderlust
│   │   ├── skills.js              # Skill groups
│   │   └── journey.js             # Timeline, coding stats and profiles
│   ├── hooks/                     # useActiveSection, useReveal, useScrollLock, useScrollProgress
│   ├── lib/
│   │   ├── agentClient.js         # /api/agent client with local fallback + metadata sanitising
│   │   ├── agentEngine.js         # Deterministic grounded answer engine and intent router
│   │   ├── agentMeta.js           # Per-topic follow-up prompts and verified source links
│   │   ├── contact.js             # Validation, mailto + WhatsApp link builders
│   │   ├── icons.js               # Narrow lucide-react icon re-export (aliased in vite.config.js)
│   │   ├── images.js              # Responsive image helpers
│   │   └── scroll.js              # Smooth scrolling and clipboard helpers
│   └── test/                      # Vitest setup, component, engine and API handler tests
├── index.html                     # HTML shell, SEO/Open Graph/JSON-LD metadata
├── tailwind.config.js             # Palette, typography, shadows, keyframes
├── vite.config.js                 # Build chunks, local /api middleware and Vitest config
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

Open the URL Vite prints (by default <http://localhost:5173>). Content lives in `src/data/` — update profile details, projects, skills or journey entries there instead of hardcoding them in components. The fact sheet used by the AI agent is generated from the same files, so updating `src/data/` keeps the site and the agent in sync.

The Vite dev server (and `npm run preview`) mounts the real `/api/agent` and `/api/contact` handlers as middleware, so the chat and contact form work locally without the Vercel CLI.

Useful scripts:

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite dev server with hot reload and local `/api` handlers |
| `npm run build` | Create the optimized production build in `dist/` |
| `npm run preview` | Serve the production build locally (with local `/api` handlers) |
| `npm run lint` | Run oxlint |
| `npm run test` | Run Vitest unit/component/API tests once |
| `npm run test:watch` | Run Vitest in watch mode |
| `npm run test:e2e` | Run Playwright tests (install browsers once with `npx playwright install chromium`) |
| `npm run check` | Lint, unit tests and production build in sequence |

---

## Environment Variables

**None are required to build or run the site**, but automatic email delivery needs one of the contact provider keys below. The AI agent and WhatsApp click-to-chat work with zero configuration. Use `.env.local` locally and Vercel → Project → Settings → Environment Variables in production. Never commit real credentials; `.gitignore` excludes `.env` and `.env.*` (except `.env.example`).

### AI agent (`/api/agent`)

| Variable | Purpose |
| --- | --- |
| `GROQ_API_KEY` | Use Groq (`llama-3.3-70b-versatile` by default) for generated replies |
| `OPENAI_API_KEY` | Use OpenAI (`gpt-4o-mini` by default) |
| `GEMINI_API_KEY` | Use Google Gemini (`gemini-2.5-flash` by default) |
| `OPENROUTER_API_KEY` | Use OpenRouter (`openai/gpt-4o-mini` by default) |
| `AGENT_PROVIDER` | Optional: force one provider (`groq`, `openai`, `gemini`, `openrouter`) |
| `AGENT_MODEL` | Optional: override the model name |

Provider priority without `AGENT_PROVIDER`: Groq → OpenAI → Gemini → OpenRouter. With no key set, the endpoint returns answers from the built-in grounded engine (`provider: "knowledge"`). With a key set, any provider error, timeout (18s) or empty reply falls back to the grounded engine for that request, so the chat never breaks. The system prompt is built from `src/data` and forbids inventing employers, experience, project features or private details. Responses always include `followUps` (suggested next questions) and `sources` (verified case-study, profile or credential links) alongside `reply` and `provider`, whether the answer came from the hosted model, the local engine or a fallback.

### Contact email (`/api/contact`)

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Send via [Resend](https://resend.com) (recommended for reliable delivery) |
| `CONTACT_TO_EMAIL` | Destination inbox (defaults to `manojkunwar626@gmail.com`) |
| `CONTACT_FROM_EMAIL` | Verified sender for Resend (defaults to `Portfolio <onboarding@resend.dev>`) |
| `WEB3FORMS_ACCESS_KEY` | Send via [Web3Forms](https://web3forms.com) |
| `FORMSPREE_FORM_ID` | Send via [Formspree](https://formspree.io) |
| `CONTACT_PROVIDER` | Optional: force `resend`, `web3forms` or `formspree` |

Provider priority without `CONTACT_PROVIDER`: Resend → Web3Forms → Formspree. **With no provider credentials set, `/api/contact` returns HTTP 503 with code `EMAIL_NOT_CONFIGURED`** and the UI shows an honest "Message not sent yet" alert with WhatsApp, `mailto:` and copy-message fallbacks. To turn the **Send email** button live, add a provider key in Vercel — for example a free [Resend](https://resend.com) key (verify a sender domain, or use `onboarding@resend.dev` as `CONTACT_FROM_EMAIL` for testing to your own inbox) and redeploy. No code changes are needed.

> Zero-config relays such as FormSubmit were evaluated and deliberately not used: FormSubmit's Cloudflare challenge blocks requests from Vercel's serverless runtime (HTTP 403) and browser-side requests took 30–70 seconds in testing. Returning an honest configuration error plus working WhatsApp and email-app fallbacks is safer than a relay that silently fails.

The endpoint validates every field again on the server, caps message length (5,000 characters), strips CR/LF from header fields, escapes HTML for the email body, silently accepts honeypot submissions, and applies a best-effort in-memory rate limit (6 messages / 10 minutes per IP; 40 agent questions / 5 minutes per IP). Serverless rate limits are per instance and are a speed bump, not a global quota.

### WhatsApp

No API key or Meta Business account is needed. **Send on WhatsApp** opens `https://wa.me/916355499709?text=<draft>` in WhatsApp Web or the app; the visitor presses send themselves. The form is validated first, and the same draft is re-encoded as fields change.

---

## Production Build

```bash
npm run build
npm run preview
```

The build output is written to `dist/`. The current build is roughly 149 kB app JS (41 kB gzip), 181 kB React vendor JS (57 kB gzip), 16 kB icons vendor JS (6.4 kB gzip) and 65 kB CSS (12.2 kB gzip), plus self-hosted font files and static images. `vite.config.js` aliases `lucide-react` to `src/lib/icons.js` so only the 35 icons the site uses are resolved and bundled instead of the package's ~1,700-module barrel entry.

---

## Deployment

The site is deployed on **Vercel** from the `main` branch of this repository:

- **Framework preset:** Vite
- **Install command:** `npm install`
- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Node version:** 22.x (declared in `package.json`)
- **Functions:** `api/agent.js` and `api/contact.js` are detected automatically from the `api/` directory and exposed at `/api/agent` and `/api/contact`; no `rewrites` are needed.

`vercel.json` pins these settings and adds baseline security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`).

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
- WhatsApp: [wa.me/916355499709](https://wa.me/916355499709)
- Phone: [+91 63554 99709](tel:+916355499709)
- GitHub: [github.com/manoj-kunwar](https://github.com/manoj-kunwar)
- LinkedIn: [linkedin.com/in/manoj-kunwar56](https://www.linkedin.com/in/manoj-kunwar56)
- LeetCode: [leetcode.com/u/Manojkunwar](https://leetcode.com/u/Manojkunwar/)
- CodeChef: [codechef.com/users/manojkunwar_76](https://www.codechef.com/users/manojkunwar_76)
- Resume: [`public/resume.pdf`](public/resume.pdf)

---

## License

No open-source license has been added to this repository yet. The source code, written content, resume and images are © 2026 Manoj Kunwar. Please contact me before reusing them.
