import type { Industry } from "@/types";

const projects = "/images/projects";

/** Sectors served, each shown with a photo from our own work. */
export const industries: Industry[] = [
  {
    name: "Energy and power",
    description: "Electrical infrastructure, generators, solar and energy storage.",
    image: `${projects}/solar-installation/solar-installation-2.jpg`,
  },
  {
    name: "Telecommunications",
    description: "Fibre, connectivity and telecom consultancy.",
    image: `${projects}/mps-fibre/mps-fibre-4.jpg`,
  },
  {
    name: "ICT and data centres",
    description: "Data centre operation, monitoring and managed services, day and night.",
    image: `${projects}/mtn-datacentre/mtn-datacentre-1.jpg`,
  },
  {
    name: "Construction",
    description: "Buildings, roads, bridges and civil works.",
    image: `${projects}/airport-residential/airport-residential-3.jpg`,
  },
  {
    name: "Water and sanitation",
    description: "Water lines, solar pumping stations and sanitation works.",
    image: `${projects}/assewa-water/assewa-water-4.jpg`,
  },
  {
    name: "Public and private sector",
    description: "Work for government institutions and private companies across Ghana.",
    image: "/images/site/team-genset.jpg",
  },
];
