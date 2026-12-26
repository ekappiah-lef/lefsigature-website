import type { Industry } from "@/types";

const projects = "/images/projects";

/** Sectors served, each shown with a photo from our own work. */
export const industries: Industry[] = [
  {
    name: "Energy & Power",
    description:
      "Electrical infrastructure, power equipment, and customised solar and energy-storage solutions for reliable, sustainable power.",
    image: `${projects}/solar-installation/solar-installation-2.jpg`,
  },
  {
    name: "Telecommunications",
    description:
      "Telecommunication consultancy and the deployment of cutting-edge connectivity infrastructure.",
    image: `${projects}/mps-fibre/mps-fibre-4.jpg`,
  },
  {
    name: "ICT & Data Centres",
    description:
      "Intelligent ICT systems plus 24/7 data centre operation, monitoring, and managed services.",
    image: `${projects}/mtn-datacentre/mtn-datacentre-1.jpg`,
  },
  {
    name: "Construction & Infrastructure",
    description:
      "Buildings, roads, bridges, and civil works delivered with expert planning and lasting quality.",
    image: `${projects}/airport-residential/airport-residential-3.jpg`,
  },
  {
    name: "Water & Sanitation",
    description:
      "Water lines, sanitation, and utility services that support healthy, connected communities.",
    image: `${projects}/assewa-water/assewa-water-4.jpg`,
  },
  {
    name: "Public & Private Sector",
    description:
      "Tailored solutions for government institutions and private enterprises across Ghana.",
    image: "/images/site/team-genset.jpg",
  },
];
