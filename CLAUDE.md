# frankgrant — FrankGrant Grant Writing & Scoring SaaS

## What this is
AI-powered grant writing and scoring SaaS. Initially an internal COARE Holdings tool for NIH SBIR/STTR and CPRIT grants, expanding to external users. Not to be confused with `GrantFather` (separate repo) or `grantval` (separate prototype).

## Stack
- React + Vite (frontend, `index.html` entry)
- Cloudflare Workers (API/backend)
- Cloudflare D1 (database)
- Clerk (auth)
- Stripe (payments)
- Anthropic API (AI scoring and writing)

## Local path
`~/Documents/frankgrant`

## Key files
- `index.html` — Vite entry point
- `vite.config.js` — Vite config
- `wrangler.toml` — Cloudflare Workers config
- `schema.sql` — D1 database schema
- `package.json` — deps and scripts
- `FRANKGRANT_STATUS.md` — current status and known issues
- `RUNBOOK.md` — operational runbook
- `.env.example` — required env vars
- `.env.local` — local secrets (gitignored)

## Dev commands
```bash
npm run dev           # start Vite dev server
npx wrangler dev      # start CF Worker locally
npx wrangler d1 execute DB --file=schema.sql  # initialize D1
npx wrangler deploy   # deploy worker
npm run build         # production build
```

## Grant domain knowledge
- **NIH SBIR/STTR**: Phase I ($300K), Fast-Track ($1.5M), Phase II ($1.5M)
- **CPRIT SEED**: Texas cancer research, $1M cap, requires Texas PI and Texas presence
- NIH scoring: 1–9 scale (1 = best), Significance / Approach / Innovation / Investigators / Environment
- Study section reviewers are busy — front-load innovation, minimize jargon
- COARE's active grants: CBT-611H STTR Fast-Track (NCI), CPRIT SEED CBT-611H

## Environment variables needed
- `CLERK_SECRET_KEY` / `CLERK_PUBLISHABLE_KEY`
- `STRIPE_SECRET_KEY` / `STRIPE_WEBHOOK_SECRET`
- `ANTHROPIC_API_KEY`
- `DB` — D1 database binding (set in wrangler.toml)

## Do not
- Confuse this with `GrantFather` (different app) or `grantval` (different prototype)
- Store API keys in code — use `.env.local` and wrangler secrets
- Change `schema.sql` without a migration plan for D1

## Current gaps (fill in)
- [ ] Read FRANKGRANT_STATUS.md for current known issues
- [ ] What features are live vs in development
- [ ] Which Clerk and Stripe environments (test vs prod)
