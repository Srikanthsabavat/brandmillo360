import Link from "next/link";
import Image from "next/image";
import { projects } from "@/lib/data/projects";
import { productCategories, productsIntro } from "@/lib/data/products";
import { ProjectCard } from "@/components/cards/ProjectCard";
import { ProductCard } from "@/components/cards/ProductCard";
import { EnquiryButton } from "@/components/ui/EnquiryButton";
import { siteConfig } from "@/lib/config";

/** Backlit signage mockup in `public/hero-backlit-signage.png`. */
const HERO_MARKETING_IMAGE = "/hero-backlit-signage.png";
const TEAM_IMAGE =
  "https://images.unsplash.com/photo-1560472355-536de3962603?w=3840&q=85";

const STATS = [
  { value: "800+", label: "Installations completed" },
  { value: "12+", label: "Years in signage fabrication" },
  { value: "72 hrs", label: "Average concept turnaround" },
  { value: "100%", label: "Custom-built project approach" },
];

const PROCESS = [
  {
    title: "Survey & strategy",
    description:
      "Site audit, visibility planning, and material recommendations aligned with your brand and budget.",
  },
  {
    title: "Design & prototyping",
    description:
      "Typography, mockups, and production drawings to help you approve the final look with confidence.",
  },
  {
    title: "Fabrication & finishing",
    description:
      "Precision manufacturing using durable materials and energy-efficient LED systems.",
  },
  {
    title: "Installation & support",
    description:
      "Safe installation, quality checks, and after-service support for long-term signage performance.",
  },
];

const INDUSTRIES = [
  "Retail & F&B",
  "Corporate offices",
  "Hospitals & healthcare",
  "Hotels & hospitality",
  "Real estate projects",
  "Industrial facilities",
];

