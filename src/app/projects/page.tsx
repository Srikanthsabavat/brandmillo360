import type { Metadata } from "next";
import { projects } from "@/lib/data/projects";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { isHyderabadProject } from "@/lib/project-utils";

export const metadata: Metadata = {
  title: "Projects",
  description: "Explore 4K signage board projects from Hyderabad and across India with location and project details.",
};

const focusTags = [
  "Software companies",
  "Restaurants",
  "Movie theatres",
  "Corporate campuses",
  "Retail storefronts",
];

export default function ProjectsPage() {
  const hyderabadCount = projects.filter(isHyderabadProject).length;
  const total = projects.length;

  const stats = [
    { value: String(total), label: "Projects in gallery", sub: "Curated installs" },
    { value: String(hyderabadCount), label: "Hyderabad", sub: "Local showcase" },
    { value: "4K", label: "Image quality", sub: "High-resolution" },
  ] as const;

  return (
    <div className="mx-auto max-w-7xl px-3 pb-14 pt-6 sm:px-4 sm:pb-16 sm:pt-8 lg:px-5 lg:pb-20 lg:pt-10 xl:px-6">
      <header className="relative mb-10 lg:mb-12">
        <div
          className="absolute -left-px top-8 hidden h-24 w-px bg-gradient-to-b from-transparent via-amber-400/80 to-transparent lg:block"
          aria-hidden
        />
        <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white/90 shadow-[0_32px_64px_-24px_rgba(15,23,42,0.15)] ring-1 ring-slate-900/5">
          <div className="relative px-5 py-8 sm:px-7 sm:py-10 lg:px-10 lg:py-12">
            <div
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_100%_-20%,rgba(251,191,36,0.12),transparent),radial-gradient(ellipse_60%_50%_at_0%_100%,rgba(147,197,253,0.15),transparent)]"
              aria-hidden
            />

            <div className="relative grid gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-8 xl:gap-12">
              <div className="flex min-w-0 flex-col lg:col-span-7 xl:col-span-8">
                <div className="flex gap-4 sm:gap-5">
                  <span
                    className="mt-1.5 hidden h-[4.5rem] w-1 shrink-0 rounded-full bg-gradient-to-b from-amber-400 via-amber-500 to-amber-600 sm:block"
                    aria-hidden
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-amber-700 sm:text-xs sm:tracking-[0.22em]">
                      Portfolio
                    </p>
                    <h1 className="mt-3 font-display text-[1.75rem] font-bold leading-[1.08] tracking-tight text-slate-900 sm:text-4xl sm:leading-[1.06] lg:text-5xl xl:text-[3.15rem] xl:leading-[1.05]">
                      <span className="block">4K Signage Board</span>
                      <span className="mt-1 block bg-gradient-to-r from-amber-600 via-amber-500 to-amber-600 bg-clip-text text-transparent sm:mt-1.5">
                        Showcase
                      </span>
                    </h1>
                    <p className="mt-5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:mt-6 sm:text-base sm:leading-relaxed">
                      High-resolution signage photography with neighbourhood and city context. Browse{" "}
                      <span className="font-semibold text-slate-800">Hyderabad</span> installs by default, or use
                      filters to explore software campuses, restaurants, multiplexes, and more across India.
                    </p>
                  </div>
                </div>

                <ul className="mt-8 flex list-none flex-wrap gap-2 sm:mt-9 sm:gap-2.5 lg:pl-6 xl:pl-7 [&:where(li)]:m-0">
                  {focusTags.map((tag) => (
                    <li key={tag}>
                      <span className="inline-flex items-center rounded-lg border border-slate-200/90 bg-white/90 px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.1em] text-slate-700 shadow-sm sm:text-xs sm:tracking-[0.12em]">
                        {tag}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <aside className="flex flex-col justify-center gap-3 sm:flex-row sm:gap-3 lg:col-span-5 lg:flex-col lg:justify-center xl:col-span-4 xl:gap-3.5">
                {stats.map((item) => (
                  <div
                    key={item.label}
                    className="flex flex-1 flex-col justify-center rounded-2xl border border-slate-200/90 bg-white/85 px-4 py-4 text-center shadow-inner shadow-slate-900/5 sm:min-h-[5.5rem] sm:flex-1 sm:px-5 lg:text-left"
                  >
                    <p className="font-display text-2xl font-bold tabular-nums tracking-tight text-slate-900 sm:text-3xl">
                      {item.value}
                    </p>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-slate-600">
                      {item.label}
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-500">{item.sub}</p>
                  </div>
                ))}
              </aside>
            </div>
          </div>
        </div>
      </header>

      <ProjectGallery projects={projects} />
    </div>
  );
}
