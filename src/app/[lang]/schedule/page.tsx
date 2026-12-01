import type { Metadata } from "next";
import { EmptyState, ScheduleList } from "@/components/site/cards";
import { PageIntro } from "@/components/site/SiteChrome";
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
      </div>
    </>
  );
}
