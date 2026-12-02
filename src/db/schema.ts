import {
  boolean,
  date,
  doublePrecision,
  integer,
  pgTable,
  serial,
  text,
  timestamp,
  unique,
} from "drizzle-orm/pg-core";

export const adminUsers = pgTable("admin_users", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const villages = pgTable("villages", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  nameEn: text("name_en").notNull(),
  nameHi: text("name_hi").notNull().default(""),
  deityEn: text("deity_en").notNull().default(""),
  deityHi: text("deity_hi").notNull().default(""),
  summaryEn: text("summary_en").notNull().default(""),
  summaryHi: text("summary_hi").notNull().default(""),
  descriptionEn: text("description_en").notNull().default(""),
  descriptionHi: text("description_hi").notNull().default(""),
  lat: doublePrecision("lat"),
  lng: doublePrecision("lng"),
  coverImageUrl: text("cover_image_url").notNull().default(""),
  published: boolean("published").notNull().default(false),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const scheduleEntries = pgTable(
  "schedule_entries",
  {
    id: serial("id").primaryKey(),
    villageId: integer("village_id")
      .notNull()
      .references(() => villages.id, { onDelete: "cascade" }),
    year: integer("year").notNull(),
    startDate: date("start_date").notNull(),
    endDate: date("end_date").notNull(),
    noteEn: text("note_en").notNull().default(""),
    noteHi: text("note_hi").notNull().default(""),
    confirmed: boolean("confirmed").notNull().default(false),
  },
  (t) => [unique("schedule_village_year").on(t.villageId, t.year)],
);

export const photos = pgTable("photos", {
  id: serial("id").primaryKey(),
  url: text("url").notNull(),
  cloudinaryPublicId: text("cloudinary_public_id").notNull().default(""),
  captionEn: text("caption_en").notNull().default(""),
  captionHi: text("caption_hi").notNull().default(""),
  villageId: integer("village_id").references(() => villages.id, {
    onDelete: "set null",
  }),
  year: integer("year"),
  credit: text("credit").notNull().default(""),
  /** Where the photo came from, e.g. its Wikimedia Commons page. Credits link here. */
  sourceUrl: text("source_url").notNull().default(""),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const articles = pgTable("articles", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  titleEn: text("title_en").notNull(),
  titleHi: text("title_hi").notNull().default(""),
  excerptEn: text("excerpt_en").notNull().default(""),
  excerptHi: text("excerpt_hi").notNull().default(""),
  bodyEn: text("body_en").notNull().default(""),
  bodyHi: text("body_hi").notNull().default(""),
  coverImageUrl: text("cover_image_url").notNull().default(""),
  published: boolean("published").notNull().default(false),
  publishedAt: timestamp("published_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export type Village = typeof villages.$inferSelect;
export type ScheduleEntry = typeof scheduleEntries.$inferSelect;
export type Photo = typeof photos.$inferSelect;
export type Article = typeof articles.$inferSelect;
