export async function fetchRepository(owner, repo) {
  const url = `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`;

  console.log("🌐 CALLING GITHUB API:", url);

  let response;

  try {
    response = await fetch(url, {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "RepoPilotAI",
        Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
      },
    });
  } catch (error) {
    const networkError = new Error("Unable to connect to GitHub", {
      cause: error,
    });

    networkError.statusCode = 502;
    throw networkError;
  }

  if (response.status === 404) {
    const error = new Error("Repository not found or inaccessible");
    error.statusCode = 404;
    throw error;
  }

  if (!response.ok) {
    const errorData = await response.json();

    console.error("GitHub API Error:", {
      status: response.status,
      message: errorData.message,
      rateLimit: response.headers.get("x-ratelimit-remaining"),
      reset: response.headers.get("x-ratelimit-reset"),
    });

    const error = new Error(
      `GitHub API returned ${response.status}: ${errorData.message}`,
    );

    error.statusCode = response.status === 403 ? 429 : 502;
    throw error;
  }

  return await response.json();
}

export async function fetchRepositoryContent(owner, repo, path = "") {
  const encodedPath = path.split("/").map(encodeURIComponent).join("/");
  const url = `https://api.github.com/repos/${owner}/${repo}/contents${encodedPath ? `/${encodedPath}` : ""}`;

  let response;

  try {
    response = await fetch(url, {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "RepoPilotAI",
        Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
      },
    });
  } catch (error) {
    const networkError = new Error("Unable to connect to Github", {
      cause: error,
    });
    networkError.statusCode = 502;
    throw networkError;
  }

  if (response.status === 404) {
    const error = new Error("Repository not found or inaccessible");
    error.statusCode = 404;
    throw error;
  }

  return await response.json();
}
