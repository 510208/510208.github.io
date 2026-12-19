import type { MarkdownInstance } from "astro";
import type { Locale } from "./config";

type Document = Pick<MarkdownInstance<Record<string, unknown>>, "Content">;
const documents = import.meta.glob<Document>("/src/content/**/*.{md,mdx}", {
  eager: true,
});

export function localizedContent(filename: string, locale: Locale) {
  const original = documents[`/src/content/${filename}`];
  if (!original) throw new Error(`找不到原文內容：${filename}`);
  const translated =
    locale === "en" ? documents[`/src/content/en/${filename}`] : undefined;
  const contentLocale: Locale = translated ? "en" : "zh-Hant";
  return {
    Content: (translated ?? original).Content,
    contentLocale,
    fallback: locale !== contentLocale,
  };
}
