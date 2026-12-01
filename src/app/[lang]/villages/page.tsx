import type { Metadata } from "next";
import { EmptyState, VillageCard } from "@/components/site/cards";
import { PageIntro } from "@/components/site/SiteChrome";
import { getPublishedVillages } from "@/lib/data";
import { getDictionary } from "@/lib/dictionaries";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDictionary();
  return { title: t.villages.title, description: t.villages.lead };
}

export default async function VillagesPage() {
  const { locale, t } = await getDictionary();
  const villages = await getPublishedVillages();

  return (
    <>
      <PageIntro title={t.villages.title} lead={t.villages.lead} />
      <div className="mx-auto max-w-6xl px-4">
        {villages.length === 0 ? (
          <EmptyState>{t.villages.empty}</EmptyState>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {villages.map((village) => (
              <VillageCard key={village.id} village={village} locale={locale} />
            ))}
          </div>
        )}
      </div>
    </>
  );
}
