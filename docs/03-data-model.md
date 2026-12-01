# Data model

Defined in `src/db/schema.ts` with Drizzle.

Text shown to visitors is stored in paired columns, one per language (`name_en`, `name_hi`). Hindi is optional; a page falls back to English when the Hindi field is empty.

## `admin_users`

| Column | Notes |
|---|---|
| id | primary key |
| email | unique |
| password_hash | bcrypt |
| created_at | |

## `villages`

| Column | Notes |
|---|---|
| id | primary key |
| slug | unique, used in the URL |
| name_en, name_hi | |
| deity_en, deity_hi | village deity |
| summary_en, summary_hi | short text for cards |
| description_en, description_hi | markdown; rituals and history |
| lat, lng | optional, for a map |
| cover_image_url | |
| published | hidden from the public site until true |

## `schedule_entries`

One row per village per year.

| Column | Notes |
|---|---|
| id | primary key |
| village_id | references `villages` |
| year | |
| start_date, end_date | |
| note_en, note_hi | |
| confirmed | false while dates are tentative |

Unique on (`village_id`, `year`).

## `photos`

| Column | Notes |
|---|---|
| id | primary key |
| url | Cloudinary URL |
| cloudinary_public_id | needed to delete the file |
| caption_en, caption_hi | |
| village_id | optional, references `villages` |
| year | optional |
| credit | photographer |
| created_at | |

## `articles` (the blog)

| Column | Notes |
|---|---|
| id | primary key |
| slug | unique, used in the URL |
| title_en, title_hi | |
| excerpt_en, excerpt_hi | |
| body_en, body_hi | markdown |
| cover_image_url | |
| published | draft until true |
| published_at | |
