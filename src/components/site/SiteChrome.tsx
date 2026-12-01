import Link from "next/link";
import { Suspense } from "react";
import type { Dictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";
import { LocaleSwitch } from "./LocaleSwitch";
import { WovenBand } from "./WovenBand";

export function FlowerMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      {[0, 60, 120, 180, 240, 300].map((angle) => (
        <ellipse
          key={angle}
          cx="16"
          cy="8"
          rx="4"
          ry="7"
          transform={`rotate(${angle} 16 16)`}
          fill="currentColor"
          opacity="0.85"
        />
      ))}
      <circle cx="16" cy="16" r="3.5" fill="#e0992a" />
    </svg>
  );
}

export function SiteHeader({ locale, t }: { locale: Locale; t: Dictionary }) {
  const links = [
    { href: `/${locale}/villages`, label: t.nav.villages },
    { href: `/${locale}/schedule`, label: t.nav.schedule },
    { href: `/${locale}/gallery`, label: t.nav.gallery },
    { href: `/${locale}/blog`, label: t.nav.blog },
    { href: `/${locale}/about`, label: t.nav.about },
  ];

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-cream/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3">
        <Link href={`/${locale}`} className="flex items-center gap-2 text-pine-deep">
          <FlowerMark className="size-7 text-rose" />
          <span className="font-display text-xl font-semibold">{t.siteName}</span>
        </Link>
        <nav aria-label="Main" className="order-3 flex w-full gap-x-5 overflow-x-auto text-sm sm:order-none sm:w-auto">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="whitespace-nowrap py-1 text-muted hover:text-ink">
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto">
          <Suspense fallback={null}>
            <LocaleSwitch current={locale} />
          </Suspense>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter({ locale, t }: { locale: Locale; t: Dictionary }) {
  const links = [
    { href: `/${locale}/villages`, label: t.nav.villages },
    { href: `/${locale}/schedule`, label: t.nav.schedule },
    { href: `/${locale}/gallery`, label: t.nav.gallery },
    { href: `/${locale}/blog`, label: t.nav.blog },
    { href: `/${locale}/about`, label: t.nav.about },
  ];
  return (
    <footer className="bg-[#14241c] text-cream/75">
      <WovenBand />
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="flex items-center gap-2">
            <FlowerMark className="size-7 text-rose" />
            <span className="font-display text-2xl text-cream">{t.siteName}</span>
          </p>
          <p className="mt-2 max-w-sm">{t.tagline}</p>
          <p className="mt-6 text-sm text-cream/50">{t.footer.line}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-marigold">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}

/** Faint ridge line used at the foot of the dark page headers. */
export function RidgeLine() {
  return (
    <svg
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="absolute inset-x-0 bottom-0 h-20 w-full"
    >
      <path d="M0 90 L180 50 L330 80 L520 30 L700 75 L900 20 L1080 70 L1260 35 L1440 70 V120 H0Z" fill="#223b2c" />
      <path d="M0 110 L240 85 L480 105 L760 80 L1040 105 L1280 86 L1440 100 V120 H0Z" fill="#1a2e23" />
    </svg>
  );
}

/** The dark header band shared by every inner page. */
export function PageBand({
  children,
  imageUrl,
}: {
  children: React.ReactNode;
  /** Optional photo behind the band, darkened for legibility. */
  imageUrl?: string;
}) {
  return (
    <>
      <div className="relative isolate overflow-hidden bg-[#14241c] text-cream">
        {imageUrl ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element -- admin-entered URL on any host */}
            <img src={imageUrl} alt="" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#14241c] via-[#14241c]/75 to-[#14241c]/40" />
          </>
        ) : (
          <RidgeLine />
        )}
        <div className="rise relative mx-auto max-w-6xl px-4 pt-14 pb-24 sm:pt-20 sm:pb-28">{children}</div>
      </div>
      <WovenBand />
    </>
  );
}

export function PageIntro({ title, lead }: { title: string; lead?: string }) {
  return (
    <>
      <PageBand>
        <h1 className="font-display text-5xl leading-[1.05] font-semibold text-balance sm:text-6xl">{title}</h1>
        {lead && <p className="mt-4 max-w-2xl text-lg text-cream/75">{lead}</p>}
      </PageBand>
      <div className="h-12 sm:h-14" />
    </>
  );
}

export function SectionHeading({
  title,
  href,
  linkLabel,
}: {
  title: string;
  href?: string;
  linkLabel?: string;
}) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4">
      <h2 className="font-display text-3xl text-pine-deep">{title}</h2>
      {href && (
        <Link href={href} className="shrink-0 text-sm font-medium text-rose hover:underline">
          {linkLabel} →
        </Link>
      )}
    </div>
  );
}
