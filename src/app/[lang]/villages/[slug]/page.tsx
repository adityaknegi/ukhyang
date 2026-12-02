import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PhotoTile, VillageCard } from "@/components/site/cards";
import { InlineMarkdown, Markdown } from "@/components/site/Markdown";
import { PageBand } from "@/components/site/SiteChrome";
import {
  getPhotosForVillage,
  getPublishedVillages,
  getScheduleForVillage,
  getVillageBySlug,
} from "@/lib/data";
import { getDictionary } from "@/lib/dictionaries";
import { splitGlance } from "@/lib/glance";
import { formatDateRange, pick } from "@/lib/i18n";
import { sized } from "@/lib/images";

type Props = PageProps<"/[lang]/villages/[slug]">;

export default async function VillagePage({ params }: Props) {
  const { t } = await getDictionary();
  // The slug is only known per request, so the page body streams in.
  return (
    <Suspense
      fallback={
        <PageBand>
          <p className="text-cream/70">{t.loading}</p>
        </PageBand>
      }
    >
      <VillageContent params={params} />
    </Suspense>
  );
}

async function VillageContent({ params }: Pick<Props, "params">) {
  const { slug } = await params;
  const { locale, t } = await getDictionary();
  const village = await getVillageBySlug(slug);
  if (!village) notFound();

  const [schedule, photos, allVillages] = await Promise.all([
    getScheduleForVillage(village.id),
    getPhotosForVillage(village.id),
    getPublishedVillages(),
  ]);
  // The next three villages in alphabetical order, wrapping round.
  const index = allVillages.findIndex((v) => v.id === village.id);
  const moreVillages = [1, 2, 3]
    .map((step) => allVillages[(index + step) % allVillages.length])
    .filter((v, i, list) => v && v.id !== village.id && list.indexOf(v) === i);
  const name = pick(locale, village.nameEn, village.nameHi);
  const summary = pick(locale, village.summaryEn, village.summaryHi);
  const deity = pick(locale, village.deityEn, village.deityHi);
  const { facts, body: description } = splitGlance(
    pick(locale, village.descriptionEn, village.descriptionHi),
  );
  // The deity has its own field; drop the fact that repeats it.
  const glance = [
    ...(deity ? [{ label: t.villages.deity, value: deity }] : []),
    ...facts.filter((f) => !deity || !f.value.startsWith(deity)),
  ];
  const hasAside = glance.length > 0 || schedule.length > 0;

  return (
    <article>
      <title>{`${name} · ${t.siteName}`}</title>
      <meta name="description" content={summary} />

      <PageBand imageUrl={village.coverImageUrl ? sized(village.coverImageUrl, 1800) : undefined}>
        <Link
          href={`/${locale}/villages`}
          className="text-sm font-semibold text-marigold hover:underline"
        >
          ← {t.villages.back}
        </Link>
        <h1 className="mt-4 font-display text-6xl leading-tight font-semibold sm:text-8xl">{name}</h1>
        {summary && <p className="mt-5 max-w-2xl text-lg text-cream/80">{summary}</p>}
      </PageBand>

      <div
        className={`mx-auto mt-12 grid max-w-6xl gap-10 px-4 ${
          hasAside ? "lg:grid-cols-[minmax(0,1fr)_19rem]" : ""
        }`}
      >
        <div className="min-w-0 max-w-3xl">{description && <Markdown>{description}</Markdown>}</div>
        {hasAside && (
          <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
            {glance.length > 0 && (
              <div className="rounded-2xl border border-line bg-paper p-6">
                <h2 className="text-xs font-semibold uppercase tracking-[0.15em] text-rose">
                  {t.villages.glance}
                </h2>
                <dl className="mt-4 divide-y divide-line">
                  {glance.map((fact) => (
                    <div key={fact.label} className="py-3 first:pt-0 last:pb-0">
                      <dt className="text-xs font-medium text-muted">{fact.label}</dt>
                      <dd
                        className={`mt-0.5 ${
                          fact.label === t.villages.deity
                            ? "font-display text-2xl text-pine-deep"
                            : "text-[0.95rem] leading-snug"
                        }`}
                      >
                        <InlineMarkdown>{fact.value}</InlineMarkdown>
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
            {schedule.length > 0 && (
              <div className="rounded-2xl border border-line bg-paper p-6">
                <h2 className="text-xs font-semibold uppercase tracking-[0.15em] text-rose">
                  {t.villages.dates}
                </h2>
                <ul className="mt-3 divide-y divide-line">
                  {schedule.map((entry) => (
                    <li key={entry.id} className="flex items-baseline justify-between gap-3 py-2 text-sm">
                      <span>
                        <span className="font-display text-lg text-pine-deep">{entry.year}</span>{" "}
                        {formatDateRange(locale, entry.startDate, entry.endDate)}
                      </span>
                      <span
                        className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-medium ${
                          entry.confirmed ? "bg-pine/10 text-pine" : "bg-marigold-soft text-ink"
                        }`}
                      >
                        {entry.confirmed ? t.schedule.confirmed : t.schedule.tentative}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        )}
      </div>

      {photos.length > 0 && (
        <section className="mx-auto mt-16 max-w-6xl px-4">
          <h2 className="mb-6 font-display text-4xl text-pine-deep">{t.villages.photos}</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {photos.map((photo) => (
              <PhotoTile
                crop
                key={photo.id}
                url={photo.url}
                caption={pick(locale, photo.captionEn, photo.captionHi)}
                meta={photo.year ? String(photo.year) : ""}
                credit={photo.credit}
                sourceUrl={photo.sourceUrl}
              />
            ))}
          </div>
        </section>
      )}

      {moreVillages.length > 0 && (
        <section className="mx-auto mt-20 max-w-6xl px-4">
          <h2 className="mb-6 font-display text-3xl text-pine-deep">{t.villages.more}</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {moreVillages.map((v) => (
              <VillageCard key={v.id} village={v} locale={locale} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
