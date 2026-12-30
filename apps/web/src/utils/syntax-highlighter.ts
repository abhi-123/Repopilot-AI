import { createHighlighter } from "shiki";
import { getLanguageFromPath } from "./language-detector";

const highlighterPromise = createHighlighter({
  themes: ["github-dark"],
  langs: [
    "javascript",
    "typescript",
    "tsx",
    "jsx",
    "python",
    "java",
    "json",
    "css",
    "html",
    "markdown",
    "text",
  ],
});
export async function highlightCode(
  code: string,
  filePath: string,
): Promise<string> {
  const highlighter = await highlighterPromise;
  return highlighter.codeToHtml(code, {
    lang: getLanguageFromPath(filePath),
    theme: "github-dark",
  });
}
