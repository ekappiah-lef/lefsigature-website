import type { Advantage, Stat } from "@/types";

/** "Our Numbers", sourced from lefsignature.com. */
export const stats: Stat[] = [
  { value: "282", label: "Projects Completed" },
  { value: "48", label: "In-Progress Sites" },
  { value: "35", label: "Business Partners" },
];

/** "The LEF Advantage". */
export const advantages: Advantage[] = [
  {
    title: "Reliability",
    description:
      "Engineered systems built for dependable, uninterrupted performance and industrial-grade resilience.",
  },
  {
    title: "Technical Expertise",
    description:
      "Certified professionals with deep experience across electrical, ICT, and civil engineering.",
  },
  {
    title: "Innovation",
    description:
      "Applying cutting-edge technology to traditional engineering for smarter, future-ready solutions.",
  },
  {
    title: "Partnership",
    description:
      "We treat every client as a valuable long-term partner, not just another project.",
  },
];
