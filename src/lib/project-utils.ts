import type { Project } from "@/types";

export const PROJECT_CATEGORY_LABELS: Record<Project["category"], string> = {
  software: "Software & tech",
  restaurant: "Restaurant & F&B",
  theatre: "Movie theatre",
  corporate: "Corporate campus",
  healthcare: "Healthcare",
  industrial: "Industrial",
  retail: "Retail storefront",
};

export function projectCategoryLabel(category: Project["category"]): string {
  return PROJECT_CATEGORY_LABELS[category];
}

export function isHyderabadProject(project: Project): boolean {
  return project.city.trim().toLowerCase() === "hyderabad";
}

export function filterProjects(
  list: Project[],
  opts: { city: "all" | "hyderabad" | "other"; category: "all" | Project["category"] }
): Project[] {
  return list.filter((p) => {
    if (opts.city === "hyderabad" && !isHyderabadProject(p)) return false;
    if (opts.city === "other" && isHyderabadProject(p)) return false;
    if (opts.category !== "all" && p.category !== opts.category) return false;
    return true;
  });
}
