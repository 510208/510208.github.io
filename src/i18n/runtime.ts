import { setupI18n, type MessageDescriptor } from "@lingui/core";
import { messages as chinese } from "@/locales/zh-Hant/messages";
import { messages as english } from "@/locales/en/messages";
import messageIds from "./generated/message-ids.json";
import { defaultLocale, localeFromPath, type Locale } from "./config";

const ids: Record<string, string> = messageIds;
const catalogs = { "zh-Hant": chinese, en: english };

export function createTranslator(locale: Locale = defaultLocale) {
  const i18n = setupI18n({ locale, messages: { [locale]: catalogs[locale] } });

  function t(message: string, values?: MessageDescriptor["values"]) {
    const id = ids[message];
    return id ? i18n._({ id, message, values }) : message;
  }

  function text<T>(value: T): T {
    if (typeof value !== "string") return value;
    if (ids[value]) return t(value) as T;
    const trimmed = value.trim();
    if (!ids[trimmed]) return value;
    const start = value.indexOf(trimmed);
    return (value.slice(0, start) +
      t(trimmed) +
      value.slice(start + trimmed.length)) as T;
  }

  return { i18n, t, text, locale };
}

// 瀏覽器腳本在頁面載入後才取得語系，不在伺服器共用可變的全域實例。
export function browserTranslator() {
  return createTranslator(localeFromPath(window.location.pathname));
}
