import Link from "next/link";
import Image from "next/image";
import { projects } from "@/lib/data/projects";
import { productCategories } from "@/lib/data/products";
import { ProjectCard } from "@/components/cards/ProjectCard";
import { ProductCard } from "@/components/cards/ProductCard";
import { EnquiryButton } from "@/components/ui/EnquiryButton";
import { siteConfig } from "@/lib/config";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1557804506-669aae65de59?w=3840&q=85";

export default function HomePage() {
  const featuredProjects = projects.slice(0, 6);
  const featuredProducts = productCategories.slice(0, 3);

  return (
    <>
      <section className="relative min-h-[70vh] overflow-hidden border-b border-slate-800">
        <div className="absolute inset-0">
          <Image
            src={HERO_IMAGE}
            alt="Signage and brand design"
            fill
            className="object-cover object-center"
            priority
            sizes="100vw"
            unoptimized
          />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(2,6,23,.75)_0%,transparent_50%),linear-gradient(180deg,transparent_0%,rgba(2,6,23,.92)_100%)]" />
        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Premium Signage That{" "}
              <span className="text-amber-400">Builds Your Brand</span>
            </h1>
            <p className="mt-6 text-lg text-slate-400">
              From channel letters and back-lit signs to wayfinding and custom graphics — we design, fabricate, and install signage that stands out.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <EnquiryButton />
              <Link
                href="/projects"
                className="inline-flex items-center justify-center rounded-lg border border-slate-600 bg-transparent px-4 py-2 text-sm font-medium text-slate-300 hover:border-amber-500/50 hover:text-amber-400"
              >
                View Projects
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-800 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">Our Products</h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-400">
              Illuminated and non-illuminated signs, directional signage, and graphics for every need.
            </p>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link
              href="/products"
              className="inline-flex items-center text-amber-400 hover:underline"
            >
              View all products
              <svg className="ml-1 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-800 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">Projects</h2>
              <p className="mt-2 text-slate-400">Recent signage projects across industries.</p>
            </div>
            <Link
              href="/projects"
              className="text-sm font-medium text-amber-400 hover:underline"
            >
              View all projects →
            </Link>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/50 px-6 py-16 text-center sm:px-12">
            <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
              Ready to elevate your brand?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-slate-400">
              Get a quote or discuss your signage requirements. Call us at{" "}
              <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="text-amber-400 hover:underline">
                {siteConfig.phone}
              </a>{" "}
              or send an enquiry.
            </p>
            <div className="mt-8">
              <EnquiryButton />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
