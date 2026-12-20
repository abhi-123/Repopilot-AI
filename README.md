# 🚀 RepoPilot AI

**AI-Powered Developer Intelligence Platform**

RepoPilot AI is an evolving full-stack developer intelligence platform designed to help engineers explore GitHub repositories, understand unfamiliar codebases, investigate bugs, and review pull requests using Retrieval-Augmented Generation (RAG) and AI agents.

The project is being developed incrementally, with a strong focus on practical software engineering, backend architecture, modern frontend development, asynchronous workflows, and AI-powered developer tools.

> **Project Status:** Active Development — Phase 1: Backend, GitHub Integration & Repository Explorer

## ✨ Current Features

### Backend

- REST API built using Node.js and Fastify.
- GitHub REST API integration for public repository metadata.
- GitHub Contents API integration for retrieving repository files and directories.
- Support for fetching repository contents at the root level and nested directory paths.
- Repository-specific in-memory caching with a 5-minute TTL for repository metadata.
- In-flight Promise deduplication to prevent redundant concurrent metadata requests within a single backend process.
- Repository response transformation into simplified application-specific data structures.
- Asynchronous error handling and pending-request cleanup.
- HTTP error handling for inaccessible repositories, GitHub API failures, and network errors.
- Separation of responsibilities between API routes, GitHub client, and repository service.

### Frontend

- React + TypeScript application powered by Vite.
- Repository URL input with controlled React state.
- GitHub repository URL parsing and basic validation.
- Component-based frontend architecture.
- Responsive dark-themed developer interface.
- Repository metadata display through a dedicated Repository Card component.
- GitHub repository file listing through a File Explorer component.
- API integration for retrieving repository contents and nested directory listings.
- Loading and error state handling.
- Expand/collapse state management for repository folders using React state.
- Folder-content caching on the frontend to avoid unnecessary repeated requests when reopening previously loaded folders.

> **Note:** Recursive rendering of nested folders and files is currently under development.

## 🛠️ Tech Stack

| Layer              | Technologies                                               |
| ------------------ | ---------------------------------------------------------- |
| Frontend           | React, TypeScript, Vite, CSS                               |
| Backend            | Node.js, Fastify, JavaScript                               |
| External API       | GitHub REST API                                            |
| Package Management | pnpm Workspaces                                            |
| Version Control    | Git, GitHub                                                |
| AI Infrastructure  | Planned: Python, embeddings, vector search, RAG, AI agents |

## 🏗️ Architecture

RepoPilot follows a layered backend architecture:

**React Frontend → Fastify API → Repository Service → GitHub Client → GitHub REST API**

### Backend Responsibilities

**API Layer**

- Defines REST API endpoints.
- Extracts route parameters and query parameters.
- Invokes repository service functions.
- Returns application responses.

**Repository Service**

- Handles repository business logic.
- Manages repository metadata caching.
- Implements in-flight request deduplication.
- Transforms external GitHub responses into application-specific data.

**GitHub Client**

- Communicates with the GitHub REST API.
- Retrieves repository metadata.
- Retrieves repository contents and directory listings.
- Handles external API and network errors.

### Frontend Responsibilities

**Repository Explorer**

- Accepts repository information from the parent application.
- Retrieves root-level repository contents.
- Maintains folder expansion state.
- Fetches nested directory contents on demand.
- Stores fetched directory contents for reuse.

## 📁 Project Structure

