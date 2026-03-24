import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Image from "next/image";
import { projects } from "@/lib/data/projects";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project" };
  return {
    title: `${project.title}, ${project.location}`,
    description: project.excerpt,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <Link
        href="/projects"
        className="inline-flex items-center text-sm text-slate-400 hover:text-amber-400"
      >
        ← Back to Projects
      </Link>
      <article className="mt-8">
        <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-slate-800">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 896px) 100vw, 896px"
            unoptimized
          />
        </div>
        <div className="mt-8">
          <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">{project.title}</h1>
          <p className="mt-2 text-slate-400">{project.location}</p>
          {project.excerpt && (
            <p className="mt-6 text-lg text-slate-300">{project.excerpt}</p>
          )}
        </div>
      </article>
    </div>
  );
}
