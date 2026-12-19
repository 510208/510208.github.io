import ts from "typescript";
import { parse as astroParse } from "@astrojs/compiler-rs";
import { generateMessageId } from "@lingui/message-utils/generateMessageId";
import { processAstro, hasChinese, normalizeText } from "./astro.mjs";

export function collectScript(code, filename) {
  const source = ts.createSourceFile(
    filename,
    code,
    ts.ScriptTarget.Latest,
    true,
  );
  const messages = [];
  function visit(node) {
    if (
      ts.isThrowStatement(node) ||
      ts.isImportDeclaration(node) ||
      ts.isTypeNode(node)
    )
      return;
    if (
      ts.isCallExpression(node) &&
      node.expression.getText(source).startsWith("console.")
    )
      return;
    if (
      ts.isStringLiteral(node) ||
      ts.isNoSubstitutionTemplateLiteral(node) ||
      ts.isJsxText(node)
    ) {
      const parent = node.parent;
      if (ts.isPropertyAssignment(parent) && parent.name === node) return;
      const message = ts.isJsxText(node) ? normalizeText(node.text) : node.text;
      if (hasChinese(message)) {
        messages.push({
          id: generateMessageId(message),
          message,
          origin: [
            filename,
            source.getLineAndCharacterOfPosition(node.getStart(source)).line +
              1,
          ],
        });
      }
    }
    ts.forEachChild(node, visit);
  }
  visit(source);
  return messages;
}

export const extractor = {
  match: (filename) =>
    [".astro", ".ts", ".tsx"].some((extension) => filename.endsWith(extension)),
  extract(filename, code, onMessageExtracted) {
    if (filename.endsWith(".astro")) {
      for (const message of processAstro(code, filename).messages)
        onMessageExtracted(message);
      // Astro 的瀏覽器腳本另外解析，避免把程式當成 HTML 文字。
      const { ast } = astroParse(code);
      for (const node of ast.body) collectScripts(node);
      function collectScripts(node) {
        if (node.type === "AstroScript" && node.program) {
          const prefix = "\n".repeat(
            code.slice(0, node.program.start).split("\n").length - 1,
          );
          for (const message of collectScript(
            prefix + code.slice(node.program.start, node.program.end),
            filename + ".ts",
          )) {
            onMessageExtracted({
              ...message,
              origin: [filename, message.origin[1]],
            });
          }
          return;
        }
        for (const child of node.children ?? []) collectScripts(child);
      }
    } else {
      for (const message of collectScript(code, filename))
        onMessageExtracted(message);
    }
  },
};
