export interface RepoDataResponse {
  name: string;
  owner: string;
  stars: number;
  forks: number;
  description: string | null;
}
export interface RepoPreviewProps {
  url: string;
}
export interface RepositoryCardProps {
  repository: RepoDataResponse;
}
export interface FileExplorerProps {
  owner: string;
  repo: string;
}
export interface FileItemsProps {
  item: RepositoryContent;
  isExpanded: boolean;
  onToggle: (path: string) => void;
  onFileSelect: (item: RepositoryContent) => void;
  selectedFilePath: string;
  nestedItems?: RepositoryContent[];
  expandedFolders?: Set<string>;
  folderContent: Record<string, RepositoryContent[]>;
  childLoading: Record<string, boolean>;
}
export interface RepositoryContent {
  name: string;
  path: string;
  type: "dir" | "file";
  sha: string;
  category?: string;
  mimeType?: string | null;
}
export interface RepositoryFile extends RepositoryContent {
  type: "file";
  content: string;
}
