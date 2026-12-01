import type { Metadata } from "next";
import { ArticleCard, EmptyState } from "@/components/site/cards";
import { PageIntro } from "@/components/site/SiteChrome";
import { getPublishedArticles } from "@/lib/data";
import { getDictionary } from "@/lib/dictionaries";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDictionary();
  return { title: t.blog.title, description: t.blog.lead };
}

export default async function BlogPage() {
  const { locale, t } = await getDictionary();
  const articles = await getPublishedArticles();

  return (
    <>
      <PageIntro title={t.blog.title} lead={t.blog.lead} />
      <div className="mx-auto max-w-6xl px-4">
        {articles.length === 0 ? (
          <EmptyState>{t.blog.empty}</EmptyState>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <ArticleCard key={article.id} article={article} locale={locale} t={t} />
            ))}
          </div>
        )}
      </div>
    </>
  );
}
