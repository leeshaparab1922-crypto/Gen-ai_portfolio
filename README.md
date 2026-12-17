# Sanika Parab — Personal Portfolio

A responsive, accessible personal portfolio website built with semantic **HTML5**, modular **CSS3** (with custom properties and dark/light themes), and **vanilla ES6 JavaScript**, paired with a **Vercel serverless Gemini API chatbot** at `/api/chat`.

## Features

- **Single source of truth:** All portfolio content lives in [`js/data.js`](js/data.js) and is shared by both the browser UI and the `/api/chat` serverless function.
- **Responsive & accessible:** Mobile-first layout designed from `320px` up to desktop, skip-to-content link, keyboard navigation, WCAG AA+ contrast across light and dark themes, and scroll reveals that respect `prefers-reduced-motion`.
- **Sections:** Hero (with downloadable resume and Contact CTA), About, Skills (6 grouped categories), Projects (6 uniform solo-build cards with category filters), Experience & Education (plus IDEATHON 2026 achievement), Certifications, Contact (with copy-to-clipboard email and `mailto:` composer), and Footer.
- **SEO ready:** Meta description, Open Graph and Twitter card tags, JSON-LD `Person` structured data, and custom SVG monogram favicon.
- **Grounded Gemini AI assistant:** Floating chat widget with suggested questions, typing indicator, character counter (`500` chars max), conversation history cap (`8` turns), error handling, `Escape`-to-close, and plain-text rendering (`textContent`) to prevent XSS.
- **Security hardening:** `GEMINI_API_KEY` stays strictly on the server (sent via the `x-goog-api-key` header, never in query strings, HTML, client JS, or Git). Includes `POST`-only enforcement, JSON content-type and origin checks, body size limit, basic per-instance rate limiting, CSP headers, and `.env` in `.gitignore`.

## Project Structure

```text
genai_portfolio_project/
├── index.html                        # Semantic HTML5 shell, SEO & Open Graph tags
├── favicon.svg                       # Custom monogram favicon
├── vercel.json                       # Security & caching headers
├── package.json                      # ESM config & dev script (zero npm deps)
├── .gitignore                        # Excludes .env, .env.*, .vercel, node_modules
├── .env.example                      # Safe placeholder env template
├── assets/
│   ├── og-image.svg                  # Social preview graphic
│   ├── profile.jpg                   # Cropped professional headshot for Hero
│   └── resume/
│       └── Sanika_Parab_Resume.pdf   # Resume PDF served for Hero download
├── css/
│   ├── tokens.css                    # Light/dark color, font, and spacing variables
│   ├── base.css                      # Reset, typography, focus rings, reduced motion
│   ├── layout.css                    # Header, mobile drawer, grids, breakpoints
│   └── components.css                # Cards, portrait frame, timeline, forms, chatbot
├── js/
│   ├── theme-init.js                 # Early CSP-safe theme initialization
│   ├── data.js                       # Centralized portfolio data (shared with API)
│   ├── theme.js                      # Dark/light toggle + prefers-color-scheme
│   ├── render.js                     # Safe DOM rendering from data.js
│   ├── nav.js                        # Mobile menu, active nav highlight, email form
│   ├── motion.js                     # Reduced-motion-safe IntersectionObserver reveals
│   ├── chat.js                       # Floating chatbot UI & plain-text rendering
│   └── main.js                       # App bootstrap
├── api/
│   └── chat.js                       # Vercel serverless endpoint (POST /api/chat)
└── scripts/
    └── dev-server.mjs                # Zero-dependency local dev server + /api/chat
```

## Updating Portfolio Content

Edit [`js/data.js`](js/data.js) to update profile details, skills, projects, experience, education, achievements, certifications, or chatbot suggested prompts. Both the rendered website and the chatbot's grounded context update automatically.

To replace the downloadable resume, overwrite `assets/resume/Sanika_Parab_Resume.pdf` (keep the filename or update `profile.resumePath` in `js/data.js`).

> **Note:** Remember to update the `og:image` and `twitter:image` URLs in `index.html` to absolute `https://your-domain.vercel.app/assets/og-image.svg` URLs after deploying if you want rich link previews on social platforms. (Some platforms prefer PNG for `og:image`.)

## Local Setup

Requirements: **Node.js 20+** (no `npm install` needed — zero external dependencies).

1. **Create your `.env` file** from the example template:
   - PowerShell:
     ```powershell
     Copy-Item .env.example .env
     ```
   - macOS / Linux:
     ```bash
     cp .env.example .env
     ```
2. **Add your Gemini API key** to `.env` (get a key from Google AI Studio):
   ```env
   GEMINI_API_KEY=your_new_gemini_api_key
   GEMINI_MODEL=gemini-3.8-flash
   ```
   Never commit `.env` to Git.
3. **Start the local server** (serves both static files and `POST /api/chat`):
   ```bash
   npm run dev
   ```
4. Open `http://127.0.0.1:3000` in your browser.

*(Optional)* If you have the Vercel CLI installed, you can also test using `vercel dev` to mirror Vercel's runtime.

## Environment Variables

| Variable | Required | Default | Description |
|---|---|---|---|
| `GEMINI_API_KEY` | Yes (for chatbot) | — | Server-side Google Gemini API key read only by `api/chat.js`. |
| `GEMINI_MODEL` | No | `gemini-3.8-flash` | Gemini model ID used with `generateContent`. |

## Deploying to Vercel

1. Push this repository to GitHub (double-check `git status` to confirm `.env` is **not** staged or committed).
2. Sign in to [Vercel](https://vercel.com) and click **Add New → Project**.
3. Import your GitHub repository.
4. Keep the Framework Preset as **Other** (no build command or output directory needed — Vercel automatically serves static files and deploys `api/chat.js` as a serverless function at `/api/chat`).
5. Under **Project Settings → Environment Variables**, add:
   - `GEMINI_API_KEY` = your Google Gemini API key
   - `GEMINI_MODEL` = `gemini-3.8-flash` *(optional)*
6. Click **Deploy**.
7. Test the live URL:
   - Toggle dark/light mode and check mobile, tablet, and desktop layouts.
   - Verify Resume Download, GitHub links, LinkedIn link, and email copy button.
   - Open the **Ask AI** widget and test a portfolio question plus an out-of-scope question.

## Security Notes

- If an API key is ever pasted into chat, screenshots, or Git history, **revoke and rotate it immediately** in Google AI Studio.
- `api/chat.js` uses a lightweight in-memory per-instance rate limiter (12 requests/minute, 50/hour per IP). Because serverless instances reset on cold starts and scale horizontally, add a shared store (such as Upstash Redis / Vercel KV) if you expect high public traffic.
