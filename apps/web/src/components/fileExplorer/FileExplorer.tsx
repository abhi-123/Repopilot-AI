import { useEffect, useState } from "react";
import type {
  FileExplorerProps,
  RepositoryContent,
} from "../../types/repository.types";
import { fetchRepositoryContent } from "../../api/repository.api";
import "./FileExplorer.css";
import FileItem from "./FileItem";

function FileExplorer({ owner, repo }: FileExplorerProps) {
  const [repoContent, setRepoContent] = useState<RepositoryContent[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(
    new Set(),
  );
  const [folderContent, setFolderContent] = useState<
    Record<string, RepositoryContent[]>
  >({});
  // const folderResponsePromise = new Map()

  useEffect(() => {
    const loadRepoContent = async () => {
      try {
        setError("");
        setIsLoading(true);
        setRepoContent([]);
        const data = await fetchRepositoryContent(owner, repo);
        console.log(data);
        setRepoContent(data);
      } catch (error) {
        setError(
          error instanceof Error ? error.message : "Something went wrong!",
        );
      } finally {
        setIsLoading(false);
      }
    };
    loadRepoContent();
  }, [owner, repo]);

  const toggleFolder = async (path: string) => {
    try {
      if (expandedFolders.has(path)) {
        setExpandedFolders((prev) => {
          const newSet = new Set(prev);
          newSet.delete(path);
          return newSet;
        });
        return;
      }
      setExpandedFolders((prev) => {
        const next = new Set(prev);
        next.add(path);
        return next;
      });
      if (folderContent[path]) {
        return;
      }
      console.log("folder clicked", path);
      const data = await fetchRepositoryContent(owner, repo, path);
      console.log(data);
      setFolderContent((prev) => {
        return {
          ...prev,
          [path]: data,
        };
      });
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Something went wrong!",
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="file-explorer">
      <div className="explorer-header">
        <div className="explorer-title">
          <span className="explorer-icon">⌘</span>
          <div>
            <h2>Repository Explorer</h2>
            <p>Browse your project structure</p>
          </div>
        </div>

        <span className="explorer-badge">SOURCE CODE</span>
      </div>

      <div className="explorer-repo-info">
        <div className="repo-info-left">
          <span className="repo-folder-icon">📁</span>
          <div>
            <strong>
              {owner}/{repo}
            </strong>
            <span>Repository root</span>
          </div>
        </div>

        <button className="refresh-btn" type="button" title="Refresh">
          ↻
        </button>
      </div>

      <div className="explorer-content">
        <div className="explorer-section-heading">
          <span>PROJECT FILES</span>
          <span>{repoContent.length} ITEMS</span>
        </div>

        {isLoading ? (
          <div className="explorer-state">Loading repository contents...</div>
        ) : error ? (
          <div className="explorer-state explorer-error">{error}</div>
        ) : repoContent.length === 0 ? (
          <div className="explorer-state">No files found.</div>
        ) : (
          <div className="file-list">
            {repoContent.map((item) => (
              <FileItem
                item={item}
                isExpanded={expandedFolders.has(item.path)}
                onToggle={(path) => toggleFolder(path)}
              />
            ))}
          </div>
        )}
      </div>

      <div className="explorer-footer">
        <span>⌘</span>
        <span>Powered by GitHub Contents API</span>
      </div>
    </section>
  );
}

export default FileExplorer;
