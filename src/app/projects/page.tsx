import type { Metadata } from "next";
import { JsonLd } from "@/components/ui/JsonLd";
import { ProjectGrid } from "@/components/site/ProjectGrid";
import { ClosingCta, PhotoHero, Process } from "@/components/site/Sections";
import styles from "@/components/site/site.module.css";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/structured-data";

export const metadata: Metadata = buildMetadata({
  title: "Projects",
  description:
    "Projects delivered by LEF Signature across Ghana: fibre provision for MPS Ghana, data centre maintenance for AirtelTigo and MTN, electrical works, and solar power installations.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { label: "Home", href: "/" },
          { label: "Projects", href: "/projects" },
        ])}
      />
      <PhotoHero
        title="Work we can show you."
        text="Fibre at the port, power for data centres, water from the sun. Open any project to see photos and video from the site."
        image="/images/projects/airport-residential/airport-residential-4.jpg"
        alt="Tower crane over the Airport Residential building site"
        position="50% 40%"
      />
      <section className={styles.section}>
        <div className={styles.wrap}>
          <ProjectGrid filters />
        </div>
      </section>
      <Process />
      <ClosingCta title="Put your project on this page." />
    </>
  );
}
