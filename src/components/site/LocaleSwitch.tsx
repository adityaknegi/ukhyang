"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, type Locale } from "@/lib/i18n";

const labels: Record<Locale, string> = { en: "English", hi: "हिन्दी" };

/** Links to the same page in the other language. */
export function LocaleSwitch({ current }: { current: Locale }) {
  const pathname = usePathname();
  const rest = pathname.replace(/^\/(en|hi)(?=\/|$)/, "");

  return (
    <div className="flex items-center gap-1 rounded-full border border-line bg-paper p-0.5 text-xs">
      {locales.map((locale) => (
        <Link
          key={locale}
          href={`/${locale}${rest}`}
          lang={locale}
          aria-current={locale === current ? "true" : undefined}
          className={`rounded-full px-2.5 py-1 font-medium ${
            locale === current ? "bg-pine text-white" : "text-muted hover:text-ink"
          }`}
        >
          {labels[locale]}
        </Link>
      ))}
    </div>
  );
}
