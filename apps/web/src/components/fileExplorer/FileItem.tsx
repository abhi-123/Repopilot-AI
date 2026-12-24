import type { FileItemsProps } from "../../types/repository.types";
import "./FIleItem.css";

function FileItem({
  item,
  isExpanded,
  onToggle,
  nestedItems,
  expandedFolders,
  folderContent,
  childLoading,
}: FileItemsProps) {
  return (
    <>
      <div
        className={`file-row ${item.type === "dir" ? "folder-row" : ""}`}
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
                nestedItems={folderContent[subItem.path]}
                folderContent={folderContent}
                expandedFolders={expandedFolders}
                childLoading={childLoading}
              />
            </div>
          );
        })}
    </>
  );
}

export default FileItem;
