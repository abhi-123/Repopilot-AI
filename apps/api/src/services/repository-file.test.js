import { describe, it, expect, vi, beforeEach } from "vitest";
import {
  getRepositoryFile,
  resetRepositoryService,
} from "./repository.service.js";
import { fetchRepositoryContent } from "../clients/github.client.js";

vi.mock("../clients/github.client.js", () => ({
  fetchRepositoryContent: vi.fn(),
}));

beforeEach(() => {
  resetRepositoryService();
  vi.clearAllMocks();
});

describe("getRepositoryFile", () => {
  it("should deduplicate simultaneous requests", async () => {
    let resolveGitHubRequest;

    const githubPromise = new Promise((resolve) => {
      resolveGitHubRequest = resolve;
    });

    fetchRepositoryContent.mockReturnValue(githubPromise);

    // Next step: yahan 100 simultaneous requests create karni hain.
    const requests = Array.from({ length: 100 }, () =>
      getRepositoryFile("facebook", "react", "src/App.tsx"),
    );

    resolveGitHubRequest({
      name: "App.tsx",
      path: "src/App.tsx",
      type: "file",
      sha: "abc123",
      encoding: "base64",
      content: Buffer.from(
        "import React from 'react';\n\nfunction App() {\n  return <h1>Hello RepoPilot</h1>;\n}\n\nexport default App;",
        "utf-8",
      ).toString("base64"),
    });
    const expectedContent =
      "import React from 'react';\n\nfunction App() {\n  return <h1>Hello RepoPilot</h1>;\n}\n\nexport default App;";

    const results = await Promise.all(requests);
    expect(fetchRepositoryContent).toHaveBeenCalledTimes(1);

    expect(results).toHaveLength(100);
    expect(
      results.every((result) => result.decodedContent === expectedContent),
    ).toBe(true);
  });

  it("should return cached data without calling GitHub again", async () => {
    const mockResponseValue = {
      name: "App.tsx",
      path: "src/App.tsx",
      type: "file",
      sha: "abc123",
      encoding: "base64",
      content: Buffer.from(
        "import React from 'react';\n\nfunction App() {\n  return <h1>Hello RepoPilot</h1>;\n}\n\nexport default App;",
        "utf-8",
      ).toString("base64"),
    };

    fetchRepositoryContent.mockResolvedValue(mockResponseValue);
    const firstResult = await getRepositoryFile(
      "facebook",
      "react",
      "src/App.tsx",
    );
    const secondResult = await getRepositoryFile(
      "facebook",
      "react",
      "src/App.tsx",
    );

    expect(fetchRepository).toHaveBeenCalledTimes(1);

    expect(firstResult).toEqual(secondResult);

    const expectedContent =
      "import React from 'react';\n\nfunction App() {\n  return <h1>Hello RepoPilot</h1>;\n}\n\nexport default App;";
    expect(secondResult.decodedContent).toBe(expectedContent);
  });
});
