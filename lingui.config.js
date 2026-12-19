import { defineConfig } from "@lingui/conf";
import { formatter } from "@lingui/format-po";
import { extractor } from "./scripts/i18n/extractor.mjs";

export default defineConfig({
  locales: ["zh-Hant", "en"],
  sourceLocale: "zh-Hant",
  fallbackLocales: { default: "zh-Hant" },
  catalogs: [
    {
      path: "src/locales/{locale}/messages",
      include: [
        "src/components",
        "src/layouts",
        "src/pages",
        "src/lib",
        "src/scripts",
        "shsite.config.ts",
        "shsite.projects.ts",
      ],
      exclude: ["**/*.d.ts", "src/lib/projects/content.ts"],
    },
  ],
  format: formatter({ printLinguiId: true }),
  extractors: [extractor],
  compileNamespace: "es",
});
