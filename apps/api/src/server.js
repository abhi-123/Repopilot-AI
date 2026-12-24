import dotenv from "dotenv";
import path from "node:path";

dotenv.config({
  path: path.resolve(process.cwd(), "../../.env"),
});
import Fastify from "fastify";
import {
  getRepository,
  getRepositoryContent,
} from "./services/repository.service.js";
const app = Fastify({
  //  logger: true,
});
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
  const { path = "" } = request.query;

  const data = await getRepositoryContent(owner, repo, path);
  return data;
});

await app.listen({
  port: 3001,
});
