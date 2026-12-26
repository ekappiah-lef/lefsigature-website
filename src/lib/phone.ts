import { siteConfig } from "@/data/site";

export const phoneHref = `tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`;
