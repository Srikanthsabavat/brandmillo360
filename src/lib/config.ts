import type { SiteConfig, NavLink } from "@/types";

export const siteConfig: SiteConfig = {
  name: "Brandmill 360",
  tagline: "We build visual brands that grow business",
  contactName: "Brandmill Team",
  phone: "+91 9848492049",
  email: "dev@brandmill360.com",
  address: "H.no. 7-1-216, Balkampet Road, S.R. Nagar, Hyderabad - 500 016 Telangana",
};

/** WhatsApp number with country code, no spaces or plus (e.g. 919848492049) */
const whatsappNumber = "919848492049";

/** Default pre-filled message when user clicks WhatsApp */
const defaultWhatsAppMessage =
  "Hi, I'm interested in your signage solutions. Could you please share more details?";

/**
 * Returns WhatsApp click-to-chat URL. Opens WhatsApp with optional pre-filled message.
 * @param message - Pre-filled message (default: enquiry about signage solutions)
 */
export function getWhatsAppUrl(message?: string): string {
  const text = encodeURIComponent(message ?? defaultWhatsAppMessage);
  return `https://wa.me/${whatsappNumber}?text=${text}`;
}

export const navLinks: NavLink[] = [
  {
    label: "Products",
    href: "/products",
    children: [
      { label: "Channel Letter", href: "/products#channel-letter" },
      { label: "Non-Illuminated Signs", href: "/products#non-illuminated" },
      { label: "Back-Lit & Lightbox", href: "/products#backlit" },
      { label: "Directional & Safety", href: "/products#directional" },
      { label: "Graphics & Decals", href: "/products#graphics" },
    ],
  },
  { label: "Projects", href: "/projects" },
  { label: "Resources", href: "/resources" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];
