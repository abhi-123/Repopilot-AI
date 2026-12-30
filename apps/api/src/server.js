import dotenv from "dotenv";
import path from "node:path";

dotenv.config({
  path: path.resolve(process.cwd(), "../../.env"),
});
import Fastify from "fastify";
import sensible from "@fastify/sensible";
import {
  getRepository,
  getRepositoryContent,
  getRepositoryFile,
} from "./services/repository.service.js";
const app = Fastify({
  logger: true,
});
await app.register(sensible);
console.log("GitHub token loaded:", Boolean(process.env.GITHUB_TOKEN));
console.log("Current directory:", process.cwd());
app.get("/health", async () => {
  return {
    status: "OK",
    service: "RepoPilot AI Backend",
  };
});

app.get("/api/repos/:owner/:repo", async (request) => {
  const { owner, repo } = request.params;

  const data = await getRepository(owner, repo);
  return data;
});

app.get("/api/repos/:owner/:repo/contents", async (request) => {
  const { owner, repo } = request.params;
  const { path = "", type = "dir" } = request.query;

  if (!["file", "dir"].includes(type)) {
    throw app.httpErrors.badRequest("Invalid content type");
  }

  if (type === "file" && !path) {
    throw app.httpErrors.badRequest("File path is required");
  }

  if (type === "file") {
    return getRepositoryFile(owner, repo, path);
  }

  return getRepositoryContent(owner, repo, path);
});

await app.listen({
  port: 3001,
});
