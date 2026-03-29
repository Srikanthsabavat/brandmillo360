import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/types";
import { projectCategoryLabel } from "@/lib/project-utils";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-md shadow-slate-900/5 transition-all hover:-translate-y-0.5 hover:border-amber-200 hover:shadow-lg hover:shadow-amber-900/10">
      <Link
        href={`/projects/${project.slug}`}
        className="flex h-full min-h-0 flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/70 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
      >
        <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-slate-100">
          <Image
            src={project.image}
            alt={`${project.title} — signage at ${project.location}`}
            fill
            className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
            priority={false}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-900/50 via-slate-900/5 to-transparent" />
          <div className="absolute right-2 top-2 z-10 sm:right-3 sm:top-3">
            <span className="inline-block max-w-[calc(100vw-6rem)] truncate rounded-full border border-slate-200/80 bg-white/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-amber-800 shadow-sm backdrop-blur-sm sm:max-w-[11rem]">
              {projectCategoryLabel(project.category)}
            </span>
          </div>
          <div className="absolute bottom-2 left-2 right-2 z-10 sm:bottom-3 sm:left-3 sm:right-auto">
            <span className="inline-flex max-w-full items-center rounded-full border border-white/50 bg-white/95 px-2.5 py-1 text-[11px] font-medium leading-tight text-slate-800 shadow-sm backdrop-blur-sm sm:px-3 sm:text-xs">
              {project.location}
            </span>
          </div>
        </div>
        <div className="flex flex-1 flex-col p-4 sm:p-5">
          <h3 className="text-base font-semibold leading-snug text-slate-900 sm:text-lg group-hover:text-amber-800">
            {project.title}
          </h3>
          {project.excerpt ? (
            <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-slate-600">{project.excerpt}</p>
          ) : null}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4">
            <span className="rounded-full border border-emerald-200/90 bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-emerald-800 sm:text-xs">
              4K signage
            </span>
            <span className="inline-flex items-center text-xs font-medium text-amber-700 sm:text-sm group-hover:underline">
              View detail
              <svg className="ml-1 h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
