import type { ServiceDivision } from "@/types";

export const serviceDivisions: ServiceDivision[] = [
  {
    id: "electrical-engineering",
    title: "Electrical Engineering",
    summary:
      "Experts in electrical system design, installation, and maintenance ensuring optimal infrastructure for businesses and facilities.",
    lead: "We design, install, and maintain reliable electrical and energy systems that ensure safe, efficient, and uninterrupted power for residential, commercial, and industrial facilities. Our expertise spans electrical infrastructure design, wiring, and maintenance, as well as customised solar power solutions, energy storage, and microgrid systems.",
    items: [
      { title: "Design & Consultancy" },
      { title: "Installation & Construction" },
      { title: "Maintenance & Testing" },
      { title: "Power & Renewable Energy" },
      { title: "Automation & Control Systems" },
      { title: "Specialized & Support Services" },
    ],
    image: "/images/home-about.jpg",
    imageAlt: "LEF engineer checking an automatic transfer switch panel",
    position: "50% 40%",
  },
  {
    id: "data-center",
    title: "Data Center & Managed Services",
    summary:
      "Comprehensive data center solutions, ensuring reliable and efficient operations for your business.",
    lead: "We deliver secure, scalable data center and cloud solutions that ensure reliable operations, optimised performance, and business continuity as your organisation grows. Through robust cloud infrastructure, expert server maintenance, virtualisation, and comprehensive backup and disaster recovery, we enable efficient data storage, maximum uptime, and the protection of critical business information.",
    items: [
      { title: "Infrastructure Management", description: "Redundant power, cooling, and racking solutions." },
      { title: "Network & Connectivity", description: "High-throughput, resilient enterprise connectivity." },
      { title: "Server & Virtualization", description: "Server maintenance and virtualisation at scale." },
      { title: "Data Security", description: "Access control, monitoring, and compliance." },
      { title: "Cloud Integration", description: "Hybrid and multi-cloud management frameworks." },
      { title: "Support & Service", description: "24/7 monitoring and proactive management." },
    ],
    image: "/images/projects/mtn-datacentre/mtn-datacentre-2.jpg",
    imageAlt: "Battery racks and cable trays inside the MTN Ghana data centre",
    position: "60% 50%",
  },
  {
    id: "software-development",
    title: "Software Development",
    summary:
      "Custom software solutions designed to meet your business's unique technology needs.",
    lead: "We deliver custom software that empowers businesses with efficient, scalable, and future-ready technology tailored to their needs. We build custom web and mobile applications, ERP systems, and document management solutions, leveraging advanced technologies such as AI and machine learning, and supporting our solutions with corporate training.",
    items: [
      { title: "Custom Software Solutions" },
      { title: "Web & Mobile App Development" },
      { title: "Software Consulting & Integration" },
      { title: "Cloud & DevOps Services" },
      { title: "UI/UX Design & QA" },
      { title: "Support & Maintenance" },
    ],
    image: "/images/lefpower.jpeg",
    imageAlt: "LefPower app home screen",
    isApp: true,
  },
  {
    id: "construction",
    title: "Building & Road Construction",
    summary:
      "High-quality construction that enhances infrastructure and community connectivity through expert planning, execution, and maintenance.",
    lead: "We deliver high-quality construction and civil engineering solutions that strengthen infrastructure, improve community connectivity, and support sustainable development. With expert planning, execution, and maintenance, we manage projects of all scales, from simple structures to complex infrastructure.",
    items: [
      { title: "Commercial & Residential", description: "Developments and complexes designed for modern living and working." },
      { title: "Highway & Urban Road Works", description: "Highway engineering and urban road construction built to last." },
      { title: "Maintenance Services", description: "Planned and responsive maintenance across built infrastructure." },
      { title: "Bridge Repairs", description: "Structural repair and rehabilitation of bridges and crossings." },
    ],
    image: "/images/projects/airport-residential/airport-residential-2.jpg",
    imageAlt: "Tower crane over a building under construction",
    position: "60% 60%",
  },
];
