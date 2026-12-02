# Build plan

## Order of work

- [x] **1. Scaffold.** Next.js + TypeScript + Tailwind in this repo. Add Drizzle, the schema and the first migration.
- [x] **2. Admin login.** Admin user table, login page, middleware, create-admin script.
- [x] **3. Admin pages.** Villages, then schedule, then blog, then photos (Cloudinary last).
- [x] **4. Public pages.** All routes in English and Hindi, plus the visual design.
- [x] **5. Content and SEO.** Seed draft content, page metadata, sitemap, share image, FAQ structured data.
- [ ] **6. Deploy.** Vercel, with Neon and Cloudinary keys set as environment variables.

## Accounts to create (all free)

| Account | Needed from step | What to copy into `.env.local` |
|---|---|---|
| [Neon](https://neon.com) | 1 | `DATABASE_URL` |
| [Cloudinary](https://cloudinary.com) | 3 (photos) | `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` |
| [Vercel](https://vercel.com) | 6 | nothing; connect the Git repo |

`AUTH_SECRET` is generated locally; `.env.example` shows the command.

## How to verify

- `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- `npm run db:migrate` applies cleanly to an empty database.
- In the browser:
  - `/admin` redirects to the login page when signed out.
  - After signing in, create a village, a schedule entry and a blog post, and upload a photo.
  - Each one appears on the public pages under both `/en` and `/hi`.
  - Edit and delete work.
- Calling a server action while signed out is rejected.
- The same checks pass on the deployed Vercel URL.
