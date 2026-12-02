# Ukhyang

A website about **Ukhyang** (Fulaich / Phulaich), the flower festival of Kinnaur, Himachal Pradesh. English and Hindi, with an `/admin` area for villages, festival dates, photos and blog posts.

Built with Next.js, Postgres (Neon in production) and Drizzle. Planning notes are in [`docs/`](docs/README.md).

## Run it on your machine

You need Node.js 20 or newer. No database install is needed.

```bash
npm install
cp .env.example .env.local     # then set AUTH_SECRET (the file explains how)

npm run db:local               # terminal 1: starts a local Postgres, leave it running
npm run db:migrate             # terminal 2: creates the tables
npm run admin:create -- you@example.com   # creates your admin login
npm run db:seed                # optional: adds starter villages and a draft post
npm run dev                    # http://localhost:3000
```

Sign in at <http://localhost:3000/admin>.

## Using the admin

| Section | What you do there |
|---|---|
| Villages | Add a village: name, deity, summary, description, cover image. Open a saved village to add its photos at the bottom of the page |
| Schedule | Add each village's dates for a year; mark them confirmed or tentative |
| Photos | Add photos with a caption, village and year |
| Blog | Write posts in markdown, with a preview |

- Villages and blog posts are hidden from the public site until **Published** is ticked.
- Hindi fields are optional. The site shows English wherever Hindi is empty.
- Changes appear on the public site as soon as you save.
- `npm run db:seed` adds eight villages (published), three draft posts in English and Hindi, and seven freely licensed photos from Wikimedia Commons, each credited and linked to its source. The text comes from published articles; correct it from local knowledge. Running it again only fills in empty fields; `npm run db:seed -- --refresh` replaces the seeded rows' text completely, including any admin edits to them.
- The site caches public pages. Saving in the admin refreshes them at once, but `npm run db:seed` writes straight to the database, so after seeding stop the server, delete the `.next` folder and start it again.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` / `npm run start` | Production build / run it |
| `npm run lint` / `npm run typecheck` | Code checks |
| `npm run db:local` | Local Postgres in `./.local-db` |
| `npm run db:generate` | Create a migration after editing `src/db/schema.ts` |
| `npm run db:migrate` | Apply migrations |
| `npm run db:seed` | Add draft starter content |
| `npm run admin:create -- email` | Create an admin or reset a password |

## Deploying (free tiers)

1. **Neon:** create a project and copy the *pooled* connection string.
2. **Vercel:** import this repository and set the environment variables from `.env.example`: `DATABASE_URL` (Neon), `AUTH_SECRET`, `NEXT_PUBLIC_SITE_URL`, and optionally the `CLOUDINARY_*` keys. Vercel runs migrations before each build (`vercel-build` script).
3. **First admin:** on your machine, run `DATABASE_URL="<neon string>" npm run admin:create -- you@example.com`.
4. **Cloudinary (needed for photo upload on the live site):** set the three keys and the admin uploads files to Cloudinary. Without them the live site accepts pasted image URLs only.

On your own machine, file upload works without Cloudinary: files are saved in `public/uploads`. That folder is not committed and does not exist on Vercel, so re-add those images once Cloudinary is set up.
