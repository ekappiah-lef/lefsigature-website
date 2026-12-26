export interface NavLink {
  label: string;
  href: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface Advantage {
  title: string;
  description: string;
}

export interface ServiceDivision {
  /** Also the anchor on the Services page. */
  id: string;
  title: string;
  summary: string;
  lead: string;
  items: Array<{ title: string; description?: string }>;
  image: string;
  imageAlt: string;
  /** CSS object-position for the photo. */
  position?: string;
  /** Show the image as a phone screen instead of a photo. */
  isApp?: boolean;
}

export type ProjectCategory = "Data Centre" | "ICT" | "Electrical" | "Solar";

export type ProjectMedia =
  | { type: "image"; src: string }
  | { type: "video"; src: string; poster?: string };

export interface Project {
  index: string;
  category: ProjectCategory;
  eyebrow: string;
  title: string;
  description?: string;
  /** Thumbnail shown in the grid. */
  image: string;
  imageAlt: string;
  /** Photos and videos shown when the project is expanded (first is the lead item). */
  gallery: ProjectMedia[];
  client?: string;
  location?: string;
  year?: string;
}

export interface ProcessStep {
  title: string;
  description: string;
}

export interface Industry {
  name: string;
  description: string;
  image: string;
}

export interface OfficeContact {
  address: string[];
  phone: string;
  email: string;
  hours: string;
  geo: { latitude: number; longitude: number };
  mapAlt: string;
}
