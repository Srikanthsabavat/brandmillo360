import type { Metadata } from "next";
import { siteConfig, getWhatsAppUrl } from "@/lib/config";

export const metadata: Metadata = {
  title: "About",
  description: `About ${siteConfig.name} — premium signage design, fabrication, and installation.`,
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <p className="text-sm font-semibold uppercase tracking-wide text-amber-700">Who we are</p>
      <h1 className="mt-2 font-display text-3xl font-bold text-slate-900 sm:text-4xl">About {siteConfig.name}</h1>

      <div className="mt-10 max-w-none">
        <p className="text-lg text-slate-600">
          We are a full-service signage company specializing in design, fabrication, and installation of indoor and outdoor signs. From channel letters and back-lit signs to wayfinding and custom graphics, we help businesses stand out with professional, durable signage.
        </p>
        <h2 className="mt-12 text-xl font-semibold text-slate-900">What we do</h2>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-slate-600">
          <li>Channel letter signs — front lit, reverse halo, open face</li>
          <li>Non-illuminated letters — acrylic, metal, ACP, wood</li>
          <li>Back-lit and lightbox signage</li>
          <li>Information, directional, and safety signs</li>
          <li>Graphics, decals, and window lettering</li>
        </ul>
        <h2 className="mt-12 text-xl font-semibold text-slate-900">Contact</h2>
        <p className="mt-4 text-slate-600">
          {siteConfig.address}
          <br />
          Phone:{" "}
          <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="font-medium text-amber-700 hover:underline">
            {siteConfig.phone}
          </a>
          <br />
          Email:{" "}
          <a href={`mailto:${siteConfig.email}`} className="font-medium text-amber-700 hover:underline">
            {siteConfig.email}
          </a>
          <br />
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-emerald-700 hover:underline"
          >
            Chat on WhatsApp
          </a>
        </p>
      </div>
    </div>
  );
}
