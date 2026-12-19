import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as cheerio from "cheerio";
import opentype from "opentype.js";
import wawoff2 from "wawoff2";
import { formatFontSubsetReport } from "./fontSubsetReport.js";

const basicCharacters = Array.from({ length: 95 }, (_, index) =>
  String.fromCodePoint(index + 32),
).join("");

async function getFiles(dir) {
  const files = [];
  const entries = await fs.readdir(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await getFiles(fullPath)));
    } else if (entry.isFile()) {
      files.push(fullPath);
    }
  }

  return files.sort();
}

function addCharacters(characters, text) {
  for (const char of text) {
    if (char.trim() || char === " ") characters.add(char);
  }
}

function decodeScriptText(text) {
  // 打包器可能把中文轉為 Unicode 跳脫字元，還原後才能收集動態介面的文字。
  return text.replace(
    /\\u\{([0-9a-f]{1,6})\}|\\u([0-9a-f]{4})|\\x([0-9a-f]{2})/gi,
    (match, codePoint, unicode, hex) => {
      const code = parseInt(codePoint || unicode || hex, 16);
      return code <= 0x10ffff ? String.fromCodePoint(code) : match;
    },
  );
}

function collectFontFiles(content, targets) {
  // 僅解析 @font-face 內的 family 與 URL，收集所有字重及語系，不在第一筆就停止。
  const blocks = content.match(/@font-face\s*\{[^}]*\}/gi) || [];
  for (const block of blocks) {
    const family = block
      .match(/font-family\s*:\s*([^;}]+)/i)?.[1]
      .trim()
      .replace(/^["']|["']$/g, "")
      .toLowerCase();
    if (!family) continue;

    for (const target of targets) {
      if (!family.startsWith(target.targetFontPrefix.toLowerCase())) continue;

      for (const match of block.matchAll(
        /url\(\s*["']?([^\s"')]+)["']?\s*\)/gi,
      )) {
        const url = match[1];
        if (
          url.startsWith("data:") ||
          url.includes("://") ||
          url.startsWith("//")
        ) {
          continue;
        }
        target.fileNames.add(
          path.basename(decodeURIComponent(url.split(/[?#]/)[0])),
        );
      }
    }
  }
}

async function generateFontSubset(text, originalFontPath, targetFontPrefix) {
  const originalBuffer = await fs.readFile(originalFontPath);
  const isWoff2 = originalFontPath.endsWith(".woff2");
  const fontBuffer = isWoff2
    ? Buffer.from(await wawoff2.decompress(originalBuffer))
    : originalBuffer;
  const font = opentype.parse(
    fontBuffer.buffer.slice(
      fontBuffer.byteOffset,
      fontBuffer.byteOffset + fontBuffer.byteLength,
    ),
  );

  // 逐字查找並依字形索引去重，避免連字替換遺漏單字元，以及重複加入缺字字形。
  const glyphIndices = new Set([0]);
  for (const char of text) {
    const index = font.charToGlyphIndex(char);
    if (index) glyphIndices.add(index);
  }
  const subGlyphs = [...glyphIndices].map((index) => {
    const glyph = font.glyphs.get(index);
    // 部分網頁字體省略字形名稱，重新輸出時需補上名稱，避免編碼器逐字警告。
    glyph.name ||= `glyph${index}`;
    return glyph;
  });
  subGlyphs[0].name = ".notdef";

  const postScriptName =
    font.getEnglishName("postScriptName") || targetFontPrefix;
  const nameParts = postScriptName.split("-");
  const familyName = nameParts[0] || targetFontPrefix;
  const styleName = nameParts[1] || "Regular";

  const subsetFont = new opentype.Font({
    familyName: familyName,
    styleName: styleName,
    unitsPerEm: font.unitsPerEm,
    ascender: font.ascender,
    descender: font.descender,
    designer: font.getEnglishName("designer"),
    designerURL: font.getEnglishName("designerURL"),
    manufacturer: font.getEnglishName("manufacturer"),
    manufacturerURL: font.getEnglishName("manufacturerURL"),
    license: font.getEnglishName("license"),
    licenseURL: font.getEnglishName("licenseURL"),
    version: font.getEnglishName("version"),
    description: font.getEnglishName("description"),
    copyright:
      `This is a subset font of ${postScriptName}. ` +
      (font.getEnglishName("copyright") || ""),
    trademark: font.getEnglishName("trademark"),
    glyphs: subGlyphs,
    tables: { os2: { ...font.tables.os2 } },
  });

  let subsetBuffer = Buffer.from(subsetFont.toArrayBuffer());
  if (isWoff2) {
    subsetBuffer = Buffer.from(await wawoff2.compress(subsetBuffer));
  }

  // 小型拉丁字體重新編碼後可能更大，此時保留原檔並以實際大小計入報表。
  const keptOriginal = subsetBuffer.length >= originalBuffer.length;
  if (!keptOriginal) await fs.writeFile(originalFontPath, subsetBuffer);

  return {
    original: originalBuffer.length,
    processed: keptOriginal ? originalBuffer.length : subsetBuffer.length,
    keptOriginal,
  };
}

/**
 * @param {Array<{targetFontPrefix: string, targetClass?: string, extraText?: string}>} options
 * 未指定 targetClass 時收集全站文字；extraText 可補充執行時才取得的文字。
 */
export default function fontSubsetPlugin(options = []) {
  if (!Array.isArray(options)) {
    throw new TypeError("fontSubsetPlugin 的參數必須是字體設定陣列。");
  }
  for (const option of options) {
    if (
      !option ||
      typeof option.targetFontPrefix !== "string" ||
      !option.targetFontPrefix.trim()
    ) {
      throw new TypeError("每個字體設定都必須提供 targetFontPrefix。");
    }
  }

  return {
    name: "astro-font-subsetter",
    hooks: {
      "astro:build:done": async ({ dir }) => {
        if (options.length === 0) return;

        const files = await getFiles(fileURLToPath(dir));
        const targets = options.map((option) => ({
          ...option,
          characters: new Set(basicCharacters + (option.extraText || "")),
          fileNames: new Set(),
        }));
        const dynamicCharacters = new Set();
        const fontPaths = new Map();

        for (const file of files) {
          const extension = path.extname(file);
          if ([".woff2", ".otf", ".ttf"].includes(extension)) {
            const name = path.basename(file);
            if (fontPaths.has(name)) {
              throw new Error(`字體檔名重複，無法唯一定位：${name}`);
            }
            fontPaths.set(name, file);
            continue;
          }
          if (![".html", ".css", ".js", ".mjs", ".json"].includes(extension))
            continue;

          const content = await fs.readFile(file, "utf-8");
          if (extension === ".html" || extension === ".css") {
            collectFontFiles(content, targets);
          }
          if (extension !== ".html") {
            addCharacters(dynamicCharacters, decodeScriptText(content));
            continue;
          }

          const $ = cheerio.load(content);
          $("script").each((_, element) => {
            addCharacters(
              dynamicCharacters,
              decodeScriptText($(element).text()),
            );
          });
          $("script, style").remove();
          for (const target of targets) {
            const elements = target.targetClass
              ? $(`.${target.targetClass}`)
              : $("body");
            elements.each((_, element) => {
              addCharacters(target.characters, $(element).text());
            });
            // 屬性文字也可能顯示為提示、輸入值或圖片替代文字。
            $(
              "[title], [alt], [placeholder], [value], astro-island[props]",
            ).each((_, element) => {
              for (const attribute of [
                "title",
                "alt",
                "placeholder",
                "value",
                "props",
              ]) {
                addCharacters(
                  target.characters,
                  decodeScriptText($(element).attr(attribute) || ""),
                );
              }
            });
          }
        }

        const jobs = new Map();
        const notices = [];
        const errors = [];
        for (const target of targets) {
          if (target.fileNames.size === 0) {
            errors.push(`${target.targetFontPrefix}：找不到字體設定。`);
          }
          for (const name of target.fileNames) {
            if (!jobs.has(name)) {
              jobs.set(name, {
                names: new Set(),
                characters: new Set(dynamicCharacters),
              });
            }
            const job = jobs.get(name);
            job.names.add(target.targetFontPrefix);
            // 同一實體檔案只處理一次，先合併不同設定所需的字元。
            for (const char of target.characters) job.characters.add(char);
          }
        }

        const results = new Map();
        let keptOriginalCount = 0;
        for (const [fileName, job] of jobs) {
          const name = [...job.names].join(" / ");
          if (!results.has(name)) {
            results.set(name, { name, count: 0, original: 0, processed: 0 });
          }
          const result = results.get(name);
          const fontPath = fontPaths.get(fileName);
          try {
            if (!fontPath) throw new Error("找不到本機字體檔案或格式不支援。");
            const sizes = await generateFontSubset(
              [...job.characters].join(""),
              fontPath,
              name,
            );
            result.count += 1;
            result.original += sizes.original;
            result.processed += sizes.processed;
            if (sizes.keptOriginal) keptOriginalCount += 1;
          } catch (error) {
            // 失敗的檔案仍以保留的原檔大小計算，避免總計誤報節省容量。
            if (fontPath) {
              const { size } = await fs.stat(fontPath);
              result.count += 1;
              result.original += size;
              result.processed += size;
            }
            errors.push(`${name} / ${fileName}：${error.message}`);
          }
        }

        if (keptOriginalCount > 0) {
          notices.push(
            `${keptOriginalCount} 個檔案重新編碼後未縮小，已保留原檔並計入總計。`,
          );
        }
        console.log(
          formatFontSubsetReport(
            [...results.values()],
            [...notices, ...errors],
          ),
        );
        if (errors.length > 0) {
          throw new Error("字體子集化未完成，請查看上方報表。");
        }
      },
    },
  };
}
