import path from "node:path";
const EXTENSION_TO_CATEGORY = {
  js: "source_code",
  jsx: "source_code",
  ts: "source_code",
  tsx: "source_code",
  py: "source_code",
  java: "source_code",
  md: "documentation",
  json: "configuration",
  yaml: "configuration",
  yml: "configuration",
  png: "binary",
  jpg: "binary",
  jpeg: "binary",
  gif: "binary",
  pdf: "binary",
};

const EXTENSION_TO_MIME = {
  // JavaScript / TypeScript
  js: "text/javascript",
  jsx: "text/jsx",
  ts: "text/typescript",
  tsx: "text/tsx",

  // Other programming languages
  py: "text/x-python",
  java: "text/x-java-source",

  // Documentation
  md: "text/markdown",

  // Configuration
  json: "application/json",
  yaml: "application/yaml",
  yml: "application/yaml",

  // Images
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  gif: "image/gif",

  // Documents
  pdf: "application/pdf",
};

const EXTENSION_TO_LANGUAGE = {
  js: "javascript",
  jsx: "javascript",
  ts: "typescript",
  tsx: "typescript",
  py: "python",
  java: "java",
  md: "markdown",
  json: "json",
  yaml: "yaml",
  yml: "yaml",
};
export function getFileType(filePath) {
  const extension = path.posix.extname(filePath).slice(1).toLowerCase();
  if (!extension) throw new Error("Invalid Extension!");
  const category = EXTENSION_TO_CATEGORY[extension];
  const mimeType = EXTENSION_TO_MIME[extension];
  const language = EXTENSION_TO_LANGUAGE[extension];

  if (!category) {
    return {
      category: "Unsupported File Type",
      mimeType: mimeType ?? null,
      language: language ?? null,
    };
  }
  return {
    category,
    mimeType: mimeType ?? null,
    language: language ?? null,
  };
}
