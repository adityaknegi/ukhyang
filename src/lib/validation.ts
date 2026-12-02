import { z } from "zod";

const text = (max: number) => z.string().trim().max(max);
const slug = z
  .string()
  .trim()
  .toLowerCase()
  .min(1, "Slug is required")
  .max(80)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers and hyphens only");

const imageUrl = z
  .string()
  .trim()
  .max(1000)
  .refine(
    (v) => v === "" || /^https:\/\//.test(v) || /^\/uploads\/[\w.-]+$/.test(v),
    "Image URL must start with https://",
  );

const optionalNumber = (min: number, max: number) =>
  z
    .string()
    .trim()
    .transform((v) => (v === "" ? null : Number(v)))
    .refine((v) => v === null || (Number.isFinite(v) && v >= min && v <= max), {
      message: `Must be between ${min} and ${max}`,
    });

const checkbox = z
  .union([z.literal("on"), z.literal(""), z.undefined(), z.null()])
  .transform((v) => v === "on");

const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Pick a date");

const optionalId = z
  .string()
  .trim()
  .transform((v) => (v === "" ? null : Number(v)))
  .refine((v) => v === null || (Number.isInteger(v) && v > 0), "Invalid choice");

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email("Enter a valid email")),
  password: z.string().min(1, "Enter your password"),
});

export const villageSchema = z.object({
  slug,
  nameEn: text(120).min(1, "English name is required"),
  nameHi: text(120),
  deityEn: text(200),
  deityHi: text(200),
  summaryEn: text(400),
  summaryHi: text(400),
  descriptionEn: text(20000),
  descriptionHi: text(20000),
  lat: optionalNumber(-90, 90),
  lng: optionalNumber(-180, 180),
  coverImageUrl: imageUrl,
  published: checkbox,
});

export const scheduleSchema = z
  .object({
    villageId: z.coerce.number().int().positive("Choose a village"),
    year: z.coerce.number().int().min(1990).max(2100),
    startDate: isoDate,
    endDate: isoDate,
    noteEn: text(400),
    noteHi: text(400),
    confirmed: checkbox,
  })
  .refine((v) => v.endDate >= v.startDate, {
    message: "End date cannot be before the start date",
    path: ["endDate"],
  });

export const photoSchema = z.object({
  url: imageUrl.refine((v) => v !== "", "Upload a photo or paste an image URL"),
  cloudinaryPublicId: text(300),
  captionEn: text(300),
  captionHi: text(300),
  villageId: optionalId,
  year: optionalNumber(1900, 2100),
  credit: text(120),
  sourceUrl: z
    .string()
    .trim()
    .max(1000)
    .refine((v) => v === "" || /^https:\/\//.test(v), "Source link must start with https://"),
});

export const articleSchema = z.object({
  slug,
  titleEn: text(200).min(1, "English title is required"),
  titleHi: text(200),
  excerptEn: text(400),
  excerptHi: text(400),
  bodyEn: text(100000),
  bodyHi: text(100000),
  coverImageUrl: imageUrl,
  published: checkbox,
});
