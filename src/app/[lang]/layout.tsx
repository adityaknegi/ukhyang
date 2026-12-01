import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "@/components/site/SiteChrome";
import { getDictionary } from "@/lib/dictionaries";
import { locales } from "@/lib/i18n";
import { fontClasses } from "../fonts";
import "../globals.css";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getDictionary();
  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
    title: { default: `${t.siteName} · ${t.tagline}`, template: `%s · ${t.siteName}` },
    description: t.home.lead,
    alternates: { languages: { en: "/en", hi: "/hi" } },
    openGraph: { siteName: t.siteName, locale: locale === "hi" ? "hi_IN" : "en_IN", type: "website" },
  };
}

export default async function SiteLayout({ children }: LayoutProps<"/[lang]">) {
  const { locale, t } = await getDictionary();

  return (
    <html lang={locale} className={`${fontClasses} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <SiteHeader locale={locale} t={t} />
        <main className="flex-1 [&>*:last-child:not(section)]:mb-24">{children}</main>
        <SiteFooter locale={locale} t={t} />
      </body>
    </html>
  );
}
