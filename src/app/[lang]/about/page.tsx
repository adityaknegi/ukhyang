import type { Metadata } from "next";
import { FlowerMark, PageIntro } from "@/components/site/SiteChrome";
import { getDictionary } from "@/lib/dictionaries";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDictionary();
  return { title: t.about.title, description: t.about.p1 };
}

export default async function AboutPage() {
  const { t } = await getDictionary();
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: t.about.faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />
      <PageIntro title={t.about.title} lead={t.about.p1} />
      <div className="mx-auto max-w-6xl space-y-16 px-4">
        <p className="max-w-3xl font-display text-2xl leading-snug text-pine-deep sm:text-3xl">
          {t.about.p2}
        </p>

        <section>
          <h2 className="font-display text-3xl text-pine-deep">{t.about.namesTitle}</h2>
          <p className="mt-3 max-w-3xl text-muted">{t.about.namesBody}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {t.about.names.map((name) => (
              <li
                key={name}
                className="rounded-full border border-line bg-paper px-4 py-1.5 font-display text-lg text-pine-deep"
              >
                {name}
              </li>
            ))}
          </ul>
        </section>

        <section className="grid items-center gap-8 rounded-3xl bg-pine-deep p-8 text-cream sm:grid-cols-[auto_1fr] sm:p-12">
          <FlowerMark className="size-28 text-rose sm:size-36" />
          <div>
            <h2 className="font-display text-3xl">{t.about.flowerTitle}</h2>
            <p className="mt-3 max-w-2xl text-lg text-cream/80">{t.about.flowerBody}</p>
          </div>
        </section>

        <section>
          <h2 className="font-display text-3xl text-pine-deep">{t.about.stepsTitle}</h2>
          <p className="mt-3 max-w-3xl text-muted">{t.about.stepsLead}</p>
          <ol className="mt-8 ml-3.5 space-y-7 border-l-2 border-line pl-7">
            {t.about.steps.map((step, i) => (
              <li key={step.title} className="relative">
                <span className="absolute top-0.5 -left-[2.625rem] grid size-7 place-items-center rounded-full bg-rose text-sm font-semibold text-white">
                  {i + 1}
                </span>
                <h3 className="font-display text-xl text-pine-deep">{step.title}</h3>
                <p className="mt-1 max-w-3xl">{step.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="visit" className="scroll-mt-24">
          <h2 className="font-display text-3xl text-pine-deep">{t.about.visitTitle}</h2>
          <dl className="mt-6 grid gap-5 sm:grid-cols-2">
            {t.about.visit.map((item) => (
              <div key={item.title} className="rounded-2xl border border-line bg-paper p-6">
                <dt className="text-xs font-semibold uppercase tracking-[0.15em] text-rose">{item.title}</dt>
                <dd className="mt-2">{item.body}</dd>
              </div>
            ))}
          </dl>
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

        <section>
          <h2 className="font-display text-3xl text-pine-deep">{t.about.faqTitle}</h2>
          <div className="mt-6 divide-y divide-line border-y border-line">
            {t.about.faq.map((item) => (
              <details key={item.q} className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-xl text-pine-deep">
                  {item.q}
                  <span aria-hidden="true" className="text-rose transition group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-2 max-w-3xl text-muted">{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="max-w-3xl border-l-4 border-rose pl-5">
          <h2 className="font-display text-xl text-pine-deep">{t.about.noteTitle}</h2>
          <p className="mt-1 text-muted">{t.about.noteBody}</p>
        </section>
      </div>
    </>
  );
}
