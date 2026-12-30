import {
  fetchRepository,
  fetchRepositoryContent,
} from "../clients/github.client.js";
import { classifyRepositoryFiles } from "../utils/classify-file.js";
import { shouldIncludeFile } from "../utils/file-filter.js";

// Repository metadata
const repoCacheMap = new Map();
const responsePromiseMap = new Map();

// Directory listings
const folderCacheMap = new Map();
const folderResponsePromiseMap = new Map();

// Individual file contents
const fileCacheMap = new Map();
const fileResponsePromiseMap = new Map();

const CACHE_TTL = 5 * 60 * 1000;

export async function getRepository(owner, repo) {
  const key = `${owner}/${repo}`;

  // Step 1: Check valid cached data

  if (repoCacheMap.has(key)) {
    const cachedRepository = repoCacheMap.get(key);
    const diffInMs = Date.now() - cachedRepository.cachedAt;

    const isWithin5Minutes = diffInMs <= CACHE_TTL;
    if (isWithin5Minutes) {
      console.log("✅ CACHE HIT:", key);
      return cachedRepository.data;
    } else {
      console.log("⌛ CACHE EXPIRED:", key);
      repoCacheMap.delete(key);
    }
  }
  // Step 2: Check existing pending request
  if (responsePromiseMap.has(key)) {
    console.log("🔄 REUSING PENDING PROMISE:", key);
    return responsePromiseMap.get(key);
  }

  console.log("❌ CACHE MISS:", key);
  const responsePromise = fetchRepository(owner, repo).then((response) => {
    // const data = await response.json();
    const transformedData = {
      name: response.name,
      owner: response.owner.login,
      description: response.description,
      stars: response.stargazers_count,
      forks: response.forks_count,
    };

    repoCacheMap.set(key, {
      data: transformedData,
      cachedAt: Date.now(),
    });

    return transformedData;
  });
  responsePromiseMap.set(key, responsePromise);
  try {
    return await responsePromise;
  } catch (error) {
    console.error("Failed to fetch repository:", error);
    throw error;
  } finally {
    // 6. Allow future requests
    responsePromiseMap.delete(key);
  }
}

export async function getRepositoryContent(owner, repo, path) {
  const key = `${owner}/${repo}/${path}`;

  if (folderCacheMap.has(key)) {
    const cachedFolder = folderCacheMap.get(key);
    const diffInMs = Date.now() - cachedFolder.cachedAt;

    const isWithin5Minutes = diffInMs <= CACHE_TTL;
    if (isWithin5Minutes) {
      console.log("✅ CACHE FOLDER HIT:", key);
      return cachedFolder.data;
    } else {
      console.log("⌛ CACHE FOLDER EXPIRED:", key);
      folderCacheMap.delete(key);
    }
  }
  // Step 2: Check existing pending request
  if (folderResponsePromiseMap.has(key)) {
    console.log("🔄 REUSING PENDING PROMISE:", key);
    return folderResponsePromiseMap.get(key);
  }
  const folderResponsePromise = fetchRepositoryContent(owner, repo, path).then(
    (response) => {
      let transformedFolderData = transformDirectoryData(response);
      folderCacheMap.set(key, {
        data: transformedFolderData,
        cachedAt: Date.now(),
      });
      return transformedFolderData;
    },
  );
  folderResponsePromiseMap.set(key, folderResponsePromise);
  try {
    return await folderResponsePromise;
  } catch (error) {
    console.error("Failed to fetch repository:", error);
    throw error;
  } finally {
    folderResponsePromiseMap.delete(key);
  }
}
export async function getRepositoryFile(owner, repo, path) {
  const key = `${owner}/${repo}/${path}`;

  if (fileCacheMap.has(key)) {
    const cachedFile = fileCacheMap.get(key);
    const diffInMs = Date.now() - cachedFile.cachedAt;

    const isWithin5Minutes = diffInMs <= CACHE_TTL;
    if (isWithin5Minutes) {
      console.log("✅ CACHE FILE HIT:", key);
      return cachedFile.data;
    } else {
      console.log("⌛ CACHE FILE EXPIRED:", key);
      fileCacheMap.delete(key);
    }
  }
  // Step 2: Check existing pending request
  if (fileResponsePromiseMap.has(key)) {
    console.log("🔄 REUSING PENDING PROMISE:", key);
    return fileResponsePromiseMap.get(key);
  }
  const fileResponsePromise = fetchRepositoryContent(owner, repo, path).then(
    (response) => {
      const transformedFileData = transformFileData(response);
      fileCacheMap.set(key, {
        data: transformedFileData,
        cachedAt: Date.now(),
      });
      return transformedFileData;
    },
  );
  fileResponsePromiseMap.set(key, fileResponsePromise);
  try {
    return await fileResponsePromise;
  } catch (error) {
    console.error("Failed to fetch repository:", error);
    throw error;
  } finally {
    fileResponsePromiseMap.delete(key);
  }
}

function transformDirectoryData(response) {
  // Return array of metadata
  const supportedItems = response.filter(
    (item) =>
      item.type === "dir" ||
      (item.type === "file" && shouldIncludeFile(item.path)),
  );
  const transformedData = supportedItems.map((item) => {
    if (item.type === "dir")
      return {
        name: item.name,
        path: item.path,
        type: item.type,
        sha: item.sha,
      };
    else {
      const fileData = classifyRepositoryFiles(item.path);
      return {
        name: item.name,
        path: item.path,
        type: item.type,
        sha: item.sha,
        ...fileData,
      };
    }
  });
  return transformedData;
}

function transformFileData(response) {
  // Validate file response
  // Decode Base64
  // Return structured file object
  if (
    !response ||
    Array.isArray(response) ||
    response.type !== "file" ||
    response.encoding !== "base64" ||
    typeof response.content !== "string"
  ) {
    throw new Error("Invalid GitHub file response");
  }
  const transformedData = {
    name: response.name,
    path: response.path,
    type: response.type,
    sha: response.sha,
    content: Buffer.from(response.content, "base64").toString("utf-8"),
  };
  return transformedData;
}

export function resetRepositoryService() {
  repoCacheMap.clear();
  responsePromiseMap.clear();
  folderCacheMap.clear();
  folderResponsePromiseMap.clear();
  fileCacheMap.clear();
  fileResponsePromiseMap.clear();
}
