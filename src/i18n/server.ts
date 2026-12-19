import type { AstroGlobal } from "astro";
import { createTranslator } from "./runtime";
import { localeFromPath, localePath } from "./config";

export function pageI18n(astro: Pick<AstroGlobal, "url" | "props">) {
  const locale =
    astro.props.contentLocale ?? localeFromPath(astro.url.pathname);
  const translator = createTranslator(locale);
  return {
    ...translator,
    href: <T>(value: T): T =>
      typeof value === "string" ? (localePath(value, locale) as T) : value,
    attributes: <T extends Record<string, unknown>>(props: T) => ({
      ...props,
      // 語言選單的連結已指定目的語系，不能再改成目前頁面的語系。
      ...(typeof props.href === "string" && !("data-locale-switch" in props)
        ? { href: localePath(props.href, locale) }
        : {}),
      ...(typeof props["aria-label"] === "string"
        ? { "aria-label": translator.text(props["aria-label"]) }
        : {}),
    }),
  };
}
