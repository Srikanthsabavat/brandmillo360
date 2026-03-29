import type { ProductCategory } from "@/types";

const U = "https://images.unsplash.com";
const W = "w=3840&q=85";

/**
 * Signage-only imagery: local boards in `/public/signage/` plus Unsplash shots that show
 * letters, neon, lightboxes, or wayfinding — no generic retail/skyline stock.
 */
export const productCategories: ProductCategory[] = [
  {
    id: "channel-letter",
    name: "Channel Letter",
    slug: "channel-letter",
    description: "Front lit, reverse halo lit, and open face channel letters for maximum visibility.",
    image: "/signage/signage-01.png",
    items: [
      "Standard Front/Face Lit",
      "Trim Cap & Aluminium Profile",
      "Reverse/Halo Lit & Slim Letters",
      "Open Face LED Neon & Button LED",
      "Custom Channel Letters",
    ],
  },
  {
    id: "non-illuminated",
    name: "Non-Illuminated Letter Sign",
    slug: "non-illuminated",
    description: "Acrylic, metal, foam, ACP and wood letters for indoor and outdoor branding.",
    image: `${U}/photo-1560472354-b33ff0c44a43?${W}`,
    items: [
      "Acrylic Letters",
      "Metal Letters",
      "Foam Sheet Letters",
      "ACP Letters",
      "Wood Letters",
    ],
  },
  {
    id: "backlit",
    name: "Back-Lit",
    slug: "backlit",
    description: "Digital print, translucent vinyl, ACP cut-out and lightbox signs.",
    image: "/signage/signage-02.png",
    items: [
      "Digital Print & Translucent Vinyl Back-Lit",
      "Aluminium Composite Cut-out Back-Lit",
      "Lightbox Signs",
      "Metal Cut-out Back-Lit",
    ],
  },
  {
    id: "directional",
    name: "Information / Directional Signs",
    slug: "directional",
    description: "Wayfinding, safety and emergency signage for buildings and facilities.",
    image: `${U}/photo-1497366216548-37526070297c?${W}`,
    items: [
      "Information / Door / Wayfinding Signs",
      "Fire Safety & Emergency Exit Signs",
      "Retro Reflective Signs",
    ],
  },
  {
    id: "graphics",
    name: "Graphics",
    slug: "graphics",
    description: "Surface decals, posters, window lettering and vehicle graphics.",
    image: "/signage/signage-03.png",
    items: [
      "Surface Decals & Lettering",
      "Posters",
      "Window Decals & Lettering",
    ],
  },
];

/** Intro copy shared by /products and the home “What we make” section */
export const productsIntro = {
  eyebrow: "What we make",
  title: "Products",
  description:
    "From illuminated channel letters and lightboxes to directional and safety signs — we design and fabricate signage for every application.",
} as const;
