import Link from "next/link";
import { mainNav } from "@/data/navigation";
import { serviceDivisions } from "@/data/services";
import { siteConfig } from "@/data/site";
import { phoneHref } from "@/lib/phone";
import styles from "./site.module.css";

const socials = [
  { label: "LinkedIn", href: siteConfig.socialLinks.linkedin },
  { label: "Instagram", href: siteConfig.socialLinks.instagram },
  { label: "Facebook", href: siteConfig.socialLinks.facebook },
];

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`${styles.wrap} ${styles.footerRow}`}>
        <address>
          <a href={phoneHref} className={styles.footerPhone}>
            {siteConfig.phone}
          </a>
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          <span>
            {siteConfig.address.street}, {siteConfig.address.city}
          </span>
        </address>
        <nav aria-label="Services">
          {serviceDivisions.map((service) => (
            <Link key={service.id} href={`/services#${service.id}`}>
              {service.title}
            </Link>
          ))}
        </nav>
        <nav aria-label="Company">
          {mainNav.slice(1).map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
          <Link href="/contact">Contact</Link>
        </nav>
        <nav aria-label="Social">
          {socials.map((social) => (
            <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer">
              {social.label}
            </a>
          ))}
        </nav>
      </div>
      <p className={`${styles.wrap} ${styles.footerNote}`}>
        © {new Date().getFullYear()} {siteConfig.legalName}. All rights reserved.
      </p>
    </footer>
  );
}
