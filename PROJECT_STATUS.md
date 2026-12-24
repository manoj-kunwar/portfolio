# Project Status — Manoj Kunwar Portfolio

_Last updated: 2026-12-24 (commit `d08083b`)_

- **Repository:** `https://github.com/manoj-kunwar/portfolio` (branch `main`)
- **Production:** `https://portfolio-three-ashen-84.vercel.app/`
- **Stack:** React 19, Vite 8, Tailwind CSS 3, lucide-react, Fontsource (Geist / Geist Mono / Instrument Serif), Vercel Node functions (`/api/agent`, `/api/contact`)
- **Tests / tooling:** Vitest + Testing Library (component, agent-engine and API-handler suites), Playwright E2E (desktop / tablet / mobile), oxlint, GitHub Actions CI

## Verified checks

| Check | Command | Result |
|---|---|---|
| Lint | `npm run lint` | Pass (no findings) |
| Unit tests | `npm run test` | Pass — 44/44 tests across 3 files (`app.test.jsx`, `agent.test.js`, `api.test.js`) |
| Production build | `npm run build` | Pass — app JS 145.6 kB (40.8 kB gzip), React vendor 181.0 kB (56.9 kB gzip), icons vendor 16.1 kB (6.3 kB gzip), CSS 56.8 kB (10.9 kB gzip) |
| E2E tests | `npm run test:e2e` | Pass — 30/30 (desktop 1440, tablet 768, mobile Pixel 7, breakpoints 320–1920; run with `--workers=1` after ignoring Playwright output folders in the Vite watcher) |
| Lighthouse (mobile, live production) | Performance / Accessibility / Best Practices / SEO | 98 / 100 / 100 / 100 (Lighthouse 13.9.1: FCP 0.9 s, LCP 2.3 s, TBT 70 ms, CLS 0; local preview 95–96 / 100 / 100 / 100) |
| Lighthouse (desktop, live production) | Performance / Accessibility / Best Practices / SEO | 100 / 100 / 100 / 100 (Lighthouse 13.9.1: FCP 0.3 s, LCP 0.5 s, TBT 0 ms, CLS 0.003; one earlier run scored 97 due to Speed Index variance, retry returned 100) |
| Live browser QA | Chromium at 1440 / 768 / 390, breakpoints 320–1920 | Pass — no console errors, failed requests, broken images or horizontal overflow at 320 / 375 / 390 / 430 / 768 / 1024 / 1440 / 1920; upgraded AI agent verified live at all three viewports: 6 topic shortcuts and 6 starter prompts, AI & LLM topic answer with CineMatch AI source chip, follow-up chip continues the thread, CareOS reply renders linkified URLs plus Live app / Source code chips, Copy answer shows "Answer copied", follow-up "How was CareOS built?" returns the architecture; contact form still reports `EMAIL_NOT_CONFIGURED` honestly; live JS/CSS hashes match the local build. After the copy pass, the live page was re-checked at 1440 / 390 / 320: updated hero, project, journey, toolkit, agent, contact and footer copy present, meta description updated, zero console errors and zero horizontal overflow; live JS hash matches the local build (`index-BtzdinFd.js`) |
| Live API checks | `POST /api/agent`, `GET /api/agent`, `POST /api/contact` | `POST /api/agent` → 200 `{ provider: "knowledge", reply, followUps, sources }` (verified for "Compare CareOS and Wanderlust" → 3 follow-ups + CareOS/Wanderlust live sources, and "Which projects use LangChain?" → honest none-of-four answer citing CineMatch AI); `GET /api/agent` → 405; valid contact payload with no email key → 503 `EMAIL_NOT_CONFIGURED` |
| Live static assets & headers | `/assets/manoj-profile*.webp`, `/assets/manoj-about.webp`, `/resume.pdf`, `/og.jpg`, `/robots.txt`, `/sitemap.xml`, `/site.webmanifest` | All HTTP 200 with correct content types and matching local SHA-256 hashes; security headers present (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`) |

## Features shipped

- **Portfolio copy polished across the whole site** — every visible string was reviewed and rewritten for clear, professional, consistent English: hero intro and availability pill, About story and values, all four project case studies (summaries, overviews, problems, build notes, engineering highlights), journey milestones, toolkit descriptions, AI agent feature/steps copy, contact invitation, footer tagline, page meta/Open Graph/Twitter descriptions and certificate notes. Verified facts, metrics, links and dates are unchanged; spelling is kept consistent in British English (`optimisation`, `authorised`, `organisation`, `programme`, `résumé`).
- **Portraits replaced with black-and-white studio photos** — both supplied studio portraits now power the site: the straight-on portrait is the hero image and the tilted portrait is the About image. Old colour laptop/desk photos are gone from `public/assets/`, `public/og.jpg` and `docs/screenshots/`.
- **Skills and certifications updated** — the technical toolkit now has six groups: Frontend, **AI Engineering** (LLMs, RAG, LangChain, Embeddings, Vector Databases), Backend, Data, Cloud & DevOps and Core CS. TypeScript sits in Frontend and Java in Core CS. The About section lists a fourth credential: **Introduction to Internet of Things — Elite, NPTEL · IIT Kharagpur** (12-week course, Jul–Oct 2026, 79%, linked to the certificate). The grounded AI agent picks up the new skills and certification automatically from `src/data/`.
- **Grounded AI agent** (`#assistant`, section 05, in desktop nav and mobile dock as **AI**) — upgraded with a richer interface and a deeper grounded engine:
  - **UI:** six-topic launchpad (Projects, Tech stack, AI & LLM, DSA record, Role fit, Certifications), six starter prompts in a two-column card grid, rich message rendering (paragraphs, bullets, clickable URLs and email links), copy-answer button with "Copied" confirmation, verified source chips per answer, context-aware follow-up chips ("Keep exploring"), typing label, reset, wider conversation log and a three-step "Ask → Retrieve → Cite" strip under the chat. Reduced-motion rules respected; no horizontal overflow 320–1920px.
  - **Engine:** zero-config deterministic knowledge engine (`provider: "knowledge"`) built from the same `src/data` facts that power the site. New intents cover project comparisons ("CareOS vs Wanderlust"), technology-to-project lookups ("Which projects use Redis?"), AI/LLM depth (AI Engineering skills, CineMatch AI repo with LangChain & Gemini, IBM AI Fundamentals, the grounded agent itself), per-certification detail, frontend/backend/AI role-fit answers, year milestones ("What did he ship in 2025?"), other-repo detail, platform-specific DSA profiles, an honest "not listed in the toolkit" answer for unlisted technologies (e.g. Kubernetes, Python) and a prompt-injection guard. Follow-up questions stay scoped to the project being discussed and no longer hijack general questions like "What is his tech stack?".
  - **Metadata:** every reply carries `followUps` and verified `sources` (`src/lib/agentMeta.js`) from `/api/agent` in local, hosted-LLM and fallback modes; the browser client sanitises both before rendering, and the local fallback attaches them too.
  - Optional hosted LLM upgrade: setting `GROQ_API_KEY`, `OPENAI_API_KEY`, `GEMINI_API_KEY` or `OPENROUTER_API_KEY` in Vercel makes `/api/agent` call that model with a strict fact-sheet system prompt (`AGENT_PROVIDER` / `AGENT_MODEL` optional overrides); provider errors or timeouts fall back to the knowledge engine per request.
  - The browser client also falls back to the local engine if `/api/agent` is unreachable.
- **Contact form built to send for real** (`#contact`, section 06)
  - `POST /api/contact` re-validates every field server-side, caps message length at 5,000 characters, strips CR/LF from header fields, escapes HTML in the email body, silently accepts honeypot submissions and applies a best-effort per-IP rate limit.
  - Supported providers: Resend → Web3Forms → Formspree (priority order; `CONTACT_PROVIDER` override). Success shows a clear "Message sent." state; failures and missing configuration show an honest "Message not sent yet" alert with working WhatsApp, `mailto:` and copy-message fallbacks. The UI never fakes a sent state.
  - **Send on WhatsApp** validates the form first, then opens `https://wa.me/916355499709?text=<composed draft>` so the visitor presses send in WhatsApp. No API key or Meta account is needed.
- **Résumé download** — header, hero, AI section and footer links use `download="Manoj-Kunwar-Resume.pdf"` pointing at `public/resume.pdf`.
- **Profile links** — labelled GitHub, LinkedIn, LeetCode and CodeChef links in the hero ("Find me on"), plus WhatsApp in the footer and contact area.
- **Docs** — `.env.example` with placeholder optional variables, updated `README.md` (agent features, UI, metadata contract and file tree), refreshed `docs/screenshots/` (`desktop-home.png`, `mobile-home.png`, `about.png`, `projects.png`, `assistant.png` and `contact.png` all recaptured from the current build with the polished copy) and updated SEO/OG/Twitter meta copy with a regenerated `public/og.jpg`.

## Environment / activation status

- **No secrets or API keys are present locally or committed to the repository.** `.env.example` contains placeholder comments only.
- **AI agent:** live at `/api/agent` using the grounded knowledge engine (`provider: "knowledge"`). A generative hosted LLM activates only after an owner adds one provider key in Vercel and redeploys.
- **Email delivery:** live at `/api/contact` but **returns `503 EMAIL_NOT_CONFIGURED` until an email provider key is added in Vercel** (for example `RESEND_API_KEY`, plus an optional verified `CONTACT_FROM_EMAIL`). This is intentional and honest: the zero-config FormSubmit relay was tested live and rejected Vercel serverless requests via Cloudflare (HTTP 403) while browser-side requests took 30–70 seconds and still required inbox activation, so it was removed. WhatsApp click-to-chat, `mailto:` and copy-message fallbacks work today with zero configuration.
- **WhatsApp:** click-to-chat only — opens the visitor's WhatsApp with the composed message pre-filled; delivery depends on the visitor pressing send inside WhatsApp.

## Content and assets

- Site metrics match the résumé PDF currently shipped at `public/resume.pdf`: 955+ DSA problems across five platforms, peak LeetCode rating 1666 (30+ rated contests), CodeChef max 1386, 266+ day streak, CGPA 7.64, plus verified project facts from the resume and project READMEs.
- Portraits are WebP: the hero serves responsive `320w` / `600w` / `941w` variants (`manoj-profile-320.webp`, `manoj-profile.webp`, `manoj-profile-941.webp`) and About serves the full `941×1672` image (`manoj-about.webp`, 50.6 kB). Project covers keep their `640w` / `960w` / `1200w` variants. `public/og.jpg` is a 1200×630 social preview regenerated from the updated hero.
- `docs/screenshots/` contains real captures referenced from `README.md` (desktop home, mobile home and About refreshed after the portrait and credential changes).
- `vercel.json` pins the Vite build settings and baseline security headers; Vercel auto-detects `api/agent.js` and `api/contact.js` from the `api/` directory.
- `public/resume.pdf` is the current one-page resume.

## Notes

- History from the original repository is preserved; all changes are committed on top of `main` (`23b4c80`, `6e8f002`, `e547f7d`, `e134983`, `ab4e52e`, `41cc188`, `30dfd68`, `2087004`, `d08083b`).
- The résumé PDF attached for the IoT certification update (`Manoj_Kunwar (1).pdf`, created 2026-11-24) differs from the shipped `public/resume.pdf` (created 2026-08-04): it lists 780+ DSA problems and a 150+ day streak, adds Kubernetes/CI-CD, and shows only two projects. The site and shipped résumé were intentionally not changed on those points because they were outside the requested scope; confirm which résumé is authoritative before syncing them.
- No internship or employment history appears in the resume, so none is shown on the site or claimed by the AI agent.
- The project and the AI agent never claim prescriptions, pharmacy or health-monitoring features for CareOS, nor payments/bookings for Wanderlust, because those are not part of the verified implementations.
- External platforms that block automated checks (LinkedIn, LeetCode, Codeforces) were verified by link format and manual availability, not by HTTP status.
- On the QA machine, DNS for the Vercel domain repeatedly resolved to anycast addresses that intermittently timed out; live checks were retried and, where needed, pinned to a working Vercel anycast IP (`76.76.21.21` or `216.198.79.131`). The transient failures were local network path issues, not application errors. Lighthouse 13.9.1 was used for the final measurements (Lighthouse 12.8.2 reported `NO_LCP` on Chrome 159 in this environment).
