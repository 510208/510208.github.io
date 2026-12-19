import { spawnSync } from "node:child_process";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { formatter } from "@lingui/format-po";

const command = process.argv[2] ?? "prepare";
if (!["prepare", "extract", "compile", "status"].includes(command)) {
  throw new Error(`不支援的翻譯指令：${command}`);
}
const cli = fileURLToPath(
  new URL("lingui.js", import.meta.resolve("@lingui/cli")),
);
const format = formatter({ printLinguiId: true });

function run(...args) {
  const result = spawnSync(process.execPath, [cli, ...args], {
    stdio: "inherit",
  });
  if (result.status !== 0) process.exit(result.status ?? 1);
}

async function catalog(locale) {
  const filename = `src/locales/${locale}/messages.po`;
  return format.parse(await readFile(filename, "utf8"), {
    locale,
    sourceLocale: "zh-Hant",
    filename,
  });
}

async function report() {
  const source = await catalog("zh-Hant");
  const target = await catalog("en");
  const ids = {};
  const missing = [];
  for (const [id, entry] of Object.entries(source)) {
    if (entry.obsolete) continue;
    ids[entry.message] = id;
    if (!target[id]?.translation)
      missing.push({ id, message: entry.message, origins: entry.origin });
  }
  await mkdir("src/i18n/generated", { recursive: true });
  await writeFile(
    "src/i18n/generated/message-ids.json",
    JSON.stringify(ids, null, 2) + "\n",
  );
  await mkdir("docs/i18n", { recursive: true });
  const escape = (value) =>
    String(value).replaceAll("|", "\\|").replaceAll("\n", "<br>");
  const lines = [
    "# 英文待翻譯清單",
    "",
    "此檔自動產生；請編輯 `src/locales/en/messages.po` 的 `msgstr`。",
    "",
    `共 ${Object.keys(ids).length} 則介面訊息，尚有 ${missing.length} 則未翻譯。`,
    "",
    "| 自動產生的鍵 | 原文 | 來源 |",
    "| --- | --- | --- |",
    ...missing.map(
      (entry) =>
        `| ${escape(entry.id)} | ${escape(entry.message)} | ${escape((entry.origins ?? []).map((origin) => origin.join(":")).join(", "))} |`,
    ),
    "",
    "## 文章",
    "",
    "文章不列入 PO。各語系使用平行資料夾：`src/content/zh-Hant/` 與 `src/content/en/`，內部相對路徑相同；缺譯時顯示提示及原文。",
    "",
  ];
  await writeFile("docs/i18n/pending.md", lines.join("\n"));
  console.log(
    `英文介面：${Object.keys(ids).length - missing.length}/${Object.keys(ids).length} 已翻譯。`,
  );
}

if (command === "prepare" || command === "extract") run("extract");
if (command === "prepare" || command === "compile")
  run("compile", "--typescript");
await report();
