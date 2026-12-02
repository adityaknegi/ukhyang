import Link from "next/link";
import {
  ArticleCard,
  PhotoTile,
  ScheduleList,
  VillageCard,
} from "@/components/site/cards";
import { FlowerMark, SectionHeading } from "@/components/site/SiteChrome";
import { WovenBand } from "@/components/site/WovenBand";
import type { Village } from "@/db/schema";
import {
  getFeaturedSchedule,
  getPhotos,
  getPublishedArticles,
  getPublishedVillages,
} from "@/lib/data";
import { getDictionary } from "@/lib/dictionaries";
import { pick, type Locale } from "@/lib/i18n";
import { sized } from "@/lib/images";

/** Ridges along the foot of the hero, with snow on the far peaks. */
function HeroScene() {
  return (
    <svg
      viewBox="0 0 1440 400"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="absolute inset-x-0 bottom-0 h-[55%] w-full"
    >
      <path d="M0 300 L200 240 L380 290 L560 220 L700 140 L840 260 L1010 90 L1180 270 L1300 190 L1440 280 V400 H0Z" fill="#31503f" />
      {/* snow caps follow each peak's own slopes */}
      <path d="M700 140 L658 164 L676 160 L690 174 L704 160 L720 176 L736 170 L742 176Z" fill="#f3eee2" />
      <path d="M1010 90 L950 150 L972 142 L990 160 L1008 142 L1028 162 L1046 148 L1064 152Z" fill="#f3eee2" />
      <path d="M1300 190 L1262 216 L1280 210 L1296 224 L1310 212 L1328 220Z" fill="#f3eee2" />
      <path d="M0 340 L170 270 L330 330 L520 250 L700 320 L880 260 L1080 330 L1260 270 L1440 320 V400 H0Z" fill="#223b2c" />
      <path d="M0 375 L240 335 L480 368 L760 328 L1040 368 L1280 336 L1440 360 V400 H0Z" fill="#14241c" />
    </svg>
  );
}

const stepIcons = [
  // a trail zigzagging up a peak
  <path key="climb" d="M4 40 L20 12 L28 24 L34 16 L44 40 M12 40 l6 -8 l-4 -6 l6 -8" />,
  // a flower held over a bowl
  <g key="offering">
    <circle cx="24" cy="14" r="3" />
    <path d="M24 5v4 M24 19v4 M15 14h4 M29 14h4 M17.6 7.6l2.8 2.8 M27.6 17.6l2.8 2.8 M30.4 7.6l-2.8 2.8 M20.4 17.6l-2.8 2.8" />
    <path d="M8 30h32c0 7-7 12-16 12S8 37 8 30Z" />
  </g>,
  // dancers in a ring
  <g key="gathering">
    <circle cx="24" cy="24" r="14" strokeDasharray="2 6" />
    <circle cx="24" cy="10" r="3" /><circle cx="36" cy="17" r="3" /><circle cx="36" cy="31" r="3" />
    <circle cx="24" cy="38" r="3" /><circle cx="12" cy="31" r="3" /><circle cx="12" cy="17" r="3" />
  </g>,
];

/** Wild flowers scattered along the foot of the hero. */
function HeroFlowers() {
  const flowers = [
    { left: "4%", size: 22, color: "text-rose", bottom: 18 },
    { left: "11%", size: 14, color: "text-marigold", bottom: 34 },
    { left: "19%", size: 18, color: "text-paper", bottom: 12 },
    { left: "31%", size: 12, color: "text-rose", bottom: 30 },
    { left: "44%", size: 20, color: "text-marigold", bottom: 14 },
    { left: "57%", size: 13, color: "text-paper", bottom: 36 },
    { left: "66%", size: 24, color: "text-rose", bottom: 16 },
    { left: "78%", size: 15, color: "text-marigold", bottom: 32 },
    { left: "88%", size: 19, color: "text-paper", bottom: 12 },
    { left: "95%", size: 13, color: "text-rose", bottom: 30 },
  ];
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-16">
      {flowers.map((f) => (
        <span
          key={f.left}
          className={`absolute ${f.color}`}
          style={{ left: f.left, bottom: f.bottom, width: f.size, height: f.size }}
        >
          <FlowerMark className="h-full w-full" />
        </span>
      ))}
    </div>
  );
}

