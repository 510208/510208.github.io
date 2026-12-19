import { readdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { processAstro } from "../../scripts/i18n/astro.mjs";

export default function lingui() {
  return {
    name: "site-lingui",
    hooks: {
      "astro:config:setup": async ({ config, injectRoute, updateConfig }) => {
        const pages = new URL("pages/", config.srcDir);
        const files = await readdir(pages, { recursive: true });
        for (const file of files.filter((file) => file.endsWith(".astro"))) {
          let route = file.slice(0, -6);
          if (route === "index") route = "";
          else if (route.endsWith("/index")) route = route.slice(0, -6);
          injectRoute({
            pattern: `/en/${route}`,
            entrypoint: new URL(file, pages),
            prerender: true,
          });
        }

        const sourceRoot = fileURLToPath(config.srcDir);
        updateConfig({
          vite: {
            plugins: [
              {
                name: "site-lingui-astro",
                enforce: "pre",
                transform: {
                  order: "pre",
                  handler(code, id) {
                    if (
                      !id.startsWith(sourceRoot) ||
                      !id.endsWith(".astro") ||
                      id.includes("/content/")
                    )
                      return;
                    return processAstro(code, id, true);
                  },
                },
              },
            ],
          },
        });
      },
    },
  };
}
