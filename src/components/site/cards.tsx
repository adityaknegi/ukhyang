import Link from "next/link";
import type { Article, Village } from "@/db/schema";
import type { ScheduleRow } from "@/lib/data";
import type { Dictionary } from "@/lib/dictionaries";
import { formatDate, formatDateRange, pick, type Locale } from "@/lib/i18n";
import { sized } from "@/lib/images";
import { FlowerMark } from "./SiteChrome";

/* eslint-disable @next/next/no-img-element -- images come from admin-entered URLs on any host */

function Cover({ url, alt, className }: { url: string; alt: string; className: string }) {
  if (!url) {
    return (
      <div className={`${className} flex items-center justify-center bg-gradient-to-br from-pine to-pine-deep`}>
        <FlowerMark className="size-12 text-marigold-soft/70" />
      </div>
    );
  }
  return <img src={sized(url, 800)} alt={alt} loading="lazy" className={`${className} object-cover`} />;
}

export function VillageCard({ village, locale }: { village: Village; locale: Locale }) {
  const name = pick(locale, village.nameEn, village.nameHi);
  const summary = pick(locale, village.summaryEn, village.summaryHi);
  const href = `/${locale}/villages/${village.slug}`;

  // Without a photo the card leads with the name instead of an empty picture area.
  if (!village.coverImageUrl) {
    return (
      <Link
        href={href}
        className="group flex flex-col rounded-2xl border border-line bg-cream p-6 transition hover:-translate-y-0.5 hover:border-rose/50 hover:shadow-lg"
      >
        <FlowerMark className="size-7 text-rose transition duration-500 group-hover:rotate-45" />
        <h3 className="mt-4 font-display text-3xl text-pine-deep group-hover:text-rose">{name}</h3>
        <p className="mt-2 flex-1 text-sm text-muted">{summary}</p>
        <span aria-hidden="true" className="mt-4 text-lg text-rose">→</span>
      </Link>
    );
  }

  return (
    <Link
      href={href}
      className="group block overflow-hidden rounded-2xl border border-line bg-paper transition hover:-translate-y-0.5 hover:shadow-lg"
    >
      <Cover url={village.coverImageUrl} alt="" className="h-44 w-full transition duration-500 group-hover:scale-105" />
      <div className="p-5">
        <h3 className="font-display text-2xl text-pine-deep group-hover:text-rose">{name}</h3>
        <p className="mt-2 line-clamp-3 text-sm text-muted">{summary}</p>
      </div>
    </Link>
  );
}

export function ArticleCard({
  article,
  locale,
  t,
}: {
  article: Article;
  locale: Locale;
  t: Dictionary;
}) {
  return (
    <Link
      href={`/${locale}/blog/${article.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-paper transition hover:-translate-y-0.5 hover:shadow-lg"
    >
      <Cover url={article.coverImageUrl} alt="" className="h-44 w-full" />
      <div className="flex flex-1 flex-col p-5">
        {article.publishedAt && (
          <p className="text-xs uppercase tracking-wide text-muted">
            {formatDate(locale, article.publishedAt)}
          </p>
        )}
        <h3 className="mt-1 font-display text-xl text-pine-deep group-hover:text-rose">
          {pick(locale, article.titleEn, article.titleHi)}
        </h3>
        <p className="mt-2 line-clamp-3 flex-1 text-sm text-muted">
          {pick(locale, article.excerptEn, article.excerptHi)}
        </p>
        <span className="mt-3 text-sm font-medium text-rose">{t.blog.readMore} →</span>
      </div>
    </Link>
  );
}

export function ScheduleList({
  entries,
  locale,
  t,
}: {
  entries: ScheduleRow[];
  locale: Locale;
  t: Dictionary;
}) {
  return (
    <ol className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-paper">
      {entries.map((entry) => (
        <li key={entry.id} className="flex flex-wrap items-center gap-x-6 gap-y-1 px-5 py-4">
          <p className="w-40 shrink-0 font-display text-lg text-pine-deep">
            {formatDateRange(locale, entry.startDate, entry.endDate)}
          </p>
          <div className="min-w-0 flex-1">
            <Link
              href={`/${locale}/villages/${entry.villageSlug}`}
              className="font-semibold text-ink hover:text-rose"
            >
              {pick(locale, entry.villageNameEn, entry.villageNameHi)}
            </Link>
            {pick(locale, entry.noteEn, entry.noteHi) && (
              <p className="text-sm text-muted">{pick(locale, entry.noteEn, entry.noteHi)}</p>
            )}
          </div>
          <span
            className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
              entry.confirmed ? "bg-pine/10 text-pine" : "bg-marigold-soft text-ink"
            }`}
          >
            {entry.confirmed ? t.schedule.confirmed : t.schedule.tentative}
          </span>
        </li>
      ))}
    </ol>
  );
}

export function PhotoTile({
  url,
  caption,
  meta,
  credit = "",
  sourceUrl = "",
  crop = false,
}: {
  url: string;
  caption: string;
  meta: string;
  /** Shown after the meta line, linked to sourceUrl when there is one. */
  credit?: string;
  sourceUrl?: string;
  /** Crop to a uniform 4:3 frame, for even grids. */
  crop?: boolean;
}) {
  const creditNode = sourceUrl ? (
    <a href={sourceUrl} target="_blank" rel="noreferrer" className="underline decoration-line underline-offset-2 hover:text-rose">
      {credit || sourceUrl.replace(/^https:\/\/(www\.)?/, "").split("/")[0]}
    </a>
  ) : (
    credit
  );
  const hasCredit = Boolean(credit || sourceUrl);
  return (
    <figure
      className={`overflow-hidden rounded-xl border border-line bg-paper ${
        crop ? "flex h-full flex-col" : "mb-4 break-inside-avoid"
      }`}
    >
      <a href={sized(url, 1800)} target="_blank" rel="noreferrer">
        <img
          src={sized(url, 700)}
          alt={caption}
          loading="lazy"
          className={crop ? "aspect-[4/3] w-full object-cover" : "w-full"}
        />
      </a>
      {(caption || meta || hasCredit) && (
        <figcaption className="px-3 py-2 text-sm">
          {caption && <p>{caption}</p>}
          {(meta || hasCredit) && (
            <p className="text-xs text-muted">
              {meta}
              {meta && hasCredit && " · "}
              {creditNode}
            </p>
          )}
        </figcaption>
      )}
    </figure>
  );
}

export function EmptyState({ children }: { children: React.ReactNode }) {
  return (
    <p className="rounded-2xl border border-dashed border-line px-6 py-12 text-center text-muted">
      {children}
    </p>
  );
}
