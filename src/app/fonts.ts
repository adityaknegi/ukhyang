import { Fraunces, Mukta } from "next/font/google";

// Mukta covers both Latin and Devanagari, so Hindi and English share one body font.
export const bodyFont = Mukta({
  variable: "--ff-body",
  subsets: ["latin", "devanagari"],
  weight: ["400", "500", "600", "700"],
});

export const displayFont = Fraunces({
  variable: "--ff-display",
  subsets: ["latin"],
});

export const fontClasses = `${bodyFont.variable} ${displayFont.variable}`;
