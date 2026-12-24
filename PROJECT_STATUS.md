# Project Status — Manoj Kunwar Portfolio

_Last updated: 2026-12-24 (commit `e547f7d`)_

- **Repository:** `https://github.com/manoj-kunwar/portfolio` (branch `main`)
- **Production:** `https://portfolio-three-ashen-84.vercel.app/`
- **Stack:** React 19, Vite 8, Tailwind CSS 3, lucide-react, Fontsource (Geist / Geist Mono / Instrument Serif), Vercel Node functions (`/api/agent`, `/api/contact`)
- **Tests / tooling:** Vitest + Testing Library (component, agent-engine and API-handler suites), Playwright E2E (desktop / tablet / mobile), oxlint, GitHub Actions CI

## Verified checks

| Check | Command | Result |
|---|---|---|
| Lint | `npm run lint` | Pass (no findings) |
| Unit tests | `npm run test` | Pass — 36/36 tests across 3 files (`app.test.jsx`, `agent.test.js`, `api.test.js`) |
| Production build | `npm run build` | Pass — app JS 115.5 kB (32.1 kB gzip), React vendor 181.0 kB (56.9 kB gzip), icons vendor 15.5 kB (6.2 kB gzip), CSS 55.4 kB (10.6 kB gzip) |
| E2E tests | `npm run test:e2e` | Pass — 27/27 (desktop 1440, tablet 768, mobile Pixel 7, breakpoints 320–1920) |
| Lighthouse (mobile, live production) | Performance / Accessibility / Best Practices / SEO | 99 / 100 / 100 / 100 (second run 93 due to local network variance; local preview 97 / 100 / 100 / 100) |
| Lighthouse (desktop, live production) | Performance / Accessibility / Best Practices / SEO | 100 / 100 / 100 / 100 (local preview also 100 / 100 / 100 / 100) |
| Live browser QA | Chromium at 1440 / 768 / 390, breakpoints 320–1920 | Pass — no console errors, failed requests, broken images or horizontal overflow; 4 résumé links; AI chat, WhatsApp drafts, contact error + fallbacks all verified |
| Live API checks | `POST /api/agent`, `GET /api/agent`, `POST /api/contact` | `POST /api/agent` → 200 `{ provider: "knowledge", reply }`; `GET /api/agent` → 405; invalid contact payload → 400 with field errors; valid payload with no email key → 503 `EMAIL_NOT_CONFIGURED` |
| Live static assets & headers | `/resume.pdf`, `/og.jpg`, `/assets/careos.webp`, `/robots.txt`, `/sitemap.xml`, `/site.webmanifest`, `/favicon.svg` | All HTTP 200 with correct content types; security headers present (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`) |

## Features shipped

- **Grounded AI agent** (`#assistant`, section 05, in desktop nav and mobile dock as **AI**)
  - Zero-config default: a deterministic knowledge engine built from the same `src/data` facts that power the site (`provider: "knowledge"`). It answers identity, project deep-dives, follow-ups, skills, DSA record, education, certifications, fit and availability questions in the third person and returns an honest "not listed" fallback for anything outside verified facts.
  - Optional hosted LLM upgrade: setting `GROQ_API_KEY`, `OPENAI_API_KEY`, `GEMINI_API_KEY` or `OPENROUTER_API_KEY` in Vercel makes `/api/agent` call that model with a strict fact-sheet system prompt (`AGENT_PROVIDER` / `AGENT_MODEL` optional overrides); provider errors or timeouts fall back to the knowledge engine per request.
  - The browser client also falls back to the local engine if `/api/agent` is unreachable.
- **Contact form built to send for real** (`#contact`, section 06)
  - `POST /api/contact` re-validates every field server-side, caps message length at 5,000 characters, strips CR/LF from header fields, escapes HTML in the email body, silently accepts honeypot submissions and applies a best-effort per-IP rate limit.
  - Supported providers: Resend → Web3Forms → Formspree (priority order; `CONTACT_PROVIDER` override). Success shows a clear "Message sent." state; failures and missing configuration show an honest "Message not sent yet" alert with working WhatsApp, `mailto:` and copy-message fallbacks. The UI never fakes a sent state.
  - **Send on WhatsApp** validates the form first, then opens `https://wa.me/916355499709?text=<composed draft>` so the visitor presses send in WhatsApp. No API key or Meta account is needed.
- **Résumé download** — header, hero, AI section and footer links use `download="Manoj-Kunwar-Resume.pdf"` pointing at `public/resume.pdf`.
- **Profile links** — labelled GitHub, LinkedIn, LeetCode and CodeChef links in the hero ("Find me on"), plus WhatsApp in the footer and contact area.
- **Docs** — `.env.example` with placeholder optional variables, updated `README.md`, refreshed `docs/screenshots/` (`assistant.png`, `contact.png`, `desktop-home.png`, `mobile-home.png`) and updated SEO/OG/Twitter meta copy.

## Environment / activation status

- **No secrets or API keys are present locally or committed to the repository.** `.env.example` contains placeholder comments only.
- **AI agent:** live at `/api/agent` using the grounded knowledge engine (`provider: "knowledge"`). A generative hosted LLM activates only after an owner adds one provider key in Vercel and redeploys.
- **Email delivery:** live at `/api/contact` but **returns `503 EMAIL_NOT_CONFIGURED` until an email provider key is added in Vercel** (for example `RESEND_API_KEY`, plus an optional verified `CONTACT_FROM_EMAIL`). This is intentional and honest: the zero-config FormSubmit relay was tested live and rejected Vercel serverless requests via Cloudflare (HTTP 403) while browser-side requests took 30–70 seconds and still required inbox activation, so it was removed. WhatsApp click-to-chat, `mailto:` and copy-message fallbacks work today with zero configuration.
- **WhatsApp:** click-to-chat only — opens the visitor's WhatsApp with the composed message pre-filled; delivery depends on the visitor pressing send inside WhatsApp.

## Content and assets

- All profile metrics are aligned with the resume: 955+ DSA problems across five platforms, peak LeetCode rating 1666 (30+ rated contests), CodeChef max 1386, 266+ day streak, CGPA 7.64, plus verified project facts from the resume and project READMEs.
- Project covers and the portrait are WebP with responsive `640w` / `960w` / `1200w` (and `320w` portrait) variants; `public/og.jpg` is a 1200×630 social preview generated from the live hero.
- `docs/screenshots/` contains real captures referenced from `README.md`.
- `vercel.json` pins the Vite build settings and baseline security headers; Vercel auto-detects `api/agent.js` and `api/contact.js` from the `api/` directory.
- `public/resume.pdf` is the current one-page resume.

## Notes

- History from the original repository is preserved; all changes are committed on top of `main` (`23b4c80`, `6e8f002`, `e547f7d`).
- No internship or employment history appears in the resume, so none is shown on the site or claimed by the AI agent.
- The project and the AI agent never claim prescriptions, pharmacy or health-monitoring features for CareOS, nor payments/bookings for Wanderlust, because those are not part of the verified implementations.
- External platforms that block automated checks (LinkedIn, LeetCode, Codeforces) were verified by link format and manual availability, not by HTTP status.
- On the QA machine, DNS for the Vercel domain repeatedly resolved to anycast addresses that intermittently timed out; live checks were retried and, where needed, pinned to a working Vercel anycast IP (`216.198.79.131`). The transient failures were local network path issues, not application errors.
