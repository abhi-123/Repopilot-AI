import { describe, it, expect } from "vitest";
import { shouldIncludeFile } from "./file-filter.js";

const testCases = [
  ["src/App.tsx", true],
  ["src/components/Button.jsx", true],
  ["src/server.js", true],
  ["src/main.py", true],
  ["backend/Main.java", true],
  ["src/my.component.test.tsx", true],
  ["src/App.TSX", true],
  ["README.md", false],
  ["src/styles.css", false],
  ["package.json", false],
  ["node_modules/react/index.js", false],
  [".git/config.js", false],
  ["dist/bundle.js", false],
  ["build/output.js", false],
  ["coverage/report.js", false],
  ["src/utils/node_modules/helper.js", false],
  ["src/.env", false],
  ["src/types.d.ts", true],
  ["src/file.test.spec.ts", true],
  ["src/components/Button.test.tsx", true],
];

describe("shouldIncludeFile", () => {
  it.each(testCases)(
    "shouldIncludeFile(%s) should return %s",
    (filePath, expected) => {
      expect(shouldIncludeFile(filePath)).toBe(expected);
    },
  );
});
