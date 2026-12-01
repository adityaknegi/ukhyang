export const locales = ["en", "hi"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export function isLocale(value: string | undefined): value is Locale {
  return locales.includes(value as Locale);
}

/** Pick the Hindi text when viewing in Hindi, falling back to English. */
export function pick(locale: Locale, en: string, hi: string): string {
  return locale === "hi" && hi.trim() ? hi : en;
}

export function formatDateRange(locale: Locale, start: string, end: string) {
  const fmt = new Intl.DateTimeFormat(locale === "hi" ? "hi-IN" : "en-IN", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  });
  const s = new Date(`${start}T00:00:00Z`);
  const e = new Date(`${end}T00:00:00Z`);
  return start === end ? fmt.format(s) : `${fmt.format(s)} – ${fmt.format(e)}`;
}

export function formatDate(locale: Locale, value: Date | string) {
  return new Intl.DateTimeFormat(locale === "hi" ? "hi-IN" : "en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  }).format(new Date(value));
}