```text
RepoPilot-AI/
│
├── apps/
│   │
│   ├── api/
│   │   ├── src/
│   │   │   ├── clients/
│   │   │   │   └── github.client.js
│   │   │   │
│   │   │   ├── services/
│   │   │   │   └── repository.service.js
│   │   │   │
│   │   │   └── server.js
│   │   │
│   │   └── package.json
│   │
│   └── web/
│       ├── src/
│       │   ├── api/
│       │   │   └── repository.api.ts
│       │   │
│       │   ├── components/
│       │   │   ├── RepoCard/
│       │   │   │   └── RepositoryCard.tsx
│       │   │   │
│       │   │   └── FileExplorer/
│       │   │       ├── FileExplorer.tsx
│       │   │       ├── FileExplorer.css
│       │   │       ├── FileItem.tsx
│       │   │       └── FileItem.css
│       │   │
│       │   ├── types/
│       │   │   └── repository.types.ts
│       │   │
│       │   ├── App.tsx
│       │   └── App.css
│       │
│       └── package.json
│
├── packages/
├── pnpm-workspace.yaml
├── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js
- pnpm
- Git

### Install Dependencies

From the project root:

```bash
pnpm install
```

### Start the Backend

From the project root:

```bash
node --watch apps/api/src/server.js
```

Backend runs at:

```text
http://localhost:3001
```

### Start the Frontend

Open another terminal:

```bash
pnpm --dir apps/web dev
```

Frontend normally runs at:

```text
http://localhost:5173
```

The Vite development server proxies `/api` requests to the Fastify backend.

## 🔌 API Reference

### 1. Get Repository Details

**GET**

```text
/api/repos/:owner/:repo
```

Example:

```text
GET /api/repos/facebook/react
```

Retrieves repository metadata, including:

- Repository name
- Owner
- Description
- Star count
- Fork count

Repository metadata requests use an in-memory cache with a 5-minute TTL.

### 2. Get Repository Contents

**GET**

```text
/api/repos/:owner/:repo/contents
```

Example:

```text
GET /api/repos/facebook/react/contents
```

Retrieves the root-level contents of a GitHub repository.

### 3. Get Nested Directory Contents

**GET**

```text
/api/repos/:owner/:repo/contents?path=<directory-path>
```

Example:

```text
GET /api/repos/facebook/react/contents?path=packages
```

Retrieves the contents of a specific directory.

The response contains simplified file and directory information:

- `name`
- `path`
- `type`
- `sha`

The `type` property identifies whether an item is a file or directory.

## 🗺️ Development Roadmap

### Phase 1 — Backend, GitHub Integration & Repository Explorer

- [x] Initialize pnpm monorepo.
- [x] Set up Node.js and Fastify backend.
- [x] Integrate GitHub repository metadata API.
- [x] Implement in-memory TTL caching.
- [x] Implement in-flight request deduplication.
- [x] Initialize React + TypeScript frontend.
- [x] Build repository URL input and validation UI.
- [x] Connect frontend repository analysis to backend API.
- [x] Display repository details, loading, and error states.
- [x] Integrate GitHub Contents API.
- [x] Implement root-level repository file listing API.
- [x] Implement nested directory listing API.
- [x] Build initial Repository File Explorer UI.
- [x] Implement folder expand/collapse state management.
- [x] Implement on-demand folder content fetching.
- [x] Implement frontend folder-content caching.
- [ ] Implement recursive rendering of nested folders and files.
- [ ] Add folder-level loading and error states.
- [ ] Handle duplicate in-flight folder requests.
- [ ] Implement file selection and file content retrieval.
- [ ] Add file preview functionality.
- [ ] Improve repository explorer navigation and UX.

### Phase 2 — File Reading & Code Extraction

- [ ] Retrieve individual source files.
- [ ] Decode GitHub file content.
- [ ] Handle different file types and encodings.
- [ ] Extract and normalize source code.
- [ ] Handle large files and API limitations.
- [ ] Prepare repository content for indexing.

### Phase 3 — Embeddings, Vector Database & RAG Pipeline

- [ ] Understand embedding models and vector representations.
- [ ] Implement code chunking strategies.
- [ ] Generate code embeddings.
- [ ] Integrate a vector database.
- [ ] Store and retrieve code embeddings.
- [ ] Implement semantic search.
- [ ] Build the initial RAG retrieval pipeline.

### Phase 4 — Codebase Q&A

- [ ] Implement repository-aware question answering.
- [ ] Retrieve relevant source code using semantic search.
- [ ] Generate answers grounded in repository context.
- [ ] Include file and code references in responses.
- [ ] Improve retrieval quality and answer evaluation.

### Phase 5 — AI Bug Investigation Agent

- [ ] Design bug investigation workflows.
- [ ] Implement repository-aware investigation tools.
- [ ] Retrieve relevant code and dependencies.
- [ ] Identify potential root causes.
- [ ] Generate evidence-backed debugging reports.

### Phase 6 — AI Pull Request Review

- [ ] Integrate GitHub Pull Request APIs.
- [ ] Retrieve PR metadata and changed files.
- [ ] Analyze code diffs.
- [ ] Identify potential bugs and code quality issues.
- [ ] Generate contextual PR review comments.

### Phase 7 — Testing, Security & Deployment

- [ ] Add automated backend tests.
- [ ] Add frontend tests.
- [ ] Implement integration testing.
- [ ] Improve API security and validation.
- [ ] Introduce production-grade logging and monitoring.
- [ ] Optimize performance and caching.
- [ ] Deploy the application.
- [ ] Establish CI/CD workflows.

## ⚙️ Current Limitations

- Repository metadata caching is stored in a single Node.js process and is cleared on restart.
- In-flight request deduplication works within a single backend process.
- GitHub API rate limits and availability can affect repository requests.
- Current repository exploration focuses on public GitHub repositories.
- Frontend folder-content caching is currently maintained in React application state.
- Recursive file-tree rendering and individual file preview are still under development.
- Advanced AI capabilities, including RAG and agentic workflows, are planned and not yet implemented.

## 🎯 Project Goals

RepoPilot AI aims to combine modern full-stack engineering with practical AI development.

The long-term goals include:

- Building maintainable and scalable backend architecture.
- Developing robust React and TypeScript applications.
- Understanding and implementing reliable asynchronous workflows.
- Exploring unfamiliar codebases through intelligent repository navigation.
- Building retrieval-based code understanding systems.
- Developing AI-powered debugging and investigation agents.
- Automating contextual code reviews using AI.
- Building production-ready AI developer tools.

---

**Built as an ongoing hands-on engineering project.**
