export const locales = ["zh-Hant", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "zh-Hant";

export function localeFromPath(pathname: string): Locale {
  return pathname === "/en" || pathname.startsWith("/en/")
    ? "en"
    : defaultLocale;
}

export function sourcePath(pathname: string) {
  return localeFromPath(pathname) === "en"
    ? pathname.slice(3) || "/"
    : pathname;
}

export function localePath(href: string, locale: Locale) {
  if (!href.startsWith("/") || href.startsWith("//")) return href;

  const url = new URL(href, "https://samhacker.xyz");
  const path = sourcePath(url.pathname);
  const lastSegment = path.split("/").filter(Boolean).at(-1) ?? "";

  // 資源與下載保留原網址，只有網站頁面才需要語系前綴。
  const extension = lastSegment.split(".").at(-1);
  const resourceExtensions = [
    "png",
    "jpg",
    "jpeg",
    "svg",
    "webp",
    "gif",
    "ico",
    "pdf",
    "zip",
    "txt",
    "xml",
    "json",
    "css",
    "js",
    "woff",
    "woff2",
  ];
  if (
    resourceExtensions.includes(extension ?? "") ||
    path.startsWith("/assets/") ||
    path.startsWith("/_astro/")
  )
    return href;
  return `${locale === "en" ? "/en" : ""}${path}${url.search}${url.hash}`;
}
