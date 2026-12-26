import type { ProcessStep, Project, ProjectCategory, ProjectMedia } from "@/types";

/**
 * PROJECT MEDIA.
 * Photos and videos live in `public/images/projects/<folder>/`, named
 * `<folder>-<n>.jpg` and `<folder>-video-<n>.mp4`. To add more, drop files in
 * the folder and bump the counts below.
 */
const base = "/images/projects";

function media(folder: string, photos: number, videos = 0): ProjectMedia[] {
  const items: ProjectMedia[] = Array.from({ length: photos }, (_, i) => ({
    type: "image" as const,
    src: `${base}/${folder}/${folder}-${i + 1}.jpg`,
  }));
  for (let i = 1; i <= videos; i++) {
    items.push({
      type: "video",
      src: `${base}/${folder}/${folder}-video-${i}.mp4`,
      poster: items[0]?.src,
    });
  }
  return items;
}

const cover = (folder: string, n = 1) => `${base}/${folder}/${folder}-${n}.jpg`;

export const projectFilters: Array<{ label: string; value: ProjectCategory | "all" }> = [
  { label: "All", value: "all" },
  { label: "Data Centre", value: "Data Centre" },
  { label: "ICT", value: "ICT" },
  { label: "Electrical", value: "Electrical" },
  { label: "Solar", value: "Solar" },
];

/** LEF Signature projects. */
export const projects: Project[] = [
  {
    index: "01",
    category: "ICT",
    eyebrow: "ICT • Fibre • MPS Ghana",
    title: "Fibre Provision & Installation — MPS Ghana",
    description:
      "Provision and installation of fibre-optic infrastructure for MPS Ghana, delivering reliable high-capacity connectivity.",
    client: "MPS Ghana",
    image: cover("mps-fibre", 4),
    imageAlt: "LEF engineer on site beside container trucks",
    gallery: media("mps-fibre", 5, 1),
  },
  {
    index: "02",
    category: "Data Centre",
    eyebrow: "Data Centre • AirtelTigo",
    title: "AirtelTigo Data Centre — HVAC & Power Maintenance",
    description:
      "Mechanical/HVAC, air-conditioning, and power-systems maintenance for the AirtelTigo data centre, keeping critical infrastructure running reliably.",
    client: "AirtelTigo",
    image: cover("airteltigo-datacentre", 14),
    imageAlt: "Power cables terminated at a transformer",
    gallery: media("airteltigo-datacentre", 15, 1),
  },
  {
    index: "03",
    category: "Data Centre",
    eyebrow: "Data Centre • MTN Ghana",
    title: "MTN Ghana Data Centre — Passive Maintenance",
    description:
      "Passive infrastructure maintenance for the MTN Ghana data centre, ensuring environmental and structural systems perform to standard.",
    client: "MTN Ghana",
    image: cover("mtn-datacentre", 7),
    imageAlt: "Aisle inside the MTN Ghana data centre",
    gallery: media("mtn-datacentre", 9),
  },
  {
    index: "04",
    category: "Electrical",
    eyebrow: "Electrical • Accra",
    title: "Airport Residential — Electrical Works",
    description:
      "Complete electrical installation and works for a property at Airport Residential, Accra.",
    location: "Airport Residential, Accra",
    image: cover("airport-residential", 4),
    imageAlt: "Building under construction at Airport Residential",
    gallery: media("airport-residential", 4),
  },
  {
    index: "05",
    category: "Solar",
    eyebrow: "Solar • Water • Assewa",
    title: "Solar-Powered Water Pumping Station — Assewa",
    description:
      "A community solar-powered water pumping station at Assewa, providing a clean, sustainable water supply.",
    location: "Assewa",
    image: cover("assewa-water", 2),
    imageAlt: "LEF crew setting out steel at Assewa",
    gallery: media("assewa-water", 5),
  },
  {
    index: "06",
    category: "Solar",
    eyebrow: "Solar • Residential & Commercial",
    title: "Solar Installation — Residential & Commercial",
    description:
      "Design and installation of solar power systems for residential and commercial clients.",
    image: cover("solar-installation", 2),
    imageAlt: "Ground-mounted solar array",
    gallery: media("solar-installation", 6),
  },
];

/** How a job runs, in order. */
export const processSteps: ProcessStep[] = [
  { title: "Talk", description: "You tell us what you need and when you need it." },
  { title: "Plan", description: "We check what is feasible and what it will take." },
  { title: "Design", description: "Our engineers draw it up and agree it with you." },
  { title: "Build", description: "Our crew installs, wires, codes or constructs it." },
  { title: "Test", description: "We check it under load before handing it over." },
  { title: "Support", description: "We stay on call and keep it maintained." },
];
