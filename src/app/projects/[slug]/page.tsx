import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Image from "next/image";
import { projects } from "@/lib/data/projects";
import { projectCategoryLabel } from "@/lib/project-utils";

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
  const projectIndex = projects.findIndex((p) => p.slug === slug);
  const previousProject = projectIndex > 0 ? projects[projectIndex - 1] : null;
  const nextProject = projectIndex < projects.length - 1 ? projects[projectIndex + 1] : null;

  const segmentLabel = projectCategoryLabel(project.category);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      <Link
        href="/projects"
        className="inline-flex items-center text-sm font-medium text-slate-600 hover:text-amber-700"
      >
        ← Back to Projects
      </Link>

      <article className="mt-8">
        <div className="relative mx-auto w-full max-w-6xl overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xl shadow-slate-900/10">
          <div className="relative aspect-[16/10] w-full sm:aspect-[2/1] lg:aspect-[21/9] lg:max-h-[min(78vh,52rem)]">
            <Image
              src={project.image}
              alt={`${project.title} — high-resolution signage photography, ${project.location}`}
              fill
              className="object-cover object-center"
              priority
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 100vw, 1152px"
            />
          </div>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-900/75 via-slate-900/25 to-transparent sm:from-slate-900/80" />
          <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full border border-emerald-200/90 bg-emerald-50/95 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-emerald-900 backdrop-blur-sm sm:text-xs">
                  4K signage
                </span>
                <span className="rounded-full border border-white/50 bg-white/95 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-800 backdrop-blur-sm sm:text-xs">
                  {project.location}
                </span>
                <span className="rounded-full border border-amber-200/90 bg-amber-50/95 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-amber-900 backdrop-blur-sm sm:text-xs">
                  {segmentLabel}
                </span>
              </div>
              <a
                href={project.image}
                target="_blank"
                rel="noopener noreferrer"
                className="pointer-events-auto shrink-0 self-start rounded-lg border border-white/60 bg-white/95 px-3 py-2 text-center text-xs font-semibold text-slate-800 shadow-sm backdrop-blur-sm transition hover:bg-amber-50 hover:text-amber-900 sm:self-auto"
              >
                Open full image
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h1 className="font-display text-3xl font-bold text-slate-900 sm:text-4xl">{project.title}</h1>
            <p className="mt-3 inline-flex rounded-full border border-slate-200/90 bg-amber-50/80 px-3 py-1 text-xs font-semibold uppercase tracking-[0.15em] text-amber-900">
              {segmentLabel}
            </p>
            {project.excerpt ? <p className="mt-6 text-lg text-slate-600">{project.excerpt}</p> : null}
            <p className="mt-5 text-slate-600">
              This project highlights signage execution quality, visibility, and brand clarity at the
              installation location. Use the navigation below to quickly browse related signage boards.
            </p>
          </div>

          <aside className="glass-panel rounded-2xl p-5">
            <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-amber-800">Project details</h2>
            <dl className="mt-4 space-y-4">
              <div>
                <dt className="text-xs uppercase tracking-[0.14em] text-slate-500">City</dt>
                <dd className="mt-1 text-sm font-medium text-slate-900">{project.city}</dd>
              </div>
              {project.area ? (
                <div>
                  <dt className="text-xs uppercase tracking-[0.14em] text-slate-500">Area</dt>
                  <dd className="mt-1 text-sm font-medium text-slate-900">{project.area}</dd>
                </div>
              ) : null}
              <div>
                <dt className="text-xs uppercase tracking-[0.14em] text-slate-500">Full address line</dt>
                <dd className="mt-1 text-sm font-medium text-slate-900">{project.location}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.14em] text-slate-500">Venue segment</dt>
                <dd className="mt-1 text-sm font-medium text-slate-900">{segmentLabel}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.14em] text-slate-500">Image quality</dt>
                <dd className="mt-1 text-sm font-medium text-slate-900">4K showcase image</dd>
              </div>
            </dl>
          </aside>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {previousProject ? (
            <Link
              href={`/projects/${previousProject.slug}`}
              className="rounded-xl border border-slate-200/90 bg-white p-4 shadow-sm transition hover:border-amber-200 hover:shadow-md"
            >
              <p className="text-xs uppercase tracking-[0.14em] text-slate-500">Previous project</p>
              <p className="mt-2 font-medium text-slate-900">{previousProject.title}</p>
            </Link>
          ) : (
            <div className="rounded-xl border border-slate-200/80 bg-slate-50/80 p-4">
              <p className="text-xs uppercase tracking-[0.14em] text-slate-400">Previous project</p>
              <p className="mt-2 text-slate-500">You are at the first project.</p>
            </div>
          )}

          {nextProject ? (
            <Link
              href={`/projects/${nextProject.slug}`}
              className="rounded-xl border border-slate-200/90 bg-white p-4 text-right shadow-sm transition hover:border-amber-200 hover:shadow-md"
            >
              <p className="text-xs uppercase tracking-[0.14em] text-slate-500">Next project</p>
              <p className="mt-2 font-medium text-slate-900">{nextProject.title}</p>
            </Link>
          ) : (
            <div className="rounded-xl border border-slate-200/80 bg-slate-50/80 p-4 text-right">
              <p className="text-xs uppercase tracking-[0.14em] text-slate-400">Next project</p>
              <p className="mt-2 text-slate-500">You are at the latest project.</p>
            </div>
          )}
        </div>
      </article>
    </div>
  );
}
