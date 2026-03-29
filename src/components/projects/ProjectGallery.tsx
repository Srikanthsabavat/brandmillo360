"use client";

import { useMemo, useState } from "react";
import type { Project, ProjectCategory } from "@/types";
import { ProjectCard } from "@/components/cards/ProjectCard";
import { filterProjects, isHyderabadProject } from "@/lib/project-utils";

const CITY_OPTIONS = [
  { id: "all" as const, label: "All locations" },
  { id: "hyderabad" as const, label: "Hyderabad" },
  { id: "other" as const, label: "Rest of India" },
];

const CATEGORY_FILTERS: { id: "all" | ProjectCategory; label: string }[] = [
  { id: "all", label: "All types" },
  { id: "software", label: "Software & tech" },
  { id: "restaurant", label: "Restaurants" },
  { id: "theatre", label: "Movie theatres" },
  { id: "corporate", label: "Corporate" },
  { id: "retail", label: "Retail" },
  { id: "healthcare", label: "Healthcare" },
  { id: "industrial", label: "Industrial" },
];

interface ProjectGalleryProps {
  projects: Project[];
}

export function ProjectGallery({ projects: allProjects }: ProjectGalleryProps) {
  const [city, setCity] = useState<"all" | "hyderabad" | "other">("hyderabad");
  const [category, setCategory] = useState<"all" | ProjectCategory>("all");

  const filtered = useMemo(
    () => filterProjects(allProjects, { city, category }),
    [allProjects, city, category]
  );

  const hyderabadCount = useMemo(
    () => allProjects.filter(isHyderabadProject).length,
    [allProjects]
  );

  return (
    <div className="space-y-8 lg:space-y-10">
      <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white/90 shadow-lg shadow-slate-900/8 ring-1 ring-slate-900/5">
        <div className="border-b border-slate-200/90 px-5 py-5 sm:px-6 sm:py-6 lg:flex lg:items-center lg:justify-between lg:gap-8">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-700 sm:text-xs">
              Browse gallery
            </p>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-600">
              Filter by location and venue. Default view highlights{" "}
              <span className="font-semibold text-slate-800">Hyderabad</span> signage boards.
            </p>
          </div>
          <div
            className="mt-4 flex shrink-0 items-baseline gap-1.5 rounded-2xl border border-slate-200/90 bg-slate-50/90 px-4 py-3 lg:mt-0"
            aria-live="polite"
          >
            <span className="font-display text-2xl font-bold tabular-nums text-slate-900">{filtered.length}</span>
            <span className="text-sm text-slate-400">/</span>
            <span className="text-sm font-medium text-slate-600">{allProjects.length}</span>
            <span className="ml-2 text-xs text-slate-500">shown</span>
          </div>
        </div>

        <div className="px-5 py-6 sm:px-6 sm:py-7">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto_1fr] lg:items-start lg:gap-0">
            <div className="min-w-0">
              <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500 sm:text-xs sm:tracking-[0.14em]">
                Location
              </p>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by location">
                {CITY_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setCity(opt.id)}
                    className={`inline-flex min-h-[2.5rem] items-center rounded-xl px-4 py-2 text-sm font-medium transition ${
                      city === opt.id
                        ? "bg-amber-500 text-white shadow-md shadow-amber-500/25"
                        : "border border-slate-300/90 bg-white text-slate-700 shadow-sm hover:border-amber-300 hover:text-amber-900"
                    }`}
                  >
                    {opt.label}
                    {opt.id === "hyderabad" ? (
                      <span className="ml-1.5 text-xs font-normal opacity-90">({hyderabadCount})</span>
                    ) : null}
                  </button>
                ))}
              </div>
            </div>

            <div
              className="hidden w-px shrink-0 self-stretch bg-gradient-to-b from-transparent via-slate-200 to-transparent lg:mx-8 lg:block"
              aria-hidden
            />

            <div className="min-w-0 lg:pl-0">
              <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500 sm:text-xs sm:tracking-[0.14em]">
                Venue type
              </p>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by venue type">
                {CATEGORY_FILTERS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setCategory(opt.id)}
                    className={`inline-flex min-h-[2.25rem] items-center rounded-lg px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.07em] transition sm:min-h-[2.5rem] sm:px-3.5 sm:text-xs sm:tracking-[0.08em] ${
                      category === opt.id
                        ? "border border-amber-400/80 bg-amber-50 text-amber-900 ring-2 ring-amber-400/25"
                        : "border border-slate-200/90 bg-white text-slate-600 shadow-sm hover:border-slate-300 hover:text-slate-900"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-300/90 bg-white/70 px-6 py-16 text-center sm:py-20">
          <p className="font-display text-lg font-semibold text-slate-900">No projects match these filters</p>
          <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
            Try &ldquo;All locations&rdquo; or &ldquo;All types&rdquo; to see the full gallery.
          </p>
        </div>
      ) : (
        <ul className="grid list-none grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-7 lg:gap-8 xl:grid-cols-3">
          {filtered.map((project) => (
            <li key={project.id} className="flex min-h-0 min-w-0">
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
