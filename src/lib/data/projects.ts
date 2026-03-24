import type { Project } from "@/types";

const U = "https://images.unsplash.com";
const W = "w=3840&q=85";

// 4K imagery: signage, neon signs, store fronts, brand names, channel letters
export const projects: Project[] = [
  {
    id: "1",
    title: "Shilp Corporate Signs",
    location: "Ahmedabad",
    slug: "shilp-corporate-signs",
    image: `${U}/photo-1560472354-b33ff0c44a43?${W}`,
    excerpt: "Complete corporate identity signage for Shilp.",
  },
  {
    id: "2",
    title: "Care and Cure",
    location: "Ahmedabad",
    slug: "care-and-cure",
    image: `${U}/photo-1579684385127-1ef15d508118?${W}`,
    excerpt: "Healthcare facility signage and wayfinding.",
  },
  {
    id: "3",
    title: "The Hillock",
    location: "Ahmedabad",
    slug: "hotel-hillock",
    image: `${U}/photo-1566073771259-6a8506099945?${W}`,
    excerpt: "Hotel and hospitality signage solutions.",
  },
  {
    id: "4",
    title: "Corona Remedies Private Limited",
    location: "Ahmedabad",
    slug: "corona-remedies",
    image: `${U}/photo-1581091226823-a0a7b2aa8a4e?${W}`,
    excerpt: "Pharmaceutical plant signage.",
  },
  {
    id: "5",
    title: "Tomato's Diner",
    location: "Nadiad",
    slug: "tomatoes-diner",
    image: `${U}/photo-1554118811-1e0d58224f24?${W}`,
    excerpt: "Restaurant branding and signage.",
  },
  {
    id: "6",
    title: "Ratnaakar Verte",
    location: "South Bopal, Ahmedabad",
    slug: "ratnaakar-verte",
    image: `${U}/photo-1545324418-cc1a3fa10c00?${W}`,
    excerpt: "Residential project signage.",
  },
  {
    id: "7",
    title: "Temptt Restro & Cafe",
    location: "Chandkheda, Ahmedabad",
    slug: "temptt-restro-cafe",
    image: `${U}/photo-1514525253161-7a46d19cd819?${W}`,
    excerpt: "Cafe and resto signage.",
  },
  {
    id: "8",
    title: "Nivea Facility",
    location: "Sanand",
    slug: "nivea-sanand",
    image: `${U}/photo-1504307651254-35680f356dfd?${W}`,
    excerpt: "Industrial facility signage.",
  },
  {
    id: "9",
    title: "General Electric – Plant",
    location: "Sanand",
    slug: "ge-plant-sanand",
    image: `${U}/photo-1586528116311-ad8dd3c8310d?${W}`,
    excerpt: "Manufacturing plant signage.",
  },
];
