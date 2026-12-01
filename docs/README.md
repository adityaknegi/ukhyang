# Ukhyang website — project plan

A website about **Ukhyang** (also Fulaich / Phulaich), the flower festival of Kinnaur, Himachal Pradesh, with an `/admin` area for adding content. Everything runs on free tiers.

| File | What it covers |
|---|---|
| [01-festival-research.md](01-festival-research.md) | What the festival is, and what that means for the site |
| [02-tech-stack.md](02-tech-stack.md) | Chosen tools, why Neon over Supabase, skills needed |
| [03-data-model.md](03-data-model.md) | Database tables |
| [04-pages-and-admin.md](04-pages-and-admin.md) | Public pages, admin pages, how login and uploads work |
| [05-build-plan.md](05-build-plan.md) | Build order, accounts to create, how to verify |

## Decisions so far

- **Database:** Neon Postgres (free).
- **Admin manages:** village celebrations, yearly schedule, photo gallery, blog posts.
- **Languages:** English + Hindi.
- **Status:** steps 1 to 5 are built and run locally. Deploying (step 6) is left; see the main `README.md`.
