import type { ProductCategory } from "@/types";

const U = "https://images.unsplash.com";
const W = "w=3840&q=85";

// 4K imagery: signage, neon, channel letters, store signs, brand names, backlit, wayfinding
export const productCategories: ProductCategory[] = [
  {
    id: "channel-letter",
    name: "Channel Letter",
    slug: "channel-letter",
    description: "Front lit, reverse halo lit, and open face channel letters for maximum visibility.",
    image: `${U}/photo-1557804506-669aae65de59?${W}`,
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
    image: `${U}/photo-1441986300917-64674bd600d8?${W}`,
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
    image: `${U}/photo-1558618666-fcd25c85cd64?${W}`,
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
    image: `${U}/photo-1477959858617-67f85cf4f1df?${W}`,
    items: [
      "Surface Decals & Lettering",
      "Posters",
      "Window Decals & Lettering",
    ],
  },
];
