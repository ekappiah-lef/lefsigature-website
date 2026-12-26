import localFont from "next/font/local";

/**
 * Red Hat Display and Red Hat Text (SIL Open Font License), kept in the repo so
 * builds never depend on Google Fonts. Both are variable fonts.
 */
export const display = localFont({
  src: "./red-hat-display-latin.woff2",
  weight: "300 900",
  variable: "--font-display",
  display: "swap",
});

export const text = localFont({
  src: "./red-hat-text-latin.woff2",
  weight: "300 700",
  variable: "--font-text",
  display: "swap",
});
