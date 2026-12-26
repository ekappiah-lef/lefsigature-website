import type { Config } from "tailwindcss";

/** Only the project pop-up uses Tailwind colours; the rest is in site.module.css. */
const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        primary: "#06182f",
        secondary: "#1f62b8",
        surface: { lowest: "#ffffff", high: "#eaf1f8" },
        content: { variant: "#46566b" },
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
