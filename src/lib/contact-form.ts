import { siteConfig } from "@/data/site";

export interface InquiryPayload {
  fullName: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

/**
 * Builds an email to LEF with the visitor's details filled in. The site has no
 * mail provider yet, so the visitor's own email app does the sending. To send
 * straight from the site, POST the payload to a Route Handler instead and keep
 * the provider's API key on the server.
 */
export function buildInquiryEmail(payload: InquiryPayload): string {
  const subject = `Quote request${payload.service ? `: ${payload.service}` : ""}`;
  const details = [
    ["Name", payload.fullName],
    ["Company", payload.company],
    ["Email", payload.email],
    ["Phone", payload.phone],
    ["Service", payload.service],
  ]
    .filter(([, value]) => value.trim())
    .map(([label, value]) => `${label}: ${value}`);
  const body = [...details, "", payload.message].join("\r\n");
  return `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
