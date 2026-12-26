import type { Metadata } from "next";
import { JsonLd } from "@/components/ui/JsonLd";
import { QuoteForm } from "@/components/site/QuoteForm";
import { Faq } from "@/components/site/Sections";
import styles from "@/components/site/site.module.css";
import { office } from "@/data/contact";
import { buildMetadata } from "@/lib/metadata";
import { phoneHref } from "@/lib/phone";
import { breadcrumbSchema } from "@/lib/structured-data";

export const metadata: Metadata = buildMetadata({
  title: "Contact Us",
  description:
    "Get in touch with LEF Signature in Accra, Ghana. Request a quote, reach our engineering team, or become a subcontractor.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { label: "Home", href: "/" },
          { label: "Contact", href: "/contact" },
        ])}
      />
      <section className={styles.inkHero}>
        <div className={`${styles.wrap} ${styles.contact}`}>
          <div>
            <h1>What do you need done?</h1>
            <p>Fill in the form, or call. Someone is on the line 24 hours a day, every day.</p>
            <a href={phoneHref} className={styles.contactPhone}>
              {office.phone}
            </a>
            <a href={`mailto:${office.email}`} className={styles.textLink}>
              {office.email}
            </a>
          </div>
          <QuoteForm />
        </div>
      </section>

      <section className={styles.map}>
        <iframe
          title={office.mapAlt}
          src={`https://maps.google.com/maps?q=${office.geo.latitude},${office.geo.longitude}&z=15&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
        <div>
          <h2>Visit us</h2>
          <address>
            {office.address.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </address>
          <a
            href={`https://www.google.com/maps/dir/?api=1&destination=${office.geo.latitude},${office.geo.longitude}`}
            target="_blank"
            rel="noopener noreferrer"
            className={`${styles.btn} ${styles.btnWhite}`}
          >
            Get directions
          </a>
        </div>
      </section>
      <Faq />
    </>
  );
}
