# Hello Freshers 👋 — Anonymous Q&A Wall

A fun, single-page site for fresher induction events:
- "Hello Freshers, kaise ho?" hero
- Anonymous question box (no login, no names stored)
- Basic profanity filter — no gaali-waali gets posted
- Live-updating wall of anonymous messages, shared across everyone
  currently viewing the page (polls every 4s)

## No database — how the wall works

Messages are kept in a simple in-memory list on the server, not in any
database. That means:
- Everyone viewing the site sees the same live wall — great for a single
  event
- The list **resets** whenever the server restarts (new deploy, or the
  serverless function goes cold after a period of no traffic) — it's not
  meant for permanent storage
- No setup needed beyond deploying — no Vercel storage add-ons required

If you ever want messages to survive redeploys/days later, you'd need to
add a database (e.g. Vercel Postgres or Upstash Redis) — happy to wire
that back in if this event grows into something recurring.

## Deploy to Vercel

### 1. Push this folder to GitHub

```bash
cd freshers-anon
git init
git add .
git commit -m "freshers anon site"
git branch -M main
git remote add origin https://github.com/<your-username>/freshers-anon.git
git push -u origin main
```

(No GitHub yet? On github.com click **New repository**, then follow the
"push an existing repo" instructions it shows you.)

### 2. Import into Vercel

1. Go to https://vercel.com/new
2. Select your `freshers-anon` GitHub repo → **Import**
3. Framework preset: Next.js (auto-detected). Leave build settings as default.
4. Click **Deploy** — that's it, no storage/env vars needed.

Your site will be live at `https://freshers-anon-<random>.vercel.app`
(or map a custom domain in Vercel → Settings → Domains).

## Customizing

- Edit the headline/subtitle text in `app/page.js`
- Edit colors/animations in `app/globals.css`
- Edit/extend the blocked-words list in `app/api/messages/route.js`
  (`BLOCKED_WORDS` array) — it's intentionally a basic filter, not exhaustive
- Messages auto-cap at the last 200 in memory (`MAX_STORED` in route.js)

## Local testing (optional)

```bash
npm install
npm run dev
```
