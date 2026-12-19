import type { MarkdownInstance } from "astro";
import { PROJECTS } from "@shProjects";
import { defaultLocale } from "@/i18n/config";

const documents = import.meta.glob<MarkdownInstance<Record<string, unknown>>>(
  "/src/content/*/projects/*.md",
  { eager: true },
);

const slugs = new Set<string>();
for (const project of PROJECTS) {
  const { slug } = project;
  const characters = [...slug];
  const safeSlug =
    characters.length > 0 &&
    characters.every(
      (character) =>
        (character >= "a" && character <= "z") ||
        (character >= "0" && character <= "9") ||
        character === "-" ||
        character === "_" ||
        character === ".",
    );
  if (
    !safeSlug ||
    slug === "." ||
    slug === ".." ||
    slug === "list" ||
    slugs.has(slug)
  ) {
    throw new Error(
      `[專案 ${project.name}] slug 無效、重複或使用保留名稱：${slug}`,
    );
  }
  slugs.add(slug);

  if (project.type !== "internal") continue;
  if (!documents[`/src/content/${defaultLocale}/projects/${project.content}`]) {
    throw new Error(
      `[專案 ${project.name}] 找不到 Markdown：${project.content}`,
    );
  }
  if (project.createdAt !== null) {
    const date = new Date(`${project.createdAt}T00:00:00Z`);
    if (
      Number.isNaN(date.valueOf()) ||
      date.toISOString().slice(0, 10) !== project.createdAt
    ) {
      throw new Error(
        `[專案 ${project.name}] 建立日期必須為有效的 YYYY-MM-DD 或 null`,
      );
    }
  }
}

export function projectDocument(filename: string) {
  return documents[`/src/content/${defaultLocale}/projects/${filename}`];
}
