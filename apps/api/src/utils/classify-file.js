import { getFileType } from "./file-type-detector.js";

export function classifyRepositoryFiles(path) {
  return getFileType(path);
}
