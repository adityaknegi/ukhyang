# Pages and admin

## Public pages

Under `src/app/[locale]/`, where the locale is `en` or `hi`.

| Route | Content |
|---|---|
| `/` | Hero, what Ukhyang is, this year's schedule timeline, featured villages, latest photos and blog posts |
| `/villages` | All published villages |
| `/villages/[slug]` | One village: deity, rituals, dates by year, its photos |
| `/schedule` | All villages for the chosen year, sorted by date, tentative dates marked |
| `/gallery` | Photo grid, filter by village and year |
| `/blog` | Published posts |
| `/blog/[slug]` | One post |
| `/about` | The festival, the Ladra flower, visitor etiquette |

## Admin pages

Under `src/app/admin/`. English only.

| Route | Purpose |
|---|---|
| `/admin/login` | Email and password sign-in |
| `/admin` | Dashboard: counts and shortcuts |
| `/admin/villages` | List, add, edit, delete villages |
| `/admin/schedule` | List, add, edit, delete dates per village and year |
| `/admin/photos` | Upload photos, edit captions, delete |
| `/admin/blog` | Write, edit, publish and delete posts; markdown editor with preview |

Deleting always asks for confirmation.

## How the important parts work

- **Database client:** `src/db/index.ts`, Drizzle with the `postgres` driver (works with Neon's pooled connection string and with the local database).
- **Login:** `src/lib/session.ts` signs and reads the session cookie. `src/proxy.ts` (Next.js 16's name for middleware) sends signed-out visitors on `/admin/*` to `/admin/login`, and sends visitors without a language in the URL to `/en` or `/hi`.
- **Every admin page and server action re-checks the session** with `requireAdmin()`. The proxy alone does not protect them.
- **Saving content:** `src/app/admin/actions.ts`. Each action validates input with Zod, writes with Drizzle, then calls `updateTag` so the cached public pages refresh immediately.
- **Photo upload:** `src/lib/cloudinary.ts` signs the upload on the server; the browser sends the file straight to Cloudinary, and only the resulting URL is saved in the database. Without Cloudinary keys the admin accepts pasted image URLs.
- **Speed:** public reads live in `src/lib/data.ts`, cached with `use cache` and tagged, and refreshed when the admin saves. Visitors rarely touch the database, so Neon waking from sleep is not noticeable.
- **First admin:** `scripts/create-admin.ts`, run from the terminal. There is no sign-up page.
- **Starter content:** `scripts/seed.ts` adds draft villages (Sapni, Sangla, Ribba, Kalpa) and one intro post, all unpublished.
- **Secrets:** `.env.example` lists `DATABASE_URL`, `AUTH_SECRET` and `CLOUDINARY_*`. The real `.env.local` is git-ignored.
