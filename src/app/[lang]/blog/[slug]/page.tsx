import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Markdown } from "@/components/site/Markdown";
import { PageBand } from "@/components/site/SiteChrome";
import { getArticleBySlug } from "@/lib/data";
import { getDictionary } from "@/lib/dictionaries";
import { formatDate, pick } from "@/lib/i18n";
import { sized } from "@/lib/images";

type Props = PageProps<"/[lang]/blog/[slug]">;

export default async function ArticlePage({ params }: Props) {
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
      <ArticleContent params={params} />
    </Suspense>
  );
}

async function ArticleContent({ params }: Pick<Props, "params">) {
  const { slug } = await params;
  const { locale, t } = await getDictionary();
  const article = await getArticleBySlug(slug);
  if (!article) notFound();

  const title = pick(locale, article.titleEn, article.titleHi);
  const excerpt = pick(locale, article.excerptEn, article.excerptHi);

  return (
    <article>
      <title>{`${title} · ${t.siteName}`}</title>
      <meta name="description" content={excerpt} />

      <PageBand>
        <div className="max-w-3xl">
          <Link href={`/${locale}/blog`} className="text-sm font-semibold text-marigold hover:underline">
            ← {t.blog.back}
          </Link>
          {article.publishedAt && (
            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-cream/60">
              {formatDate(locale, article.publishedAt)}
            </p>
          )}
          <h1 className="mt-2 font-display text-4xl leading-[1.08] font-semibold text-balance sm:text-6xl">
            {title}
          </h1>
          {excerpt && <p className="mt-5 text-lg text-cream/80">{excerpt}</p>}
        </div>
      </PageBand>

      <div className="mx-auto max-w-3xl px-4">
        {article.coverImageUrl && (
          // eslint-disable-next-line @next/next/no-img-element -- admin-entered URL on any host
          <img
            src={sized(article.coverImageUrl, 1600)}
            alt=""
            className="mt-10 w-full rounded-2xl object-cover"
          />
        )}
        <div className="mt-10">
          <Markdown>{pick(locale, article.bodyEn, article.bodyHi)}</Markdown>
        </div>
      </div>
    </article>
  );
}
