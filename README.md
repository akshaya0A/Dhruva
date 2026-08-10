# Dhruva (ధ్రువ) — The star that guides you home

An e-commerce platform for a Seattle small business importing authentic Indian
clothing and fabrics directly from stores and artisans across India — with
**full transparency**: every product shows where in India it was made, the
story of the workshop that made it, its journey to Seattle, and an honest
split of where your money goes.

## Mission

> Every thread has a home. We bring authentic Indian craftsmanship from the
> streets of India to Seattle — with full transparency about where each piece
> comes from, who made it, and what they were paid.

## Features

- **Catalog & browsing** — sarees, kurtas, lehengas, dupattas, and fabrics by
  the yard, with search and filters (region, fabric, craft technique, price).
- **Provenance map** — a stylized map of India on every product page pinning
  the real coordinates of the source workshop, with its story.
- **Transparency** — per-product supply-chain journey, a published cost split
  (artisan / logistics / margin), and an "Our Sources" page listing every
  partner workshop.
- **Authentication** — email + password (bcrypt-hashed) and optional Google
  sign-in, with order history per account.
- **Cart & checkout** — persistent cart, Stripe Checkout (cards, Apple Pay,
  Google Pay), and a mock checkout fallback for local demos without keys.
- **PWA** — web app manifest so the site installs to the home screen on iOS
  and Android (see "Mobile apps" below).

## Stack

Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · Prisma + Postgres ·
NextAuth v5 · Stripe · Zod

## Getting started

You need a Postgres database — the same engine used in production, so local
and deployed behaviour match. Either run one locally
(`brew install postgresql@16 && brew services start postgresql@16`) or create
a free hosted one (Neon, Supabase) and use its connection string.

```bash
npm install
cp .env.example .env        # then set DATABASE_URL and AUTH_SECRET in it
npm run db:setup            # migrate + seed (~20 products, 8 sources)
npm run dev
```

Open http://localhost:3000.

**Demo account:** `demo@dhruva.shop` / `dhruva-demo-1`

Without Stripe keys, checkout uses a built-in mock that records the order
exactly as a paid order would be — the full flow is testable end to end.

## Going live

### 1. Database

Set **two** variables, both pointing at the same database:

- `DATABASE_URL` — the **pooled** endpoint, used for ordinary queries.
- `DIRECT_URL` — the **unpooled** endpoint, used for migrations. On Neon this
  is the same string with `-pooler` removed from the host.

Both are required. Prisma takes a session-scoped advisory lock before
migrating; through a transaction pooler that lock can be stranded on an idle
backend, and every later migration then fails with `P1002`. Because the build
runs `prisma migrate deploy`, a stranded lock breaks deploys until the holding
backend is terminated.

Migrations are applied automatically — `npm run build` runs `prisma migrate
deploy` before `next build`, so every deploy brings the schema up to date.

Then seed the catalogue **once**:

```bash
npm run seed
```

> ⚠️ `npm run seed` is destructive: it deletes all users, orders, products
> and sources before reinserting the demo catalogue. Run it on first setup
> only — never against a database holding real orders.

### 2. Auth

- Set `AUTH_SECRET` to a fresh value: `openssl rand -base64 32`.
- For Google sign-in, create OAuth credentials at
  https://console.cloud.google.com/apis/credentials with redirect URI
  `https://yourdomain.com/api/auth/callback/google`, then set
  `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`. The Google button appears
  automatically once both are set.

### 3. Stripe (test → live)

1. Create an account at https://dashboard.stripe.com.
2. **Test mode first:** copy the *test* secret key (`sk_test_...`) into
   `STRIPE_SECRET_KEY`. Checkout now redirects to real Stripe Checkout; pay
   with test card `4242 4242 4242 4242`, any future expiry, any CVC.
3. **Go live:** complete Stripe business verification, then replace with the
   *live* key (`sk_live_...`). Register your domain under Stripe → Settings →
   Payment method domains to enable **Apple Pay / Google Pay** (they appear
   automatically in Checkout on supported devices).
4. For production robustness, add a [Stripe webhook](https://docs.stripe.com/webhooks)
   for `checkout.session.completed` as a fallback to the success-page
   verification.

### 4. Deploy

Any Node host works. For Vercel: push to GitHub, import the repo, set the
environment variables from `.env.example`, done. Set `NEXT_PUBLIC_SITE_URL`
to your production URL.

Vercel needs no build-command override — `prisma generate` runs from both
`postinstall` and the `build` script, which covers the case where Vercel
restores a cached `node_modules` and skips `postinstall`. Without that, the
deployed app would fail at runtime on a stale Prisma Client.

## Mobile apps (iOS / Android)

Two paths, in order of effort:

1. **PWA (included)** — the manifest + responsive mobile-first design mean
   users can "Add to Home Screen" on iOS Safari and Android Chrome and get an
   app-like, standalone-window experience today.
2. **Store-listed native apps** — wrap this same site with
   [Capacitor](https://capacitorjs.com) (`@capacitor/ios`,
   `@capacitor/android`) to publish to the App Store / Play Store without a
   second codebase. When ready for fully native UI, a React Native (Expo) app
   can reuse this project's API routes as its backend.

## Security

- Passwords hashed with bcrypt (cost 12); sessions are httpOnly JWT cookies
  via NextAuth.
- All API input validated with Zod; checkout prices are always re-read from
  the database, never trusted from the client.
- Orders are only readable by their owner; Stripe sessions are verified
  server-side and recorded idempotently.
- Strict security headers (CSP, HSTS, X-Frame-Options DENY, nosniff) on every
  response; no secrets in the repo — everything comes from environment
  variables.
- Login/registration redirect targets are restricted to same-site paths.

## Project structure

```
prisma/            schema + seed (8 real craft-region sources, 20 products)
src/lib/           prisma client, auth config, cart context, formatting
src/components/    header, footer, product art, India map, transparency UI
src/app/           routes: / /shop /product/[slug] /sources /cart
                   /checkout/success /login /register /account
src/app/api/       auth, register, checkout endpoints
```
