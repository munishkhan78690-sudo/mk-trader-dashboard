# MK Trader Pro — Next.js App

One deployable Next.js 14 (App Router) app that combines all 10 previously
prototyped screens behind a shared login, session, and sidebar navigation —
instead of 10 separate standalone HTML files.

## How it's put together

- **`app/login`** — real login/signup/OTP/forgot-password flow (native React).
- **`app/(app)/`** — a route group for everything *after* login. Its `layout.js`
  checks the session (via `lib/SessionContext.js`) and redirects to `/login`
  if you're not signed in; otherwise it wraps every page in `AppShell`
  (topbar + ticker + sidebar nav).
- Each screen inside `(app)/` — Strategy Builder, Backtesting, Forward Testing,
  Live Trading, News Filter, AI Assistant, Live Chat, Portfolio, Reports — is the
  **original prototype's HTML/CSS/JS, mechanically ported into a React component**:
  the markup and styles are injected once, and the original vanilla-JS logic
  (canvas charts, backtest engine, live-simulation intervals, etc.) runs inside a
  `useEffect`, with all `setInterval`/`setTimeout`/event listeners tracked and
  cleaned up automatically when you navigate away. Nothing was rewritten from
  scratch, so all the original interactivity (drawing tools, backtest math,
  paper-trading simulation, news-filter countdown, etc.) works exactly as before.
- **`lib/SessionContext.js`** — session state (`email`, `activeStrategy`,
  `brokerConnected`), persisted to `localStorage` so refreshing doesn't log you out.
- **`lib/storagePolyfill.js`** + **`components/ClientBootstrap.js`** — the original
  prototypes used `window.storage` (a key-value API only available inside the
  claude.ai artifact preview). Outside of that environment it doesn't exist, so
  this polyfills it with `localStorage` using the same method signatures — Save/Load
  Strategy and Save API Keys work unchanged.
- **`app/api/ai/route.js`** — a real backend proxy. The AI Assistant and Live Chat's
  "AI Chat" now call `/api/ai` (same origin) instead of `api.anthropic.com` directly,
  so your Anthropic API key lives only in a server-side environment variable and is
  never exposed to the browser.

## Setup

Requires Node 18+.

```bash
npm install
cp .env.example .env.local   # then fill in ANTHROPIC_API_KEY
npm run dev
```

Open http://localhost:3000 → redirects to `/login`. Log in with any email/password
(mock auth for now — swap in real calls to your backend's `/api/auth/*` once it exists)
and you'll land on the Dashboard, then Demo or Live mode.

## Folder structure

```
app/
  login/                → auth flow (React, outside the session guard)
  (app)/                 → everything after login (session-guarded)
    layout.js             → redirects to /login if not signed in, renders AppShell
    dashboard/
    demo/strategy-builder, demo/backtest, demo/forward-test
    live/trading
    settings/news-filter
    ai-assistant/, chat/, portfolio/, reports/
  api/ai/route.js        → server-side Anthropic proxy
components/
  AppShell.js             → topbar + sidebar nav, shown on every page after login
  ClientBootstrap.js       → installs the window.storage polyfill on mount
  TickerTape.js
lib/
  SessionContext.js        → session state, localStorage-backed
  storagePolyfill.js
public/legacy/              → original standalone HTML prototypes, kept for reference
```

## Deploying

1. Push this folder to a GitHub repo.
2. **Vercel** → Import the repo (auto-detects Next.js) → add `ANTHROPIC_API_KEY`
   (and `NEXT_PUBLIC_API_BASE_URL` once your backend exists) under
   Settings → Environment Variables → Deploy.
3. For the rest of the platform (real auth, real Delta Exchange integration, database),
   build the Node/Express + PostgreSQL + Redis backend described in
   `MK-Trader-Pro-Architecture-Plan.docx` and deploy it separately (Railway/Render/AWS).
   Point `NEXT_PUBLIC_API_BASE_URL` at it and start replacing the mock data generators
   inside each ported page with real `fetch()` calls.

See `.env.example` for the environment variables this project itself needs.
