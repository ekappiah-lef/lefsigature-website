import type { Metadata } from "next";
import Image from "next/image";
import { JsonLd } from "@/components/ui/JsonLd";
import { Voices } from "@/components/site/Voices";
import { Certificates, ClosingCta, PhotoHero } from "@/components/site/Sections";
import styles from "@/components/site/site.module.css";
import { advantages, stats } from "@/data/home";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/structured-data";

export const metadata: Metadata = buildMetadata({
  title: "About Us",
  description:
    "LEF Signature Limited is a multidisciplinary engineering and consultancy firm headquartered in Accra, Ghana, with over 20 years of experience across engineering, ICT, and construction.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { label: "Home", href: "/" },
          { label: "About", href: "/about" },
        ])}
      />
      <PhotoHero
        title="Your vision is our blueprint."
        text="An engineering and technology company in Accra, with more than 20 years of experience between the site and the server room."
        image="/images/site/team-genset.jpg"
        alt="The LEF Signature team at work around a generator"
        position="50% 60%"
      />

      <section className={styles.section}>
        <div className={`${styles.wrap} ${styles.story}`}>
          <div>
            <h2>One company, where most jobs need four.</h2>
            <p>
              Most projects meet the same problem. A building needs power, the power needs
              backup, the network needs cooling, and the software needs all three. Hire them
              separately and you spend your time passing messages between contractors.
            </p>
            <p>
              We keep those trades in one company: electrical and civil engineering, data
              centres, ICT and software, water, facility management and logistics. We take a job
              from the first idea through to maintenance, for public institutions and private
              companies.
            </p>
          </div>
          <div className={styles.storyPhotos}>
            <span>
              <Image
                src="/images/home-about.jpg"
                alt="LEF engineer reading a job sheet at a control panel"
                fill
                sizes="(min-width: 900px) 30vw, 60vw"
                style={{ objectPosition: "52% 50%" }}
              />
            </span>
            <span>
              <Image
                src="/images/projects/mtn-datacentre/mtn-datacentre-4.jpg"
                alt="LEF technician checking battery cells"
                fill
                sizes="(min-width: 900px) 24vw, 40vw"
              />
            </span>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.mission}`}>
        <div className={styles.wrap}>
          <h2>
            We want technology to serve businesses and communities without costing them their
            environment.
          </h2>
          <dl className={styles.numbers}>
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className={styles.section}>
        <div className={`${styles.wrap} ${styles.values}`}>
          <h2>What to expect from us</h2>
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

      <Voices />
      <Certificates />
      <ClosingCta title="Come and see how we work." />
    </>
  );
}
