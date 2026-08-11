# Hello Freshers 👋 — Anonymous Q&A Wall

A fun, single-page site for fresher induction events:
- "Hello Freshers, kaise ho?" hero
- Anonymous question box (no login, no names stored)
- Basic profanity filter — no gaali-waali gets posted
- Live-updating wall of anonymous messages, shared across everyone
  currently viewing the page (polls every 4s)

## How the wall works

Messages are stored in a Netlify Database (managed Postgres), so:
- Everyone viewing the site sees the same live wall — great for a single
  event
- The wall **survives** redeploys and cold starts — messages persist
  between visits
- The last 200 messages are kept; older ones are dropped automatically

## Deploy to Netlify

Connect this repo in the Netlify UI (or via `netlify init`) and deploy —
the `@netlify/plugin-nextjs` runtime and a Netlify Database are already
configured, so no extra setup is needed beyond the initial connection.

## Customizing

- Edit the headline/subtitle text in `app/page.js`
- Edit colors/animations in `app/globals.css`
- Edit/extend the blocked-words list in `app/lib/profanity.js`
  (`BLOCKED_WORDS` array) — it's intentionally a basic filter, not exhaustive
- Messages auto-cap at the last 200 stored (`MAX_STORED` in
  `app/api/messages/route.js`)

## Local testing (optional)

```bash
npm install
npm run dev
```
