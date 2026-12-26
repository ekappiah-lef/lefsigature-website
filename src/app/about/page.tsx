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

const servicesInBrief = [
  "Telecommunication Consultancy",
  "Electrical Engineering Works",
  "Data Centre Operation Management",
  "ICT Infrastructure & Solutions",
  "Road & Building Construction",
  "Facility Management & Monitoring",
];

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
        title="Why Choose Us?"
        text="A dynamic, multidisciplinary engineering and consultancy firm headquartered in Accra, Ghana, turning ideas into reality with precision, passion, and professionalism."
        image="/images/site/team-genset.jpg"
        alt="The LEF Signature team at work around a generator"
        position="50% 60%"
      />

      <section className={styles.section}>
        <div className={`${styles.wrap} ${styles.story}`}>
          <div>
            <h2>Your vision is our blueprint.</h2>
            <p>
              We are a dynamic, multidisciplinary engineering and consultancy firm headquartered in
              Accra, Ghana, specialising in data centre management, electrical &amp; civil
              engineering, construction, sanitation, industrial works, ICT consultancy, water and
              electricity services, and logistics.
            </p>
            <p>
              Driven by a commitment to excellence and innovation, LEF Signature Ltd delivers
              high-quality, customised solutions for clients across both public and private sectors.
              Our team of seasoned professionals combines technical expertise with practical
              experience to ensure every project is completed efficiently, safely, and to the highest
              standards.
            </p>
            <p>
              With over 20 years of experience in technology and engineering, we offer end-to-end
              services from concept to deployment and maintenance, positioning ourselves as a trusted
              partner in Ghana&apos;s infrastructure and technology development sectors.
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

      <section className={`${styles.section} ${styles.sectorLine} ${styles.brief}`}>
        <div className={styles.wrap}>
          <div>
            <h2>Services in Brief</h2>
            <p>A snapshot of the disciplines we bring together under one roof.</p>
          </div>
          <ul>
            {servicesInBrief.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${styles.section} ${styles.mission}`}>
        <div className={styles.wrap}>
          <h2>Building a Sustainable Future</h2>
          <p>
            We are on a mission to transform how businesses and communities interact with technology.
            By combining our expertise in ICT services and engineering with a commitment to
            environmental responsibility, we create pathways for our clients to thrive amidst rapid
            change, providing tailored solutions that promote sustainable infrastructure and digital
            evolution.
          </p>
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
          <div>
            <h2>The LEF Advantage</h2>
            <p>Our multidisciplinary synergy allows us to tackle challenges that others cannot.</p>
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

      <Voices />
      <Certificates />
      <ClosingCta
        title="Let's build the future together."
        text="Partner with LEF Signature for your next engineering, technology, or construction project."
      />
    </>
  );
}
