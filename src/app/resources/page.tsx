import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Resources",
  description: "Installation methods and guides for illuminated, non-illuminated, back-lit, and directional signage.",
};

const resources = [
  { title: "Illuminated Channel Letter Install Method", href: "#", description: "How we install channel letter signs." },
  { title: "Non-Illuminated Letter Install Method", href: "#", description: "Installation for acrylic, metal, and other letters." },
  { title: "Backlit Install Method", href: "#", description: "Lightbox and back-lit sign installation." },
  { title: "Information / Directional Sign Install Method", href: "#", description: "Wayfinding and safety sign installation." },
];

export default function ResourcesPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <p className="text-sm font-medium text-amber-400">Guides</p>
      <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">Resources</h1>
      <p className="mt-4 max-w-2xl text-slate-400">
        Installation methods and best practices for our signage types.
      </p>

      <ul className="mt-12 space-y-6">
        {resources.map((r) => (
          <li key={r.title}>
            <Link
              href={r.href}
              className="block rounded-xl border border-slate-800 bg-slate-900/50 p-6 transition-colors hover:border-amber-500/50 hover:bg-slate-900"
            >
              <h3 className="font-semibold text-white">{r.title}</h3>
              <p className="mt-2 text-sm text-slate-400">{r.description}</p>
              <span className="mt-3 inline-flex items-center text-sm text-amber-400">Read more →</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
