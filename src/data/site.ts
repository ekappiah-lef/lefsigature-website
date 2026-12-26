/**
 * Centralized company information sourced from lefsignature.com.
 * Update values here and they propagate across metadata, structured data,
 * the footer, and contact details.
 */
export const siteConfig = {
  name: "LEF Signature",
  legalName: "LEF Signature Ltd",
  url:
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
    "https://lefsignature.com",
  tagline: "Driving Progress Through Technology & Engineering Excellence",
  description:
    "LEF Signature Limited is a multidisciplinary engineering and technology company in Accra, Ghana, specialising in data centre management, electrical & civil engineering, construction, ICT consultancy, software development, and logistics.",
  logo: "/images/leflogo.png",
  email: "info@lefsignature.com",
  phone: "(+233) 256-111-811",
  address: {
    street: "North Celebrity Estate – Lashibi",
    city: "Accra",
    country: "Ghana",
  },
  geo: {
    latitude: 5.6441103,
    longitude: -0.042530,
  },
  officeHours: "Monday – Sunday: 24Hours / 7Days",
  socialLinks: {
    facebook: "https://www.facebook.com/lefsignatureltd",
    instagram: "https://www.instagram.com/lefsignatureltd",
    linkedin: "https://www.linkedin.com/lefsignatureltd",
  },
  // Add another object here and another plate appears on the site. Put a scan
  // or PDF in `public/` and set `file` to its path to show a "View" link.
  certifications: [
    {
      body: "ISO",
      number: "9001",
      label: "Quality management",
      meaning: "How we plan, check and improve our work.",
      file: "",
    },
    {
      body: "ISO",
      number: "14001",
      label: "Environmental management",
      meaning: "How we handle waste, fuel and the land around a site.",
      file: "",
    },
    {
      body: "ISO",
      number: "45001",
      label: "Health and safety",
      meaning: "How we keep our crews and your people safe.",
      file: "",
    },
    { body: "", number: "GECA", label: "Certified", meaning: "", file: "" },
  ],
  // Shown when a link to the site is shared (1200 x 630).
  ogImage: "/images/site/share.jpg",
} as const;

export type SiteConfig = typeof siteConfig;
