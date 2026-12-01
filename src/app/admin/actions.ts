"use server";

import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { db } from "@/db";
import { adminUsers, articles, photos, scheduleEntries, villages } from "@/db/schema";
import { createUploadSignature, deleteCloudinaryImage } from "@/lib/cloudinary";
import { deleteLocalUpload } from "@/lib/local-uploads";
import { TAGS } from "@/lib/data";
import { createSession, destroySession, requireAdmin } from "@/lib/session";
import {
  articleSchema,
  loginSchema,
  photoSchema,
  scheduleSchema,
  villageSchema,
} from "@/lib/validation";

export type FormState = {
  error?: string;
  fieldErrors?: Record<string, string[] | undefined>;
} | null;

function parse<S extends z.ZodType>(schema: S, formData: FormData) {
  const raw: Record<string, unknown> = {};
  for (const [key, value] of formData.entries()) {
    if (typeof value === "string") raw[key] = value;
  }
  return schema.safeParse(raw);
}

function invalid(error: z.ZodError): FormState {
  return {
    error: "Please fix the highlighted fields.",
    fieldErrors: z.flattenError(error).fieldErrors as Record<string, string[]>,
  };
}

function rowId(formData: FormData): number | null {
  const id = Number(formData.get("id"));
  return Number.isInteger(id) && id > 0 ? id : null;
}

/** Only ever redirect back into the admin, never to an address from the form. */
function adminReturnPath(formData: FormData, fallback: string) {
  const value = formData.get("returnTo");
  return typeof value === "string" && /^\/admin(\/[\w-]+)*$/.test(value) ? value : fallback;
}

function isUniqueViolation(error: unknown) {
  return (
    typeof error === "object" &&
    error !== null &&
    ((error as { code?: string }).code === "23505" ||
      (error as { cause?: { code?: string } }).cause?.code === "23505")
  );
}

// ---------- Login ----------

// A real hash to compare against when the email is unknown, so response time
// does not reveal which emails exist.
const DUMMY_HASH = "$2b$12$ndGJw9u54FbF0vOlwmHak.xNfKtysIa59VgsMHN073EfF7Dn9WrpO";

export async function login(_prev: FormState, formData: FormData): Promise<FormState> {
  const parsed = parse(loginSchema, formData);
  if (!parsed.success) return invalid(parsed.error);

  const { email, password } = parsed.data;
  const rows = await db.select().from(adminUsers).where(eq(adminUsers.email, email)).limit(1);
  const admin = rows[0];
  const ok = await bcrypt.compare(password, admin?.passwordHash ?? DUMMY_HASH);
  if (!admin || !ok) return { error: "Wrong email or password." };

  await createSession({ adminId: admin.id, email: admin.email });
  redirect("/admin");
}

export async function logout() {
  await destroySession();
  redirect("/admin/login");
}

// ---------- Villages ----------

export async function saveVillage(_prev: FormState, formData: FormData): Promise<FormState> {
  await requireAdmin();
  const parsed = parse(villageSchema, formData);
  if (!parsed.success) return invalid(parsed.error);

  const id = rowId(formData);
  try {
    if (id) await db.update(villages).set(parsed.data).where(eq(villages.id, id));
    else await db.insert(villages).values(parsed.data);
  } catch (error) {
    if (isUniqueViolation(error)) {
      return { error: "Another village already uses this slug.", fieldErrors: { slug: ["Already in use"] } };
    }
    throw error;
  }
  updateTag(TAGS.villages);
  redirect("/admin/villages");
}

export async function deleteVillage(formData: FormData) {
  await requireAdmin();
  const id = rowId(formData);
  if (id) await db.delete(villages).where(eq(villages.id, id));
  updateTag(TAGS.villages);
  updateTag(TAGS.schedule);
  updateTag(TAGS.photos);
  redirect("/admin/villages");
}

// ---------- Schedule ----------

export async function saveSchedule(_prev: FormState, formData: FormData): Promise<FormState> {
  await requireAdmin();
  const parsed = parse(scheduleSchema, formData);
  if (!parsed.success) return invalid(parsed.error);

  const id = rowId(formData);
  try {
    if (id) await db.update(scheduleEntries).set(parsed.data).where(eq(scheduleEntries.id, id));
    else await db.insert(scheduleEntries).values(parsed.data);
  } catch (error) {
    if (isUniqueViolation(error)) {
      return { error: "This village already has dates for that year. Edit the existing entry instead." };
    }
    throw error;
  }
  updateTag(TAGS.schedule);
  redirect("/admin/schedule");
}

export async function deleteSchedule(formData: FormData) {
  await requireAdmin();
  const id = rowId(formData);
  if (id) await db.delete(scheduleEntries).where(eq(scheduleEntries.id, id));
  updateTag(TAGS.schedule);
  redirect("/admin/schedule");
}

// ---------- Photos ----------

export async function getUploadSignature() {
  await requireAdmin();
  return createUploadSignature();
}

export async function savePhoto(_prev: FormState, formData: FormData): Promise<FormState> {
  await requireAdmin();
  const parsed = parse(photoSchema, formData);
  if (!parsed.success) return invalid(parsed.error);

  const id = rowId(formData);
  if (id) await db.update(photos).set(parsed.data).where(eq(photos.id, id));
  else await db.insert(photos).values(parsed.data);
  updateTag(TAGS.photos);
  redirect(adminReturnPath(formData, "/admin/photos"));
}

export async function deletePhoto(formData: FormData) {
  await requireAdmin();
  const id = rowId(formData);
  if (id) {
    const deleted = await db.delete(photos).where(eq(photos.id, id)).returning();
    if (deleted[0]?.cloudinaryPublicId) {
      await deleteCloudinaryImage(deleted[0].cloudinaryPublicId);
    }
    if (deleted[0]) await deleteLocalUpload(deleted[0].url);
  }
  updateTag(TAGS.photos);
  redirect(adminReturnPath(formData, "/admin/photos"));
}

// ---------- Blog ----------

export async function saveArticle(_prev: FormState, formData: FormData): Promise<FormState> {
  await requireAdmin();
  const parsed = parse(articleSchema, formData);
  if (!parsed.success) return invalid(parsed.error);

  const id = rowId(formData);
  try {
    if (id) {
      const existing = await db.select().from(articles).where(eq(articles.id, id)).limit(1);
      // Keep the original publish date; set it the first time a post goes live.
      const publishedAt =
        existing[0]?.publishedAt ?? (parsed.data.published ? new Date() : null);
      await db.update(articles).set({ ...parsed.data, publishedAt }).where(eq(articles.id, id));
    } else {
      await db
        .insert(articles)
        .values({ ...parsed.data, publishedAt: parsed.data.published ? new Date() : null });
    }
  } catch (error) {
    if (isUniqueViolation(error)) {
      return { error: "Another post already uses this slug.", fieldErrors: { slug: ["Already in use"] } };
    }
    throw error;
  }
  updateTag(TAGS.articles);
  redirect("/admin/blog");
}

export async function deleteArticle(formData: FormData) {
  await requireAdmin();
  const id = rowId(formData);
  if (id) await db.delete(articles).where(eq(articles.id, id));
  updateTag(TAGS.articles);
  redirect("/admin/blog");
}
