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
        title="From the port to the pumping station."
        text="Six sectors, one engineering team. Each photo here is from our own work."
        image="/images/projects/mps-fibre/mps-fibre-4.jpg"
        alt="LEF engineer in high-visibility gear watching container trucks at the port"
        position="50% 56%"
      />
      <section className={styles.inkHero}>
        <SectorExplorer />
      </section>
      <ClientStrip />
      <RecentWork />
      <ClosingCta title="Working in another sector? Talk to us anyway." />
    </>
  );
}
