/** Venue / client segment for filtering the showcase. */
export type ProjectCategory =
  | "software"
  | "restaurant"
  | "theatre"
  | "corporate"
  | "healthcare"
  | "industrial"
  | "retail";

export interface Project {
  id: string;
  title: string;
  /** City name, e.g. Hyderabad (used for Hyderabad vs pan-India filters). */
  city: string;
  /** Area or neighbourhood, e.g. HITEC City — shown with location line. */
  area?: string;
  /** Legacy single-line location; if set without area, still shown in UI. */
  location: string;
  category: ProjectCategory;
  slug: string;
  image: string;
  excerpt?: string;
}

export interface ProductCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  items?: string[];
}

export interface NavLink {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
}

export interface SiteConfig {
  name: string;
  tagline: string;
  contactName?: string;
  phone: string;
  email: string;
  address: string;
  enquiryPhone?: string;
}
