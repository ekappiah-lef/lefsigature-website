import type { Metadata } from "next";
import { JsonLd } from "@/components/ui/JsonLd";
import { PhotoHero } from "@/components/site/Sections";
import styles from "@/components/site/site.module.css";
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

const reasons = [
  {
    title: "Variety",
    description: "Generators one week, server racks or a solar field the next.",
  },
  {
    title: "People to learn from",
    description: "Electrical, civil, network and software engineers in the same company.",
  },
  {
    title: "Work you can point at",
    description: "Buildings, networks and water stations that people use every day.",
  },
];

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
        title="Bring your boots or your laptop."
        text="We need people who can wire a panel, rack a server, write software or run a site."
        image="/images/about-team.jpg"
        alt="Four LEF Signature engineers beside branded company vehicles"
        position="50% 30%"
      />

      <section className={styles.section}>
        <div className={`${styles.wrap} ${styles.values}`}>
          <h2>Why work here</h2>
          <dl>
            {reasons.map((reason) => (
              <div key={reason.title}>
                <dt>{reason.title}</dt>
                <dd>{reason.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className={styles.doors}>
        <div>
          <h2>Join the team</h2>
          <p>
            Email your CV and a few lines about the work you do best. Certificates and photos of
            past jobs help.
          </p>
          <a href={mail("Job application")} className={`${styles.btn} ${styles.btnWhite}`}>
            Send your CV
          </a>
        </div>
        <div>
          <h2>Subcontract with us</h2>
          <p>
            Tell us your trade, where you work and how many people you have. A company profile is
            enough to start.
          </p>
          <a href={mail("Subcontractor profile")} className={`${styles.btn} ${styles.btnInk}`}>
            Send your profile
          </a>
        </div>
      </section>
    </>
  );
}
