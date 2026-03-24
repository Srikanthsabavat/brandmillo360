import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group overflow-hidden rounded-xl border border-slate-800 bg-slate-900 transition-all hover:border-amber-500/50 hover:shadow-lg hover:shadow-amber-500/10">
      <Link href={`/projects/${project.slug}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden bg-slate-800">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            unoptimized
          />
        </div>
        <div className="p-5">
          <h3 className="text-lg font-semibold text-white group-hover:text-amber-400">{project.title}</h3>
          <p className="mt-1 text-sm text-slate-400">{project.location}</p>
          {project.excerpt && (
            <p className="mt-2 line-clamp-2 text-sm text-slate-500">{project.excerpt}</p>
          )}
          <span className="mt-3 inline-flex items-center text-sm font-medium text-amber-400 group-hover:underline">
            READ MORE
            <svg className="ml-1 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </span>
        </div>
      </Link>
    </article>
  );
}
