import { createTranslator } from "@/i18n/runtime";
import { localePath, type Locale } from "@/i18n/config";
import type { Project } from "@/types/shsite.projects";

export function projectLink(project: Project, locale: Locale = "zh-Hant") {
  const { t } = createTranslator(locale);
  const external = project.type === "url";
  return {
    href: external
      ? project.html_url
      : localePath(`/projects/${project.slug}`, locale),
    target: external ? "_blank" : undefined,
    rel: external ? "noopener noreferrer" : undefined,
    "aria-label": t("前往 {name} 專案頁面{external}", {
      name: project.name,
      external: external ? t("（另開新視窗）") : "",
    }),
  };
}
