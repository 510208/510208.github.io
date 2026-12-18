import type { Project } from "@/types/shsite.projects";

export function projectLink(project: Project) {
  const external = project.type === "url";
  return {
    href: external ? project.html_url : `/projects/${project.slug}`,
    target: external ? "_blank" : undefined,
    rel: external ? "noopener noreferrer" : undefined,
    "aria-label": `前往 ${project.name} 專案頁面${external ? "（另開新視窗）" : ""}`,
  };
}
