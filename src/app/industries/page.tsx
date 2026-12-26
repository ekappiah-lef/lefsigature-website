import type { Metadata } from "next";
import { JsonLd } from "@/components/ui/JsonLd";
import { SectorExplorer } from "@/components/site/SectorExplorer";
import { ClientStrip, ClosingCta, PhotoHero, RecentWork } from "@/components/site/Sections";
import styles from "@/components/site/site.module.css";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/structured-data";

export const metadata: Metadata = buildMetadata({
  title: "Industries",
  description:
    "The sectors LEF Signature serves across Ghana: energy and power, telecommunications, ICT and data centres, construction, water and sanitation, and public and private sector clients.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { label: "Home", href: "/" },
          { label: "Industries", href: "/industries" },
        ])}
      />
      <PhotoHero
        title="Sector Expertise That Powers Growth."
        text="From energy and telecommunications to construction and ICT, we engineer solutions tailored to the demands of each sector we serve across Ghana."
        image="/images/projects/mps-fibre/mps-fibre-4.jpg"
        alt="LEF engineer in high-visibility gear watching container trucks at the port"
        position="50% 56%"
      />
      <section className={styles.inkHero}>
        <div className={`${styles.wrap} ${styles.head}`}>
          <h2>Industries We Serve</h2>
          <p>
            Deep, cross-disciplinary experience across the sectors that keep economies and
            communities running.
          </p>
        </div>
        <SectorExplorer />
      </section>
      <ClientStrip />
      <RecentWork />
      <ClosingCta
        title="Don't see your sector?"
        text="Our multidisciplinary teams adapt engineering and technology solutions to the specific demands of your industry."
      />
    </>
  );
}
