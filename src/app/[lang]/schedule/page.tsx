import type { Metadata } from "next";
import Link from "next/link";
import { EmptyState, ScheduleList } from "@/components/site/cards";
import { FlowerMark, PageIntro } from "@/components/site/SiteChrome";
import { getSchedule } from "@/lib/data";
import { getDictionary } from "@/lib/dictionaries";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDictionary();
  return { title: t.schedule.title, description: t.schedule.lead };
}

export default async function SchedulePage() {
  const { locale, t } = await getDictionary();
  const entries = await getSchedule();
  const years = [...new Set(entries.map((e) => e.year))];

  return (
    <>
      <PageIntro title={t.schedule.title} lead={t.schedule.lead} />
      <div className="mx-auto max-w-4xl space-y-12 px-4">
        {years.length === 0 && <EmptyState>{t.schedule.empty}</EmptyState>}
        {years.map((year) => (
          <section key={year}>
            <h2 className="mb-4 font-display text-3xl text-pine-deep">{year}</h2>
            <ScheduleList entries={entries.filter((e) => e.year === year)} locale={locale} t={t} />
          </section>
        ))}

        <section className="rounded-3xl bg-paper p-8 ring-1 ring-line sm:p-10">
          <h2 className="font-display text-3xl text-pine-deep">{t.schedule.seasonTitle}</h2>
          <p className="mt-2 max-w-2xl text-muted">{t.schedule.seasonLead}</p>
          <ol className="mt-8 space-y-5">
            {t.schedule.season.map((item) => (
              <li key={item.when} className="grid gap-1 sm:grid-cols-[11rem_1fr] sm:gap-6">
                <span className="flex items-center gap-2 font-display text-lg text-rose">
                  <FlowerMark className="size-4 shrink-0 text-marigold" />
                  {item.when}
                </span>
                <span>
                  {item.slug ? (
                    <Link
                      href={`/${locale}/villages/${item.slug}`}
                      className="decoration-rose underline-offset-4 hover:text-rose hover:underline"
                    >
                      {item.what}
                    </Link>
                  ) : (
                    item.what
                  )}
                </span>
              </li>
            ))}
          </ol>
          <Link
            href={`/${locale}/about#visit`}
            className="mt-8 inline-block text-sm font-semibold text-rose hover:underline"
          >
            {t.schedule.seasonVisit} →
          </Link>
        </section>
      </div>
    </>
  );
}
