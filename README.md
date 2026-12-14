# Fatomate Web

The website and account backend for [Fatomate](https://github.com/fabwaseem/fatomate), the Facebook clean-up browser extension. It serves the marketing site (features, how it works, pricing, FAQ, privacy and terms), handles sign-in with Better Auth, and stores the activity log the extension posts.

Live: https://fatomate.vercel.app

## What it does

- Landing site with hero, features, how-it-works, pricing and FAQ sections
- Google sign-in with Better Auth, shared with the extension
- `POST /api/activity-log` stores automation activity (action, status, target) for the signed-in user in PostgreSQL
- Sitemap, robots, privacy, terms and cookies pages

## Tech stack

Next.js 16, React 19, TypeScript, Tailwind CSS, Framer Motion, Better Auth, Prisma 7 with the `pg` adapter, PostgreSQL.

## Quick start

```bash
git clone https://github.com/fabwaseem/automate-facebook-web.git
cd automate-facebook-web
npm install
cp .env.example .env
npm run dev
```

## Environment variables

| Variable | Required | Purpose |
|---|---|---|
| `DATABASE_URL` | yes | PostgreSQL connection string |
| `BETTER_AUTH_URL` | yes | Public URL of the site |
| `BETTER_AUTH_SECRET` | yes | Auth secret (`openssl rand -base64 32`) |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | yes | Google OAuth credentials (the only sign-in method) |

## Deploy

Runs on any Node host with PostgreSQL. The production site runs on Vercel with a Neon PostgreSQL database. `npm install` runs `prisma migrate deploy` (postinstall), so `DATABASE_URL` must be set at install time.

## License

MIT, see [LICENSE](LICENSE).

Built by [Waseem Anjum](https://fabwaseem.com).
