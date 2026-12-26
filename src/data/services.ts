import type { ServiceDivision } from "@/types";

export const serviceDivisions: ServiceDivision[] = [
  {
    id: "electrical-engineering",
    title: "Electrical engineering",
    summary:
      "Design, installation and maintenance for homes, offices and industry, including solar and battery storage.",
    lead: "We design, install and maintain electrical systems for homes, offices and industry. That covers wiring and distribution, standby generators, and solar with battery storage and microgrids.",
    items: [
      "Design and consultancy",
      "Installation and construction",
      "Maintenance and testing",
      "Solar and battery storage",
      "Automation and control systems",
      "Specialised support",
    ],
    image: "/images/home-about.jpg",
    imageAlt: "LEF engineer checking an automatic transfer switch panel",
    position: "50% 40%",
  },
  {
    id: "data-center",
    title: "Data centres",
    summary:
      "Cooling, backup power, racks and cabling, looked after by engineers who already work in live facilities.",
    lead: "We keep data centres cool, powered and connected. Our engineers maintain live facilities for telecom operators, and we handle servers, cloud, backup and recovery as well.",
    items: [
      "Power, cooling and racks",
      "Network and connectivity",
      "Servers and virtualisation",
      "Security and access control",
      "Cloud integration",
      "24/7 monitoring and support",
    ],
    image: "/images/projects/mtn-datacentre/mtn-datacentre-2.jpg",
    imageAlt: "Battery racks and cable trays inside the MTN Ghana data centre",
    position: "60% 50%",
  },
  {
    id: "software-development",
    title: "Software",
    summary:
      "Web and mobile apps, ERP and document systems. We built LefPower, our own service app.",
    lead: "We build web and mobile apps, ERP systems and document management, then train your people to use them. LefPower, the app our own customers use to request service, is our work.",
    items: [
      "Custom business software",
      "Web and mobile apps",
      "Consulting and integration",
      "Cloud and DevOps",
      "Interface design and testing",
      "Support and training",
    ],
    image: "/images/lefpower.jpeg",
    imageAlt: "LefPower app home screen",
    isApp: true,
  },
  {
    id: "construction",
    title: "Buildings and roads",
    summary:
      "Commercial and residential construction, road works and repairs, from planning to handover.",
    lead: "We put up buildings, lay roads and repair bridges, from first plans to handover. Because our electricians and network engineers are in-house, services go in as the walls go up.",
    items: [
      "Commercial buildings",
      "Residential buildings",
      "Highways and urban roads",
      "Bridge repairs",
      "Planned maintenance",
      "Urgent repairs",
    ],
    image: "/images/projects/airport-residential/airport-residential-2.jpg",
    imageAlt: "Tower crane over a building under construction",
    position: "60% 60%",
  },
];