function FeatureVillage({
  village,
  locale,
  label,
}: {
  village: Village;
  locale: Locale;
  label: string;
}) {
  const name = pick(locale, village.nameEn, village.nameHi);
  return (
    <Link
      href={`/${locale}/villages/${village.slug}`}
      className="group relative flex min-h-80 flex-col justify-end overflow-hidden rounded-3xl bg-pine-deep p-7 text-cream sm:col-span-2 lg:row-span-2"
    >
      {village.coverImageUrl ? (
        // eslint-disable-next-line @next/next/no-img-element -- admin-entered URL on any host
        <img
          src={sized(village.coverImageUrl, 1200)}
          alt=""
          className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
      ) : null}
      <div className="absolute inset-0 bg-gradient-to-t from-pine-deep via-pine-deep/60 to-transparent" />
      <div className="relative">
        <h3 className="font-display text-4xl sm:text-5xl">{name}</h3>
        <p className="mt-3 max-w-md text-cream/80">
          {pick(locale, village.summaryEn, village.summaryHi)}
        </p>
        <span className="mt-4 inline-block text-sm font-semibold text-marigold group-hover:underline">
          {label.replace("{name}", name)} →
        </span>
      </div>
    </Link>
  );
}

export default async function HomePage() {
  const { locale, t } = await getDictionary();
  const [featured, villages, photos, articles] = await Promise.all([
    getFeaturedSchedule(),
    getPublishedVillages(),
    getPhotos(6),
    getPublishedArticles(3),
  ]);

  const steps = [
    { title: t.home.what1Title, body: t.home.what1Body, rule: "border-rose", num: "text-rose" },
    { title: t.home.what2Title, body: t.home.what2Body, rule: "border-marigold", num: "text-marigold" },
    { title: t.home.what3Title, body: t.home.what3Body, rule: "border-pine", num: "text-pine" },
  ];
  // Lead with a village that has a cover photo, if any does.
  const lead = villages.find((v) => v.coverImageUrl) ?? villages[0];
  const others = villages.filter((v) => v !== lead).slice(0, 4);

  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#14241c] bg-[radial-gradient(ellipse_70%_60%_at_72%_100%,rgba(224,153,42,0.42),rgba(184,69,107,0.2)_45%,transparent_75%)] text-cream">
        <HeroScene />
        <div className="rise relative mx-auto grid max-w-6xl gap-10 px-4 pt-16 pb-44 sm:pt-20 sm:pb-56 lg:grid-cols-[1.5fr_1fr] lg:items-end">
          <div>
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-marigold">
              <FlowerMark className="size-5 text-rose" />
              {t.home.eyebrow}
            </p>
            <h1 className="mt-5 font-display text-[2.6rem] leading-[1.05] font-semibold text-balance sm:text-7xl">
              {t.home.title}
            </h1>
            <p className="mt-6 max-w-xl text-lg text-cream/80">{t.home.lead}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={`/${locale}/villages`}
                className="rounded-full bg-marigold px-6 py-3 text-sm font-semibold text-pine-deep hover:bg-marigold-soft"
              >
                {t.home.ctaVillages}
              </Link>
              <Link
                href={`/${locale}/schedule`}
                className="rounded-full border border-cream/40 px-6 py-3 text-sm font-semibold text-cream hover:border-cream hover:bg-cream/10"
              >
                {t.home.ctaSchedule}
              </Link>
            </div>
          </div>

          {villages.length > 0 && (
            <nav aria-label={t.home.heroListLabel} className="lg:justify-self-end lg:text-right">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cream/60">
                {t.home.heroListLabel}
              </p>
              <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 font-display text-2xl lg:flex-col lg:gap-y-0.5 lg:text-3xl">
                {villages.slice(0, 7).map((village) => (
                  <li key={village.id}>
                    <Link
                      href={`/${locale}/villages/${village.slug}`}
                      className="text-cream/85 decoration-marigold decoration-2 underline-offset-4 hover:text-marigold hover:underline"
                    >
                      {pick(locale, village.nameEn, village.nameHi)}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>
        <HeroFlowers />
      </section>
      <WovenBand />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
        <h2 className="max-w-xl font-display text-4xl text-pine-deep">{t.home.whatTitle}</h2>
        <ol className="mt-10 grid gap-10 sm:grid-cols-3 sm:gap-8">
          {steps.map((step, index) => (
            <li key={step.title} className={`border-t-4 pt-5 ${step.rule}`}>
              <div className="flex items-end justify-between">
                <p className={`font-display text-6xl leading-none ${step.num}`}>{index + 1}</p>
                <svg
                  viewBox="0 0 48 48"
                  aria-hidden="true"
                  className={`size-12 ${step.num}`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {stepIcons[index]}
                </svg>
              </div>
              <h3 className="mt-4 font-display text-2xl text-pine-deep">{step.title}</h3>
              <p className="mt-2 text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
        <Link
          href={`/${locale}/about`}
          className="mt-10 inline-block text-sm font-semibold text-rose hover:underline"
        >
          {t.about.title} →
        </Link>
      </section>

      {lead && (
        <section className="bg-paper py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4">
            <SectionHeading
              title={t.home.villagesTitle}
              href={`/${locale}/villages`}
              linkLabel={t.home.viewAll}
            />
            <p className="-mt-3 mb-8 max-w-xl text-muted">{t.home.villagesLead}</p>
            {lead.coverImageUrl ? (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                <FeatureVillage village={lead} locale={locale} label={t.home.readVillage} />
                {others.map((village) => (
                  <VillageCard key={village.id} village={village} locale={locale} />
                ))}
              </div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {villages.slice(0, 6).map((village) => (
                  <VillageCard key={village.id} village={village} locale={locale} />
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {featured.year !== null && (
        <section className="mx-auto max-w-4xl px-4 py-16 sm:py-20">
          <SectionHeading
            title={t.home.scheduleTitle.replace("{year}", String(featured.year))}
            href={`/${locale}/schedule`}
            linkLabel={t.home.viewAll}
          />
          <ScheduleList entries={featured.entries} locale={locale} t={t} />
          <p className="mt-3 text-sm text-muted">{t.schedule.lead}</p>
        </section>
      )}

      {photos.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
          <SectionHeading
            title={t.home.galleryTitle}
            href={`/${locale}/gallery`}
            linkLabel={t.home.viewAll}
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {photos.map((photo) => (
              <PhotoTile
                crop
                key={photo.id}
                url={photo.url}
                caption={pick(locale, photo.captionEn, photo.captionHi)}
                meta=""
                credit={photo.credit}
                sourceUrl={photo.sourceUrl}
              />
            ))}
          </div>
        </section>
      )}

      {articles.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
          <SectionHeading
            title={t.home.blogTitle}
            href={`/${locale}/blog`}
            linkLabel={t.home.viewAll}
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <ArticleCard key={article.id} article={article} locale={locale} t={t} />
            ))}
          </div>
        </section>
      )}

      <section className="bg-pine-deep text-cream">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 lg:grid-cols-[1fr_2fr] lg:items-start">
          <h2 className="font-display text-3xl">{t.about.etiquetteTitle}</h2>
          <ul className="grid gap-x-10 gap-y-4 sm:grid-cols-2">
            {t.about.etiquette.map((item) => (
              <li key={item} className="flex gap-3 text-cream/85">
                <FlowerMark className="mt-1 size-4 shrink-0 text-marigold" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
