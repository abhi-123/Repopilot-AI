const EXTENSION_TO_LANGUAGE: Record<string, string> = {
  // JavaScript
  js: "javascript",
  jsx: "jsx",
  mjs: "javascript",
  cjs: "javascript",

  // TypeScript
  ts: "typescript",
  tsx: "tsx",
  mts: "typescript",
  cts: "typescript",

  // Python
  py: "python",
  pyi: "python",

  // Java
  java: "java",

  // Web
  html: "html",
  htm: "html",
  css: "css",
  scss: "scss",
  less: "less",

  // Data & configuration
  json: "json",
  jsonc: "jsonc",
  json5: "json5",
  yaml: "yaml",
  yml: "yaml",
  toml: "toml",
  xml: "xml",

  // Documentation
  md: "markdown",
  mdx: "mdx",

  // Other languages
  go: "go",
  rs: "rust",
  c: "c",
  h: "c",
  cpp: "cpp",
  hpp: "cpp",
  cs: "csharp",
  php: "php",
  rb: "ruby",
  swift: "swift",
  kt: "kotlin",
  kts: "kotlin",
  sql: "sql",
  sh: "bash",
  bash: "bash",
  zsh: "bash",
  dockerfile: "docker",
};
export function getLanguageFromPath(filePath: string): string {
  const filePathValue = filePath.trim().toLowerCase();
  const dotLastIndex = filePathValue.lastIndexOf(".");
  console.log(filePath);
  if (dotLastIndex === -1) return "text";
  console.log(
    dotLastIndex,
    EXTENSION_TO_LANGUAGE[filePathValue],
    "langFromPath",
  );
  return (
    EXTENSION_TO_LANGUAGE[filePathValue.substring(dotLastIndex + 1)] ?? "text"
  );
}
