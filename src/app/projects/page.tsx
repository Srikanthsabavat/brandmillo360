import type { Metadata } from "next";
import { projects } from "@/lib/data/projects";
import { ProjectCard } from "@/components/cards/ProjectCard";

export const metadata: Metadata = {
  title: "Projects",
  description: "Explore our signage projects: corporate, retail, hospitality, and industrial.",
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-12">
        <p className="text-sm font-medium text-amber-400">Portfolio</p>
        <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">Projects</h1>
        <p className="mt-4 max-w-2xl text-slate-400">
          A selection of our completed signage projects across Ahmedabad and beyond — from corporate identity to hospitality and industrial signage.
        </p>
      </div>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
