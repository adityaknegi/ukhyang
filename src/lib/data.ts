import "server-only";
import { and, asc, desc, eq, sql } from "drizzle-orm";
import { cacheLife, cacheTag } from "next/cache";
import { db } from "@/db";
import { articles, photos, scheduleEntries, villages } from "@/db/schema";

// Public reads. Each is cached and tagged; admin actions call updateTag()
// with the same tag after a write, so visitors see changes immediately.

export const TAGS = {
  villages: "villages",
  schedule: "schedule",
  photos: "photos",
  articles: "articles",
} as const;

export async function getPublishedVillages() {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.villages);
  return db
    .select()
    .from(villages)
    .where(eq(villages.published, true))
    .orderBy(asc(villages.nameEn));
}

export async function getVillageBySlug(slug: string) {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.villages);
  const rows = await db
    .select()
    .from(villages)
    .where(and(eq(villages.slug, slug), eq(villages.published, true)))
    .limit(1);
  return rows[0] ?? null;
}

const scheduleColumns = {
  id: scheduleEntries.id,
  year: scheduleEntries.year,
  startDate: scheduleEntries.startDate,
  endDate: scheduleEntries.endDate,
  noteEn: scheduleEntries.noteEn,
  noteHi: scheduleEntries.noteHi,
  confirmed: scheduleEntries.confirmed,
  villageSlug: villages.slug,
  villageNameEn: villages.nameEn,
  villageNameHi: villages.nameHi,
};

/** Every schedule entry for published villages, newest year first. */
export async function getSchedule() {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.schedule, TAGS.villages);
  return db
    .select(scheduleColumns)
    .from(scheduleEntries)
    .innerJoin(villages, eq(scheduleEntries.villageId, villages.id))
    .where(eq(villages.published, true))
    .orderBy(desc(scheduleEntries.year), asc(scheduleEntries.startDate));
}

export type ScheduleRow = Awaited<ReturnType<typeof getSchedule>>[number];

/** The most relevant year to feature: this year if it has dates, else the latest year that does. */
export async function getFeaturedSchedule() {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.schedule, TAGS.villages);
  const all = await getSchedule();
  if (all.length === 0) return { year: null, entries: [] as ScheduleRow[] };
  const thisYear = new Date().getFullYear();
  const years = [...new Set(all.map((e) => e.year))];
  const year = years.includes(thisYear) ? thisYear : years[0];
  return { year, entries: all.filter((e) => e.year === year) };
}

export async function getScheduleForVillage(villageId: number) {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.schedule);
  return db
    .select()
    .from(scheduleEntries)
    .where(eq(scheduleEntries.villageId, villageId))
    .orderBy(desc(scheduleEntries.year));
}

const photoColumns = {
  id: photos.id,
  url: photos.url,
  captionEn: photos.captionEn,
  captionHi: photos.captionHi,
  year: photos.year,
  credit: photos.credit,
  sourceUrl: photos.sourceUrl,
  villageId: photos.villageId,
  villageNameEn: villages.nameEn,
  villageNameHi: villages.nameHi,
};

export async function getPhotos(limit?: number) {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.photos, TAGS.villages);
  const query = db
    .select(photoColumns)
    .from(photos)
    .leftJoin(villages, eq(photos.villageId, villages.id))
    .orderBy(desc(photos.createdAt));
  return limit ? query.limit(limit) : query;
}

export type PhotoRow = Awaited<ReturnType<typeof getPhotos>>[number];

export async function getPhotosForVillage(villageId: number) {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.photos);
  return db
    .select()
    .from(photos)
    .where(eq(photos.villageId, villageId))
    .orderBy(desc(photos.createdAt));
}

export async function getPublishedArticles(limit?: number) {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.articles);
  const query = db
    .select()
    .from(articles)
    .where(eq(articles.published, true))
    .orderBy(sql`${articles.publishedAt} desc nulls last`, desc(articles.id));
  return limit ? query.limit(limit) : query;
}

export async function getArticleBySlug(slug: string) {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.articles);
  const rows = await db
    .select()
    .from(articles)
    .where(and(eq(articles.slug, slug), eq(articles.published, true)))
    .limit(1);
  return rows[0] ?? null;
}
