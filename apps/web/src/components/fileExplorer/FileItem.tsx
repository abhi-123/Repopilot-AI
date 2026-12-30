import type { FileItemsProps } from "../../types/repository.types";
import "./FIleItem.css";

function FileItem({
  item,
  isExpanded,
  onToggle,
  onFileSelect,
  selectedFilePath,
  nestedItems,
  expandedFolders,
  folderContent,
  childLoading,
}: FileItemsProps) {
  return (
    <>
      <div
        className={`file-row ${selectedFilePath === item.path ? "selected-file" : ""}`}
        onClick={() => {
          if (item.type === "dir") {
            onToggle(item.path);
          } else if (item.type === "file") {
            onFileSelect(item);
          }
        }}
      >
        <span className="file-type-icon">
          {item.type === "dir" ? "📁" : "📄"}
        </span>

        <span className="file-name">{item.name}</span>

        {item.type === "dir" &&
          (childLoading[item.path] ? (
            <span className="folder-loading-spinner"></span>
          ) : (
            <span className={`folder-chevron ${isExpanded ? "expanded" : ""}`}>
              ›
            </span>
          ))}
      </div>
      {item.type === "dir" &&
        isExpanded &&
        nestedItems?.map((subItem) => {
          console.log(subItem.path, "expandedFolders");
          return (
            <div key={subItem.path} className="child-left-padding">
              <FileItem
                item={subItem}
                isExpanded={expandedFolders.has(subItem.path)}
                onToggle={onToggle}
                onFileSelect={onFileSelect}
                nestedItems={folderContent[subItem.path]}
                folderContent={folderContent}
                expandedFolders={expandedFolders}
                childLoading={childLoading}
                selectedFilePath={selectedFilePath}
              />
            </div>
          );
        })}
    </>
  );
}

export default FileItem;
