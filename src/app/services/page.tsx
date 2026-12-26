import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import { JsonLd } from "@/components/ui/JsonLd";
import { ClosingCta, PhotoHero, Process } from "@/components/site/Sections";
import styles from "@/components/site/site.module.css";
import { serviceDivisions } from "@/data/services";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema, serviceSchema } from "@/lib/structured-data";

export const metadata: Metadata = buildMetadata({
  title: "Services",
  description:
    "LEF Signature's services: electrical engineering, data center & managed services, software development, and building & road construction across Ghana.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { label: "Home", href: "/" },
            { label: "Services", href: "/services" },
          ]),
          ...serviceDivisions.map((d) => serviceSchema(d.title, d.lead)),
        ]}
      />
      <PhotoHero
        title="Engineering & Technology Solutions."
        text="We offer a range of services to meet all types of needs, from critical electrical infrastructure and data centres to software and large-scale construction."
        image="/images/projects/mtn-datacentre/mtn-datacentre-5.jpg"
        alt="LEF technician on a ladder working above a standby generator"
        position="50% 35%"
      />
      <div className={styles.jump}>
        <nav aria-label="Services on this page" className={styles.wrap}>
          {serviceDivisions.map((service) => (
            <a key={service.id} href={`#${service.id}`}>
              {service.title} <ArrowDown size={20} aria-hidden />
            </a>
          ))}
        </nav>
      </div>

      {serviceDivisions.map((service) => (
        <article key={service.id} id={service.id} className={styles.division}>
          <div className={service.isApp ? styles.divisionApp : styles.divisionPhoto}>
            {service.isApp ? (
              <span className={styles.phone}>
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  width={590}
                  height={1180}
                  sizes="300px"
                />
              </span>
            ) : (
              <Image
                src={service.image}
                alt={service.imageAlt}
                fill
                sizes="(min-width: 900px) 50vw, 100vw"
                style={{ objectPosition: service.position }}
              />
            )}
          </div>
          <div className={styles.divisionText}>
            <h2>{service.title}</h2>
            <p>{service.lead}</p>
            <ul>
              {service.items.map((item) => (
                <li key={item.title}>
                  {item.title}
                  {item.description ? <small>{item.description}</small> : null}
                </li>
              ))}
            </ul>
            <Link href="/contact" className={styles.textLink}>
              Get a Quote <ArrowRight size={18} aria-hidden />
            </Link>
          </div>
        </article>
      ))}

      <Process />
      <ClosingCta
        title="Ready to Engineer Your Vision?"
        text="Contact our consultation team to discuss technical requirements, project timelines, and strategic implementation."
      />
    </>
  );
}
