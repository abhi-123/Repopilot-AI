import path from "node:path";
const IGNORED_DIRS = new Set([
  "node_modules",
  ".git",
  "dist",
  "build",
  "coverage",
]);
const SUPPORTED_EXT = new Set([
  "js",
  "jsx",
  "ts",
  "tsx",
  "py",
  "java",
  "json",
  "md",
]);

export function shouldIncludeFile(filePath) {
  const extension = path.posix.extname(filePath).slice(1).toLowerCase();

  if (!SUPPORTED_EXT.has(extension)) return false;
  const segments = filePath.split("/");
  const directories = segments.slice(0, -1);

  return !directories.some((dir) => IGNORED_DIRS.has(dir));
}
