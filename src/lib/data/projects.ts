import type { Project } from "@/types";

/**
 * Signage-only portfolio images live in `/public/signage/` (signage-01.png … signage-12.png).
 * Replace files in that folder to update visuals; keep filenames or update paths here.
 */
const img = (n: number) => `/signage/signage-${String(n).padStart(2, "0")}.png`;

export const projects: Project[] = [
  {
    id: "sg-01",
    title: "Script channel letters with halo",
    city: "Hyderabad",
    area: "Banjara Hills",
    location: "Banjara Hills, Hyderabad",
    category: "restaurant",
    slug: "script-channel-banjara-hills",
    image: img(1),
    excerpt:
      "Face-lit script with blue returns and warm halo — bakery & café–style F&B identity, workshop-finished before install.",
  },
  {
    id: "sg-02",
    title: "Neon blade sign — street façade",
    city: "Hyderabad",
    area: "Film Nagar",
    location: "Film Nagar, Hyderabad",
    category: "theatre",
    slug: "neon-blade-film-nagar",
    image: img(2),
    excerpt:
      "High-contrast box sign with magenta fill and warm letter glow — strong night legibility for theatres, dining, and entertainment façades.",
  },
  {
    id: "sg-03",
    title: "Interior neon — multi-line café",
    city: "Hyderabad",
    area: "Jubilee Hills",
    location: "Jubilee Hills, Hyderabad",
    category: "restaurant",
    slug: "interior-neon-jubilee",
    image: img(3),
    excerpt:
      "Colour-mixed neon on a dark backplate with patterned, softly lit wall — premium indoor F&B branding.",
  },
  {
    id: "sg-04",
    title: "RGB neon wordmark — outdoor demo",
    city: "Hyderabad",
    area: "Gachibowli",
    location: "Gachibowli, Hyderabad",
    category: "restaurant",
    slug: "rgb-neon-wordmark-gachibowli",
    image: img(4),
    excerpt:
      "Rainbow letter treatment with crisp white border — bold night legibility for cafés and lifestyle brands.",
  },
  {
    id: "sg-05",
    title: "Channel stack — QSR night façade",
    city: "Hyderabad",
    area: "Kukatpally",
    location: "Kukatpally, Hyderabad",
    category: "restaurant",
    slug: "channel-stack-kukatpally",
    image: img(5),
    excerpt:
      "Large golden arch accent with cool-white channel logotype — high-traffic quick-service visibility.",
  },
  {
    id: "sg-06",
    title: "Gold reverse-lit lobby letters",
    city: "Hyderabad",
    area: "HITEC City",
    location: "HITEC City, Hyderabad",
    category: "corporate",
    slug: "gold-reverse-hitec-city",
    image: img(6),
    excerpt:
      "Brushed-metal faces with amber halo on a patterned panel — executive lobby and reception installs.",
  },
  {
    id: "sg-07",
    title: "Tech campus channel + logo feature",
    city: "Hyderabad",
    area: "Madhapur",
    location: "Madhapur, Hyderabad",
    category: "software",
    slug: "tech-channel-madhapur",
    image: img(7),
    excerpt:
      "Silver returns, bright faces, and brand mark accent — IT corridor and campus entrance applications.",
  },
  {
    id: "sg-08",
    title: "Multi-colour channel letters",
    city: "Hyderabad",
    area: "Manikonda",
    location: "Manikonda, Hyderabad",
    category: "retail",
    slug: "multicolour-channel-manikonda",
    image: img(8),
    excerpt:
      "Per-letter colour with white halo backlight — showroom walls and experience-centre feature walls.",
  },
  {
    id: "sg-09",
    title: "Reverse channel — electric blue halo",
    city: "Hyderabad",
    area: "Financial District",
    location: "Financial District, Hyderabad",
    category: "software",
    slug: "reverse-halo-financial-district",
    image: img(9),
    excerpt:
      "Matte black faces on stand-offs with even LED spill — boardrooms, lobbies, and office reception branding.",
  },
  {
    id: "sg-10",
    title: "Green face-lit 3D letters",
    city: "Hyderabad",
    area: "Nanakramguda",
    location: "Nanakramguda, Hyderabad",
    category: "software",
    slug: "green-channel-nanakramguda",
    image: img(10),
    excerpt:
      "Bold green faces with crisp side glow on a dark panel — campus gates and innovation hub entrances.",
  },
  {
    id: "sg-11",
    title: "Rooftop LED identity — dusk skyline",
    city: "Hyderabad",
    area: "Orbit Mall precinct",
    location: "Gachibowli, Hyderabad",
    category: "software",
    slug: "rooftop-led-gachibowli",
    image: img(11),
    excerpt:
      "Large-format rooftop letters on engineered supports — long-range visibility for tech and commercial builds.",
  },
  {
    id: "sg-12",
    title: "Monument sign — dual-panel campus",
    city: "Hyderabad",
    area: "Shamshabad / IT corridor",
    location: "Hyderabad (campus approach)",
    category: "corporate",
    slug: "monument-campus-hyderabad",
    image: img(12),
    excerpt:
      "Landscape monument with split finish panels — arrival experience for headquarters and large facilities.",
  },
];
