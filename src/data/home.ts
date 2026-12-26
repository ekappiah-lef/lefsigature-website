import type { Advantage, Stat } from "@/types";

/** Company numbers, sourced from lefsignature.com. */
export const stats: Stat[] = [
  { value: "282", label: "projects completed" },
  { value: "48", label: "sites in progress right now" },
  { value: "35", label: "business partners" },
];

export const advantages: Advantage[] = [
  {
    title: "It has to keep working",
    description: "We build and maintain for places where a power cut or a hot server room is not an option.",
  },
  {
    title: "Certified people do the work",
    description: "Our electrical, ICT and civil engineers are qualified professionals with years on site.",
  },
  {
    title: "Old trades, new tools",
    description: "We use software, monitoring and solar to make traditional engineering run better.",
  },
  {
    title: "We plan to see you again",
    description: "We treat every client as a long-term partner, not a one-off job.",
  },
];
