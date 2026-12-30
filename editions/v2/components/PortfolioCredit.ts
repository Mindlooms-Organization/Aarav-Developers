import type { Project } from "@/editions/v2/data/projects";

// Reflects docs/asset-manifest.json and the Kundali visualisation in the asset review.
const interpreted = new Set([1, 3, 9, 12, 14, 15, 18, 21, 25]);

export function credit(project: Project) {
  if (interpreted.has(project.id)) return "AI-assisted visualisation";
  return project.impression
    ? "Architectural visualisation"
    : "Project photograph";
}
