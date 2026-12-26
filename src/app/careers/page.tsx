import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/ui/JsonLd";
import { PhotoHero } from "@/components/site/Sections";
import styles from "@/components/site/site.module.css";
import { advantages } from "@/data/home";
import { siteConfig } from "@/data/site";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/structured-data";

export const metadata: Metadata = buildMetadata({
  title: "Careers",
  description:
    "Build your career at LEF Signature. Join a multidisciplinary team of engineers and technologists delivering critical infrastructure and enterprise software.",
  path: "/careers",
});

const mail = (subject: string) =>
  `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}`;

export default function CareersPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { label: "Home", href: "/" },
          { label: "Careers", href: "/careers" },
        ])}
      />
      <PhotoHero
        title="Engineer Your Career With Us."
        text="Join a multidisciplinary team solving complex challenges across electrical engineering, ICT, software, and infrastructure."
        image="/images/about-team.jpg"
        alt="Four LEF Signature engineers beside branded company vehicles"
        position="50% 30%"
      />

      <section className={styles.section}>
        <div className={`${styles.wrap} ${styles.values}`}>
          <div>
            <h2>A place for people who build things that matter.</h2>
            <p>
              Our people are certified professionals who take pride in a systematic approach to
              complex problems. We invest in technical excellence, long-term partnerships, and work
              that powers industries and connects communities.
            </p>
          </div>
          <dl>
            {advantages.map((item) => (
              <div key={item.title}>
                <dt>{item.title}</dt>
                <dd>{item.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className={styles.doors}>
        <div>
          <h2>Work With Us</h2>
          <p>
            We&apos;re always interested in meeting talented engineers and technologists, and in
            partnering with reliable subcontractors on our projects.
          </p>
          <div className={styles.actions}>
            <a
              href={mail("Career Opportunities at LEF Signature")}
              className={`${styles.btn} ${styles.btnWhite}`}
            >
              Submit Your CV
            </a>
            <a href={mail("Become a Subcontractor")} className={`${styles.btn} ${styles.btnGhost}`}>
              Become a Subcontractor
            </a>
          </div>
        </div>
        <div>
          <h2>Questions about working with us?</h2>
          <p>Reach out to our team to learn more about life and opportunities at LEF Signature.</p>
          <Link href="/contact" className={`${styles.btn} ${styles.btnInk}`}>
            Contact Us
          </Link>
        </div>
      </section>
    </>
  );
}
