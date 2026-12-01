import type { MetadataRoute } from "next";
import { getPublishedArticles, getPublishedVillages } from "@/lib/data";
import { locales } from "@/lib/i18n";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const [villages, articles] = await Promise.all([
    getPublishedVillages(),
    getPublishedArticles(),
  ]);

  const paths = [
    "",
    "/villages",
    "/schedule",
    "/gallery",
    "/blog",
    "/about",
    ...villages.map((v) => `/villages/${v.slug}`),
    ...articles.map((a) => `/blog/${a.slug}`),
  ];

  return locales.flatMap((locale) =>
    paths.map((path) => ({ url: `${base}/${locale}${path}` })),
  );
}
