import type { MarkdownInstance } from "astro";
import { defaultLocale, type Locale } from "./config";

type Document = Pick<MarkdownInstance<Record<string, unknown>>, "Content">;
const documents = import.meta.glob<Document>("/src/content/**/*.{md,mdx}", {
  eager: true,
});

export function localizedContent(filename: string, locale: Locale) {
  const selected = documents[`/src/content/${locale}/${filename}`];
  const contentLocale = selected ? locale : defaultLocale;
  const document =
    selected ?? documents[`/src/content/${defaultLocale}/${filename}`];
  if (!document) throw new Error(`找不到內容或回退原文：${filename}`);
  return {
    Content: document.Content,
    contentLocale,
    fallback: locale !== contentLocale,
  };
}