export default function HomePage() {
  const featuredProjects = projects.slice(0, 6);
  const featuredProducts = productCategories.slice(0, 3);

  return (
    <>
      <section className="hero-radiant relative overflow-hidden border-b border-slate-200/80">
        <div className="hero-radiant-grid pointer-events-none absolute inset-0 opacity-[0.85]" aria-hidden />
        <div
          className="pointer-events-none absolute -right-32 top-[-10%] h-[min(85%,36rem)] w-[min(85vw,36rem)] rounded-full bg-amber-200/35 blur-[120px] hero-glow"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute bottom-[-20%] left-[-10%] h-72 w-72 rounded-full bg-sky-200/30 blur-[100px]"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute top-1/2 left-1/2 h-[min(100vw,48rem)] w-[min(100vw,48rem)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/40 blur-3xl"
          aria-hidden
        />

        <div className="relative mx-auto max-w-7xl px-2 pt-2 pb-8 sm:px-2.5 sm:pt-2 sm:pb-9 lg:px-3 lg:pt-3 lg:pb-10 xl:px-4">
          <div className="flex flex-col lg:flex-row lg:items-stretch lg:gap-x-5 xl:gap-x-6">
            <div className="flex min-w-0 flex-1 basis-0 flex-col justify-center lg:min-h-[min(64vh,32rem)] lg:pr-1 xl:min-h-[min(62vh,36rem)] xl:pr-2">
              <span className="hero-enter hero-enter-delay-1 inline-flex w-fit items-center rounded-full border border-amber-200/90 bg-amber-50/95 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-amber-800 sm:px-2.5 sm:text-[10px] sm:tracking-[0.15em]">
                Signage design | fabrication | installation
              </span>
              <h1 className="hero-enter hero-enter-delay-2 mt-2.5 font-display text-[1.35rem] font-bold leading-[1.1] tracking-tight text-slate-900 sm:mt-3 sm:text-[1.75rem] sm:leading-[1.08] lg:mt-2.5 lg:text-[1.95rem] xl:text-[2.25rem]">
                <span className="text-slate-900">Modern Signage Systems That</span>
                <span className="mt-0.5 block bg-gradient-to-r from-amber-600 via-amber-500 to-amber-600 bg-clip-text text-transparent sm:mt-1">
                  Make Brands Impossible to Miss
                </span>
              </h1>
              <p className="hero-enter hero-enter-delay-3 mt-2.5 max-w-xl text-[13px] leading-relaxed text-slate-600 sm:mt-3 sm:max-w-lg sm:text-sm lg:max-w-md lg:text-base lg:leading-relaxed">
                Brandmill 360 creates high-impact signage boards for storefronts, campuses, offices, and
                industrial spaces. From illuminated letters to complete wayfinding systems, every sign is
                engineered for visibility, durability, and brand consistency.
              </p>
              <div className="hero-enter hero-enter-delay-4 mt-4 flex flex-wrap items-center gap-2 sm:mt-5">
                <EnquiryButton className="shadow-md shadow-amber-500/25" />
                <Link
                  href="/projects"
                  className="inline-flex min-h-[2.35rem] items-center justify-center rounded-lg border border-slate-300/90 bg-white px-3.5 py-1.5 text-sm font-medium text-slate-800 shadow-sm transition hover:border-amber-300 hover:bg-amber-50/80 hover:text-amber-900 sm:min-h-[2.5rem] sm:px-4 sm:py-2 sm:text-[0.9375rem]"
                >
                  View Projects
                </Link>
              </div>
            </div>

            <div className="hero-enter hero-enter-delay-3 relative mt-6 flex min-h-[300px] w-full min-w-0 flex-1 basis-0 justify-center sm:min-h-[340px] lg:mt-0 lg:min-h-[min(58vh,26rem)] xl:min-h-[min(56vh,30rem)]">
              <div className="relative flex h-full w-full max-w-md flex-col sm:max-w-lg lg:max-w-none lg:self-stretch">
                <div
                  className="hero-visual-float pointer-events-none absolute -inset-2 rounded-3xl bg-gradient-to-br from-amber-200/50 via-sky-100/40 to-amber-100/30 opacity-90 blur-2xl sm:-inset-3"
                  aria-hidden
                />
                <div className="relative flex h-full min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_24px_64px_-12px_rgba(15,23,42,0.18)] ring-1 ring-slate-900/5">
                  <div className="relative min-h-[320px] w-full flex-1 sm:min-h-[380px] lg:min-h-[min(58vh,28rem)] xl:min-h-[min(56vh,32rem)]">
                    <Image
                      src={HERO_MARKETING_IMAGE}
                      alt={`${siteConfig.name} — premium storefront and architectural signage context`}
                      fill
                      className="object-cover object-[center_40%]"
                      priority
                      sizes="(max-width: 1024px) 100vw, 46vw"
                    />
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/18 via-transparent to-white/88"
                      aria-hidden
                    />
                    <div className="absolute left-0 right-0 top-0 z-10 p-3 sm:p-4">
                      <div className="flex max-w-full items-center gap-3 rounded-xl border border-slate-200/80 bg-white/90 px-3 py-2.5 shadow-lg shadow-slate-900/10 backdrop-blur-md sm:gap-3.5 sm:px-4 sm:py-3">
                        <span
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-amber-200 bg-gradient-to-br from-amber-50 to-amber-100 font-display text-sm font-bold text-amber-800 sm:h-11 sm:w-11 sm:text-base"
                          aria-hidden
                        >
                          BM
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="font-display text-lg font-bold leading-tight tracking-tight text-slate-900 sm:text-xl">
                            Brandmill<span className="text-amber-600">360</span>
                          </p>
                          <p className="mt-0.5 text-[11px] font-medium leading-tight text-slate-600 sm:text-xs">
                            <span className="text-amber-700">Premium signage</span>
                            <span className="mx-1 text-slate-400">·</span>
                            Hyderabad, India
                          </p>
                          <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-slate-500 sm:line-clamp-none sm:text-xs">
                            {siteConfig.tagline}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-white via-white/92 to-transparent px-3 pb-3 pt-16 sm:px-4 sm:pb-4 sm:pt-20">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-700 sm:text-sm">
                        People-first brand delivery
                      </p>
                      <p className="mt-1 max-w-sm text-[0.9375rem] leading-snug text-slate-700 sm:text-base">
                        Strategy, design, fabrication, and install — one team behind your visibility on the street and
                        in the building.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="hero-stats-enter mt-7 grid gap-3 sm:grid-cols-2 lg:mt-8 lg:grid-cols-4 lg:gap-4">
            {STATS.map((stat) => (
              <div key={stat.label} className="glass-panel rounded-xl border-slate-200/80 p-3.5 sm:p-4">
                <p className="font-display text-xl font-semibold text-slate-900 sm:text-2xl">{stat.value}</p>
                <p className="mt-0.5 text-xs text-slate-600 sm:text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200/90 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-700">{productsIntro.eyebrow}</p>
            <h2 className="mt-3 font-display text-3xl font-bold text-slate-900 sm:text-4xl">{productsIntro.title}</h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">{productsIntro.description}</p>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="mt-10 text-left">
            <Link
              href="/products"
              className="inline-flex items-center text-sm font-semibold text-amber-700 hover:text-amber-800"
            >
              Explore all product categories
              <svg className="ml-1 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200/90 py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:px-8">
          <div className="glass-panel rounded-3xl p-7 sm:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-700">How we work</p>
            <h2 className="mt-3 font-display text-3xl font-bold text-slate-900 sm:text-4xl">
              A reliable end-to-end process
            </h2>
            <div className="mt-8 grid gap-5">
              {PROCESS.map((step, index) => (
                <div
                  key={step.title}
                  className="rounded-2xl border border-slate-200/90 bg-white/70 p-5 shadow-sm shadow-slate-900/5"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">Step {index + 1}</p>
                  <h3 className="mt-1 text-lg font-semibold text-slate-900">{step.title}</h3>
                  <p className="mt-2 text-sm text-slate-600">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="glass-panel rounded-3xl p-7 sm:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-700">Industries served</p>
            <h3 className="mt-3 font-display text-2xl font-bold text-slate-900">Trusted across business segments</h3>
            <ul className="mt-6 grid gap-3">
              {INDUSTRIES.map((industry) => (
                <li
                  key={industry}
                  className="rounded-xl border border-slate-200/90 bg-white/80 px-4 py-3 text-sm text-slate-700 shadow-sm"
                >
                  {industry}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200/90 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-700">Recent work</p>
              <h2 className="mt-3 font-display text-3xl font-bold text-slate-900 sm:text-4xl">
                Featured signage projects
              </h2>
              <p className="mt-2 text-slate-600">
                Real-world installations delivered across commercial and industrial spaces.
              </p>
            </div>
            <Link href="/projects" className="text-sm font-semibold text-amber-700 hover:text-amber-800">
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
          <div className="grid items-center gap-8 overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-lg shadow-slate-900/10 lg:grid-cols-2">
            <div className="relative min-h-[320px]">
              <Image
                src={TEAM_IMAGE}
                alt="Brandmill signage professionals at work"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                unoptimized
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/55 to-transparent" />
            </div>
            <div className="px-6 py-12 sm:px-10 lg:py-14">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-700">Start your project</p>
              <h2 className="mt-3 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
                Planning a new signage board rollout?
              </h2>
              <p className="mt-4 max-w-xl text-slate-600">
                Tell us your requirements, timelines, and locations. We will share a practical proposal
                with design direction, material options, and budget range.
              </p>
              <p className="mt-4 text-sm text-slate-500">
                Call us at{" "}
                <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="font-semibold text-amber-700 hover:underline">
                  {siteConfig.phone}
                </a>
              </p>
              <div className="mt-8">
                <EnquiryButton />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
