export interface Project {
  id: string;
  title: string;
  location: string;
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
