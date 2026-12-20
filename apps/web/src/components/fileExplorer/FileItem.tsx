import type { FileItemsProps } from "../../types/repository.types";
import "./FIleItem.css";

function FileItem({ item, isExpanded, onToggle }: FileItemsProps) {
  return (
    <div
      className={`file-row ${item.type === "dir" ? "folder-row" : ""}`}
      key={item.path}
      onClick={() => {
        if (item.type === "dir") {
          onToggle(item.path);
        }
      }}
    >
      <span className="file-type-icon">
        {item.type === "dir" ? "📁" : "📄"}
      </span>

      <span className="file-name">{item.name}</span>

      {item.type === "dir" && (
        <span className={`folder-chevron ${isExpanded ? "expanded" : ""}`}>
          ›
        </span>
      )}
    </div>
  );
}

export default FileItem;
