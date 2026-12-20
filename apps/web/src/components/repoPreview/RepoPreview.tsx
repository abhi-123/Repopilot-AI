import type { RepoPreviewProps } from "../../types/repository.types";

function RepoPreview({ url }: RepoPreviewProps) {
  return (
    <p className="preview">
      Repository URL: <b>{url.trim() === "" ? "Start typing..." : url}</b>
    </p>
  );
}

export default RepoPreview;
