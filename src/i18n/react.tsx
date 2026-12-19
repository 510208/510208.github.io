import { useMemo, type ComponentType } from "react";
import { I18nProvider, useLingui } from "@lingui/react";
import { createTranslator } from "./runtime";
import { defaultLocale, type Locale } from "./config";

export function withLocale<P extends object>(Component: ComponentType<P>) {
  return function LocalizedIsland({
    locale = defaultLocale,
    ...props
  }: P & { locale?: Locale }) {
    const translator = useMemo(() => createTranslator(locale), [locale]);
    return (
      <I18nProvider i18n={translator.i18n}>
        <Component {...(props as P)} />
      </I18nProvider>
    );
  };
}

export function useSiteI18n() {
  const { i18n } = useLingui();
  return useMemo(() => createTranslator(i18n.locale as Locale), [i18n.locale]);
}
