**English** · [العربية](README.md)

# Minha (مِنحة)

**A platform that gathers scholarships available to students in Gaza in one place, with eligibility, required documents, application steps and deadlines.**

Graduation project, B.Sc. Computer Engineering, Islamic University of Gaza.

🔗 **Live site:** https://gaza-scholarships.vercel.app

> **Note:** the scholarships currently shown are demo data for presentation purposes, not real listings. The site is set to `noindex` until verified scholarships are added from their official sources.

## Why

Scholarship information is scattered across many sites and channels, and checking whether a scholarship is open, what it requires and when it closes takes time. The platform collects these details in one clear, consistent format in Arabic, reminds students of important dates, and answers their questions through an AI assistant.

## Features

**For students**

- Search and filters by country, study level, application status and funding type, plus a "open to Palestinians" filter. Filters live in the URL, so a specific search can be shared.
- A detail page per scholarship: overview, eligibility, required documents, application steps, a link to the official site, and the date the information was last verified.
- Scholarship status is derived from dates: opening soon, open, closing soon, closed.
- Saved scholarships: kept for the session for guests, and synced to the account for signed-in students (anything saved before signing in is merged).
- Student accounts with email and password.
- In-app notifications for saved scholarships: on opening day, 7 days before closing, the day before, and on the closing day.
- An AI assistant that answers questions and helps with application prep (document checklists, motivation letter drafts), grounded only in the scholarship data stored in the platform.
- Fully Arabic (RTL) and responsive, built from a design I created in Figma Make.

**Admin panel**

- Single admin login.
- Create, edit and delete scholarships, with field validation and clear error messages.
- Save as draft or publish, and hide a published scholarship without deleting it.
- Changes appear on the site immediately (tag-based cache invalidation).

## Tech stack

| Area | Tools |
|---|---|
| Framework | Next.js 16 (App Router, Cache Components, Turbopack) and React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS v4, IBM Plex Sans Arabic, custom SVG icons |
| Database | PostgreSQL on Neon, with Prisma 7 |
| Student auth | Better Auth (email and password) |
| Admin session | Signed JWT in an `httpOnly` cookie (`jose`) |
| AI assistant | Claude (Anthropic API), Haiku 5.5 by default |
| Hosting and scheduling | Vercel, with a daily Cron job for notifications |

## Technical decisions

- **Caching:** scholarship queries use `"use cache"` with a `scholarships` tag, and every admin mutation calls `updateTag`. Pages stay fast and edits show up right away.
- **Derived status:** a scholarship's status is computed from its opening date, deadline and today's date, so nothing needs manual updating.
- **Grounded assistant:** all published scholarships are passed in the system prompt with prompt caching to keep costs down. The instructions forbid inventing dates or requirements and send the student to the official site when information is missing.
- **Protecting the chat endpoint:** a daily per-IP limit (stored as a hash, not the raw address) and a global daily cap, plus an Origin check and message length limits.
- **Security:** the admin session is verified inside every page and every Server Action, not only in `proxy.ts`. Student passwords are hashed by Better Auth, and all secrets live in environment variables.
- **No duplicate notifications:** a unique constraint on (user, scholarship, kind) prevents the same reminder from being sent twice, even if the job runs twice.
- **Accessibility:** appropriately sized touch targets, visible focus states, `prefers-reduced-motion` support, and native `<dialog>` modals.

## Project structure

```text
src/
├─ app/
│  ├─ page.tsx                 home
│  ├─ scholarships/            list and detail pages
│  ├─ saved/  notifications/   saved list and notifications
│  ├─ login/  register/        student accounts
│  ├─ admin/                   admin panel (login + (panel))
│  └─ api/                     chat, saved, notifications, cron/notify, auth
├─ components/                 admin, auth, chat, home, layout, notifications, scholarships, ui
├─ lib/                        queries and logic (status, filters, limits, sessions)
├─ types/
└─ proxy.ts                    optimistic check for /admin routes
prisma/                        schema.prisma
```

## Getting started

**Requirements:** Node.js 20.19 or newer and a PostgreSQL database (a free [Neon](https://neon.com) project works well).

```bash
git clone https://github.com/malakalmasri76/gaza-scholarships.git
cd gaza-scholarships
npm install
```

Copy `.env.example` to `.env` and fill in the values (table below). On PowerShell: `Copy-Item .env.example .env`

```bash
npx prisma migrate dev
npm run dev
```

Open http://localhost:3000. To add scholarships, sign in at `/admin` with the email and password you set in `.env`.

### Environment variables

| Variable | Description |
|---|---|
| `DATABASE_URL` | Database connection string used by the app (the Neon pooler URL is recommended) |
| `DATABASE_URL_UNPOOLED` | Direct connection string, used by Prisma commands (`migrate`). If you have no pooler, use the same URL for both |
| `ADMIN_EMAIL` and `ADMIN_PASSWORD` | Admin credentials (use a long, unique password) |
| `SESSION_SECRET` | Secret used to sign the admin session (at least 32 characters) |
| `BETTER_AUTH_SECRET` | Better Auth secret for student accounts |
| `BETTER_AUTH_URL` | The site's URL, e.g. `http://localhost:3000` locally |
| `ANTHROPIC_API_KEY` | Anthropic API key for the assistant (the assistant is disabled without it) |
| `CHAT_MODEL` | Optional. Model name, defaults to `claude-haiku-5-5` |
| `CRON_SECRET` | Secret protecting the daily notifications job |

To generate a random secret:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

## Deployment

Deployed on Vercel by connecting the repository and adding the environment variables above (with `BETTER_AUTH_URL` set to the live site URL). Prisma Client is generated automatically through `postinstall`. `vercel.json` defines the daily `/api/cron/notify` job, which runs once a day within the scheduled hour on the free plan.

## Status and roadmap

- [x] Browsing, search, filters and detail pages
- [x] Student accounts and account-synced saved list
- [x] Admin panel (create, edit, publish, delete)
- [x] AI assistant
- [x] In-app notifications for opening and closing dates
- [ ] Telegram notification delivery
- [ ] Email verification and password reset
- [ ] Real, verified scholarship data and removing `noindex`
- [ ] SEO: sitemap and Open Graph images
- [ ] Automated tests

## Disclaimer

- The AI assistant can make mistakes. Always confirm requirements and deadlines on the scholarship provider's official site before applying.
- Assistant conversations are not stored. Only a daily usage counter is kept, without any raw IP address.

## Author

**Malak Almasri**, front-end developer (React / TypeScript) and Computer Engineering student at the Islamic University of Gaza.

GitHub: [@malakalmasri76](https://github.com/malakalmasri76)