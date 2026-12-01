# Tech stack

Everything below has a free tier that fits this site.

| Need | Choice | Why |
|---|---|---|
| Framework | Next.js 16 (App Router, TypeScript, Cache Components) | Requested |
| Styling | Tailwind CSS | Fast to build with, no cost |
| Database | Neon Postgres | See comparison below |
| ORM / migrations | Drizzle ORM + drizzle-kit | Plain Postgres; moving to another host only means changing `DATABASE_URL` |
| Admin login | Signed session cookie (`jose`), email + password, admin users stored in the database with a bcrypt hash | No paid service; no public sign-up. Chosen over Auth.js because it is the pattern in Next.js 16's own docs and has no compatibility risk |
| Images | Cloudinary free tier | Neon has no file storage; Cloudinary also resizes and optimises |
| Validation | Zod | Same rules for forms and server actions |
| Languages | Next.js built-in locale routing, routes under `/en` and `/hi` | Toggle in the header. Chosen over `next-intl` for the same reason |
| Local database | `embedded-postgres` (`npm run db:local`) | A real Postgres for development with nothing to install |
| Hosting | Vercel Hobby | Free, built for Next.js |

## Database choice: Neon vs Supabase

Both are real Postgres. Free-tier figures are from November 2026; check the pricing pages before relying on them.

| | Neon (chosen) | Supabase |
|---|---|---|
| When idle | Compute sleeps after about 5 minutes and wakes itself in under a second | Project **pauses after 7 days** with no activity and needs a manual unpause in the dashboard |
| Storage | About 1 GB per project (one source says 512 MB) | About 500 MB per project |
| Projects | Up to 100 | 2 active |
| Login built in | No (we add Auth.js) | Yes |
| File storage built in | No (we add Cloudinary) | Yes |

**Why Neon:** a festival site is busy in season and quiet the rest of the year. A database that pauses and needs someone to unpause it would take the site down in the quiet months.

**If you change your mind:** because the code uses Drizzle on plain Postgres, switching to Supabase later is a new `DATABASE_URL` plus re-running migrations. Supabase would then also need a daily ping job to stop it pausing.

## Skills needed to maintain it

- TypeScript and React
- Next.js App Router (server components, server actions)
- Basic SQL / Postgres
- Tailwind CSS

## Sources

- [Neon vs Supabase free plan](https://neon.com/guides/neon-vs-supabase-free-plan)
- [Neon free tier FAQ](https://neon.com/faqs/managed-postgres-databases-free-tier)
- [Bytebase — Neon vs Supabase](https://www.bytebase.com/blog/neon-vs-supabase/)
