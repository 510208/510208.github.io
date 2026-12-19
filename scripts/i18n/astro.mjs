import { parse } from "@astrojs/compiler-rs";
import MagicString from "magic-string";
import { generateMessageId } from "@lingui/message-utils/generateMessageId";
import { load } from "cheerio";

export const hasChinese = (value) => /\p{Script=Han}/u.test(value);
export const normalizeText = (value) => value.replace(/\s+/gu, " ").trim();
const decodeText = (value) =>
  value.includes("&")
    ? load(value.replaceAll("<", "&lt;"), null, false).text()
    : value;
const textAttributes = new Set([
  "title",
  "alt",
  "placeholder",
  "aria-label",
  "aria-description",
  "label",
  "description",
  "subtitle",
  "chinese",
  "pageName",
  "pageDescription",
  "content",
]);
const ignoredElements = new Set(["script", "style", "code", "pre"]);

function childrenOf(node) {
  return Object.values(node).flatMap((value) => {
    if (Array.isArray(value)) return value.filter((item) => item?.type);
    return value?.type ? [value] : [];
  });
}

export function processAstro(code, filename, transform = false) {
  const { ast, diagnostics } = parse(code);
  if (diagnostics.some((item) => item.severity === 1)) {
    throw new Error(`無法解析翻譯來源：${filename}`);
  }
  const output = new MagicString(code);
  const messages = [];
  const addMessage = (message, node) => {
    if (!hasChinese(message)) return;
    messages.push({
      id: generateMessageId(message),
      message,
      origin: [filename, code.slice(0, node.start).split("\n").length],
    });
  };

  function wrap(node, fn) {
    output.appendLeft(node.start, `${fn}(`);
    output.appendRight(node.end, ")");
  }

  function visit(node, parent) {
    if (!node) return;
    if (node.type === "AstroFrontmatter") {
      visit(node.program, node);
      return;
    }
    if (node.type === "JSXElement") {
      const opening = node.openingElement;
      const name = opening.name.name;
      const attributes = opening.attributes;
      const literalAttribute = (key) =>
        attributes.find((attr) => attr.name?.name === key)?.value?.value;
      if (ignoredElements.has(name) || literalAttribute("translate") === "no")
        return;

      // 語系選單的目的地必須保留指定語言，不能再套用目前語系。
      const fixedLocaleLink = attributes.some(
        (attr) => attr.name?.name === "data-locale-switch",
      );
      for (const attr of attributes) {
        if (attr.type === "JSXSpreadAttribute") {
          if (transform && !fixedLocaleLink)
            wrap(attr.argument, "__shI18n.attributes");
          continue;
        }
        const key = attr.name?.name;
        const value = attr.value;
        if (!value) continue;
        const isLink = key === "href" && !fixedLocaleLink;
        const isText = textAttributes.has(key);
        if (
          value.type === "Literal" &&
          typeof value.value === "string" &&
          (isText || isLink)
        ) {
          const message = isText ? decodeText(value.value) : value.value;
          if (isText) addMessage(message, value);
          if (transform && (isLink || hasChinese(value.value))) {
            output.overwrite(
              value.start,
              value.end,
              `{__shI18n.${isLink ? "href" : "t"}(${JSON.stringify(message)})}`,
            );
          }
        } else if (
          value.type === "JSXExpressionContainer" &&
          (isText || isLink)
        ) {
          if (transform)
            wrap(value.expression, `__shI18n.${isLink ? "href" : "text"}`);
          visit(value.expression, value);
        }
      }
      if (
        transform &&
        attributes.some((attr) => attr.name?.name?.startsWith("client:"))
      ) {
        output.appendLeft(opening.name.end, " locale={__shI18n.locale}");
      }
      for (const child of node.children) visit(child, node);
      return;
    }
    if (node.type === "JSXText") {
      const message = normalizeText(decodeText(node.value));
      addMessage(message, node);
      if (transform && hasChinese(message)) {
        const leading = /^\s/u.test(node.value) ? " " : "";
        const trailing = /\s$/u.test(node.value) ? " " : "";
        output.overwrite(
          node.start,
          node.end,
          `${leading}{__shI18n.t(${JSON.stringify(message)})}${trailing}`,
        );
      }
      return;
    }
    if (
      node.type === "JSXExpressionContainer" &&
      node.expression.type !== "JSXEmptyExpression"
    ) {
      if (transform) wrap(node.expression, "__shI18n.text");
    }
    if (node.type === "Literal" && typeof node.value === "string") {
      // 物件鍵、條件判斷與例外訊息不屬於可翻譯的使用者介面。
      if (parent?.type === "Property" && parent.key === node) return;
      addMessage(node.value, node);
    }
    if (node.type === "ThrowStatement" || node.type === "ImportDeclaration")
      return;
    if (
      node.type === "TemplateLiteral" &&
      node.quasis.some((part) => hasChinese(part.value.cooked ?? ""))
    ) {
      const message = node.quasis
        .map(
          (part, index) =>
            (part.value.cooked ?? "") +
            (index < node.expressions.length ? `{${index}}` : ""),
        )
        .join("");
      addMessage(message, node);
      if (transform) {
        const values = node.expressions
          .map(
            (expression, index) =>
              `${JSON.stringify(index)}: (${code.slice(expression.start, expression.end)})`,
          )
          .join(", ");
        output.overwrite(
          node.start,
          node.end,
          `__shI18n.t(${JSON.stringify(message)}, {${values}})`,
        );
      }
      return;
    }
    for (const child of childrenOf(node)) visit(child, node);
  }

  visit(ast);
  if (transform) {
    const setup =
      '\nimport { pageI18n as __shPageI18n } from "@/i18n/server";\nconst __shI18n = __shPageI18n(Astro);\n';
    if (ast.frontmatter.end > 0)
      output.appendLeft(ast.frontmatter.program.start, setup);
    else output.prepend(`---${setup}---\n`);
  }
  return {
    messages,
    code: output.toString(),
    map: output.generateMap({
      source: filename,
      includeContent: true,
      hires: true,
    }),
  };
}
