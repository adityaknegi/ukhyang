import type { Metadata } from "next";
import { FlowerMark, PageIntro } from "@/components/site/SiteChrome";
import { getDictionary } from "@/lib/dictionaries";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDictionary();
  return { title: t.about.title, description: t.about.p1 };
}

export default async function AboutPage() {
  const { t } = await getDictionary();

  return (
    <>
      <PageIntro title={t.about.title} lead={t.about.p1} />
      <div className="mx-auto max-w-6xl space-y-16 px-4">
        <p className="max-w-3xl font-display text-2xl leading-snug text-pine-deep sm:text-3xl">
          {t.about.p2}
        </p>

        <section className="grid items-center gap-8 rounded-3xl bg-pine-deep p-8 text-cream sm:grid-cols-[auto_1fr] sm:p-12">
          <FlowerMark className="size-28 text-rose sm:size-36" />
          <div>
            <h2 className="font-display text-3xl">{t.about.flowerTitle}</h2>
            <p className="mt-3 max-w-2xl text-lg text-cream/80">{t.about.flowerBody}</p>
          </div>
        </section>

        <section>
          <h2 className="font-display text-3xl text-pine-deep">{t.about.etiquetteTitle}</h2>
          <ul className="mt-6 grid gap-5 sm:grid-cols-2">
            {t.about.etiquette.map((item) => (
              <li key={item} className="flex gap-4 rounded-2xl border border-line bg-paper p-5">
                <FlowerMark className="mt-0.5 size-6 shrink-0 text-marigold" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="max-w-3xl border-l-4 border-rose pl-5">
          <h2 className="font-display text-xl text-pine-deep">{t.about.noteTitle}</h2>
          <p className="mt-1 text-muted">{t.about.noteBody}</p>
        </section>
      </div>
    </>
  );
}
