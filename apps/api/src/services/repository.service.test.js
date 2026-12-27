import { describe, it, expect, vi, beforeEach } from "vitest";
import { getRepository, resetRepositoryService } from "./repository.service.js";
import { fetchRepository } from "../clients/github.client.js";

vi.mock("../clients/github.client.js", () => ({
  fetchRepository: vi.fn(),
}));

beforeEach(() => {
  resetRepositoryService();
  vi.clearAllMocks();
});

describe("getRepository", () => {
  it("should deduplicate simultaneous requests", async () => {
    let resolveGitHubRequest;

    const githubPromise = new Promise((resolve) => {
      resolveGitHubRequest = resolve;
    });

    fetchRepository.mockReturnValue(githubPromise);

    // Next step: yahan 100 simultaneous requests create karni hain.
    const requests = Array.from({ length: 100 }, () =>
      getRepository("facebook", "react"),
    );

    resolveGitHubRequest({
      name: "react",
      owner: {
        login: "facebook",
      },
      description: "A JavaScript library for building user interfaces",
      stargazers_count: 100,
      forks_count: 50,
    });

    const results = await Promise.all(requests);
    expect(fetchRepository).toHaveBeenCalledTimes(1);

    expect(results).toHaveLength(100);

    expect(results[0]).toEqual({
      name: "react",
      owner: "facebook",
      description: "A JavaScript library for building user interfaces",
      stars: 100,
      forks: 50,
    });
  });

  it("should return cached data without calling GitHub again", async () => {
    const mockResponseValue = {
      name: "react",
      owner: {
        login: "facebook",
      },
      description: "A JavaScript library for building user interfaces",
      stargazers_count: 100,
      forks_count: 50,
    };

    fetchRepository.mockResolvedValue(mockResponseValue);
    const firstResult = await getRepository("facebook", "react");
    const secondResult = await getRepository("facebook", "react");

    expect(fetchRepository).toHaveBeenCalledTimes(1);

    expect(firstResult).toEqual(secondResult);

    expect(secondResult).toEqual({
      name: "react",
      owner: "facebook",
      description: "A JavaScript library for building user interfaces",
      stars: 100,
      forks: 50,
    });
  });
});
